use aes_gcm::{
    aead::{Aead, KeyInit},
    Aes256Gcm, Nonce,
};
use anyhow::{anyhow, ensure, Result};
use base64::{engine::general_purpose::STANDARD as B64, Engine};
use rand::{rngs::OsRng, RngCore};
use serde_json::{json, Value as V};
use std::{
    fs,
    io::Write,
    os::windows::ffi::OsStrExt,
    path::Path,
    ptr::{null, null_mut},
};
use unicode_normalization::UnicodeNormalization;
use windows_sys::Win32::{
    Foundation::LocalFree, Security::Cryptography::*, Storage::FileSystem::*,
};
use zeroize::{Zeroize, Zeroizing};

pub fn random<const N: usize>() -> [u8; N] {
    let mut b = [0; N];
    OsRng.fill_bytes(&mut b);
    b
}
pub fn id() -> String {
    random::<16>().iter().map(|x| format!("{x:02x}")).collect()
}
pub fn atomic(p: &Path, data: &[u8]) -> Result<()> {
    let parent = p.parent().ok_or_else(|| anyhow!("Missing folder"))?;
    fs::create_dir_all(parent)?;
    let tmp = parent.join(format!(".shiftfold-{}.tmp", id()));
    let mut file = fs::OpenOptions::new()
        .create_new(true)
        .write(true)
        .open(&tmp)?;
    let result = (|| -> Result<()> {
        file.write_all(data)?;
        file.sync_all()?;
        drop(file);
        fn wide(p: &Path) -> Vec<u16> {
            p.as_os_str().encode_wide().chain(Some(0)).collect()
        }
        // Keep the old file in place until its replacement has reached the same volume.
        if unsafe {
            MoveFileExW(
                wide(&tmp).as_ptr(),
                wide(p).as_ptr(),
                MOVEFILE_REPLACE_EXISTING | MOVEFILE_WRITE_THROUGH,
            )
        } == 0
        {
            return Err(std::io::Error::last_os_error().into());
        }
        Ok(())
    })();
    if result.is_err() {
        let _ = fs::remove_file(tmp);
    }
    result
}
pub fn read_json(path: &Path) -> Result<V> {
    Ok(serde_json::from_slice(&fs::read(path)?)?)
}
pub fn save_json(p: &Path, v: &V) -> Result<()> {
    atomic(p, &Zeroizing::new(serde_json::to_vec_pretty(v)?))
}

fn dpapi(bytes: &[u8], protect: bool) -> Result<Zeroizing<Vec<u8>>> {
    let input = CRYPT_INTEGER_BLOB {
        cbData: bytes.len().try_into()?,
        pbData: bytes.as_ptr() as _,
    };
    let mut output = CRYPT_INTEGER_BLOB {
        cbData: 0,
        pbData: null_mut(),
    };
    // Windows owns the output allocation. Copy it before wiping and releasing it.
    unsafe {
        let status = if protect {
            CryptProtectData(
                &input,
                null(),
                null(),
                null(),
                null(),
                CRYPTPROTECT_UI_FORBIDDEN,
                &mut output,
            )
        } else {
            CryptUnprotectData(
                &input,
                null_mut(),
                null(),
                null(),
                null(),
                CRYPTPROTECT_UI_FORBIDDEN,
                &mut output,
            )
        };
        ensure!(
            status != 0 && !output.pbData.is_null(),
            "Windows could not unlock Shiftfold data for this user."
        );
        let buf = std::slice::from_raw_parts_mut(output.pbData, output.cbData as usize);
        let copy = Zeroizing::new(buf.to_vec());
        buf.zeroize();
        LocalFree(output.pbData.cast());
        Ok(copy)
    }
}
// For a new installation only, a session key may be used if Windows protection
// is unavailable. Never silently create a new key for an existing installation.
static SESSION: std::sync::OnceLock<Aes256Gcm> = std::sync::OnceLock::new();
const MARKER: &[u8] = b"RLYPASS1";
pub fn needs_passphrase(root: &Path) -> Result<bool> {
    if root.join("session-key.json").try_exists()? {
        return Ok(true);
    }
    if dpapi(b"shiftfold", true)
        .and_then(|v| dpapi(&v, false))
        .is_ok_and(|v| v.as_slice() == b"shiftfold")
    {
        return Ok(false);
    }
    ensure!(
        !root.join("profiles").try_exists()? && !root.join("settings.bin").try_exists()?,
        "Windows protection is unavailable. Your existing Shiftfold files have been preserved."
    );
    Ok(true)
}
fn session_key(path: &Path, pass: &str) -> Result<Aes256Gcm> {
    let pass = pass.trim();
    ensure!(!pass.is_empty(), "Enter your Shiftfold passphrase.");
    if !path.try_exists()? {
        let key = Zeroizing::new(random::<32>());
        let payload = json!({"key":B64.encode(*key)});
        let sealed = export(&payload, pass)?;
        ensure!(import(&sealed, pass)? == payload, "Key verification failed");
        save_json(path, &sealed)?;
    }
    let payload = import(&read_json(path)?, pass)?;
    let key = Zeroizing::new(B64.decode(payload["key"].as_str().unwrap_or(""))?);
    Aes256Gcm::new_from_slice(&key).map_err(|_| anyhow!("Invalid session key"))
}
pub fn unlock(root: &Path, pass: &str) -> Result<()> {
    let key = session_key(&root.join("session-key.json"), pass)?;
    SESSION
        .set(key)
        .map_err(|_| anyhow!("Restart Shiftfold to retry."))
}
fn protect(bytes: &[u8]) -> Result<Zeroizing<Vec<u8>>> {
    let Some(cipher) = SESSION.get() else {
        return dpapi(bytes, true);
    };
    let iv = random::<12>();
    let mut blob = Zeroizing::new(MARKER.to_vec());
    blob.extend(iv);
    blob.extend(
        cipher
            .encrypt(Nonce::from_slice(&iv), bytes)
            .map_err(|_| anyhow!("Encryption failed"))?,
    );
    Ok(blob)
}
fn unprotect(bytes: &[u8]) -> Result<Zeroizing<Vec<u8>>> {
    let Some(data) = bytes.strip_prefix(MARKER) else {
        return dpapi(bytes, false);
    };
    ensure!(data.len() >= 28, "Damaged record");
    SESSION
        .get()
        .ok_or_else(|| anyhow!("Unlock first"))?
        .decrypt(Nonce::from_slice(&data[..12]), &data[12..])
        .map(Zeroizing::new)
        .map_err(|_| anyhow!("Cannot decrypt record"))
}
pub fn seal(p: &Path, bytes: &[u8]) -> Result<()> {
    let blob = protect(bytes)?;
    ensure!(
        unprotect(&blob)?.as_slice() == bytes,
        "Windows storage verification failed"
    );
    atomic(p, &blob)?;
    ensure!(
        unseal(p)?.as_slice() == bytes,
        "Shiftfold record verification failed"
    );
    Ok(())
}
pub fn unseal(p: &Path) -> Result<Zeroizing<Vec<u8>>> {
    unprotect(&fs::read(p)?)
}
pub fn valid(auth: &V) -> Result<()> {
    ensure!(
        ["access_token", "refresh_token", "id_token"]
            .iter()
            .any(|k| auth["tokens"][*k].as_str().is_some_and(|s| !s.is_empty()))
            || auth["OPENAI_API_KEY"]
                .as_str()
                .is_some_and(|s| !s.is_empty()),
        "This profile has no usable sign-in. The saved record was preserved."
    );
    Ok(())
}
pub fn store(p: &Path, auth: &V) -> Result<()> {
    valid(auth)?;
    let bytes = Zeroizing::new(serde_json::to_vec(auth)?);
    if p.is_file() {
        let old = unseal(p)?;
        if old.as_slice() == bytes.as_slice() {
            return Ok(());
        }
        atomic(&p.with_extension("previous"), &fs::read(p)?)?;
    }
    seal(p, &bytes)
}
pub fn load(p: &Path) -> Result<V> {
    let v = serde_json::from_slice(&unseal(p)?)?;
    valid(&v)?;
    Ok(v)
}
fn cipher(pass: &str, salt: &[u8]) -> Result<Aes256Gcm> {
    ensure!(!pass.is_empty(), "Enter a passphrase.");
    let mut key = Zeroizing::new([0u8; 32]);
    let pass = Zeroizing::new(pass.nfkc().collect::<String>());
    let params = scrypt::Params::new(15, 8, 1, 32).unwrap();
    scrypt::scrypt(pass.as_bytes(), salt, &params, &mut *key)
        .map_err(|_| anyhow!("Key derivation failed"))?;
    Ok(Aes256Gcm::new((&*key).into()))
}
pub fn export(v: &V, pass: &str) -> Result<V> {
    let salt = random::<16>();
    let iv = random::<12>();
    let mut data = cipher(pass.trim(), &salt)?
        .encrypt(
            Nonce::from_slice(&iv),
            Zeroizing::new(serde_json::to_vec(v)?).as_slice(),
        )
        .map_err(|_| anyhow!("Export encryption failed"))?;
    let tag = data.split_off(data.len() - 16);
    Ok(
        json!({"cmSecure":1,"kdf":{"algo":"scrypt","N":32768,"r":8,"p":1,"salt":B64.encode(salt)},"cipher":"aes-256-gcm","iv":B64.encode(iv),"tag":B64.encode(tag),"data":B64.encode(data)}),
    )
}
pub fn import(v: &V, pass: &str) -> Result<V> {
    let k = &v["kdf"];
    ensure!(
        v["cmSecure"] == 1
            && v["cipher"] == "aes-256-gcm"
            && k["algo"] == "scrypt"
            && k["N"] == 32768
            && k["r"] == 8
            && k["p"] == 1,
        "Unsupported Shiftfold export"
    );
    let decode = |v: &V| B64.decode(v.as_str().unwrap_or(""));
    let salt = decode(&k["salt"])?;
    let iv = decode(&v["iv"])?;
    let tag = decode(&v["tag"])?;
    ensure!(
        salt.len() == 16 && iv.len() == 12 && tag.len() == 16,
        "Damaged Shiftfold export"
    );
    let mut data = decode(&v["data"])?;
    data.extend(tag);
    let bytes = Zeroizing::new(
        cipher(pass, &salt)?
            .decrypt(Nonce::from_slice(&iv), data.as_slice())
            .map_err(|_| anyhow!("Wrong passphrase or damaged export."))?,
    );
    Ok(serde_json::from_slice(&bytes)?)
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn session_key_verification() -> Result<()> {
        let dir = std::env::temp_dir().join(id());
        let path = dir.join("session-key.json");
        let key = session_key(&path, "test")?;
        let iv = random::<12>();
        let ciphertext = key
            .encrypt(Nonce::from_slice(&iv), b"dummy".as_slice())
            .unwrap();
        assert!(session_key(&path, "wrong").is_err());
        assert_eq!(
            session_key(&path, "test")?
                .decrypt(Nonce::from_slice(&iv), ciphertext.as_slice())
                .unwrap(),
            b"dummy"
        );
        fs::remove_dir_all(dir)?;
        Ok(())
    }
    #[test]
    fn authenticated_roundtrip() {
        let a = json!({"profiles":[]});
        let mut b = export(&a, "test").unwrap();
        assert_eq!(import(&b, "test").unwrap(), a);
        assert!(import(&b, "wrong").is_err());
        b["tag"] = json!("");
        assert!(import(&b, "test").is_err());
    }
    #[test]
    fn encrypted_replacement() {
        let dir = std::env::temp_dir().join(id());
        let p = dir.join("auth.bin");
        let mut a = json!({"tokens":{"access_token":"sample-secret-only"}});
        store(&p, &a).unwrap();
        assert_eq!(load(&p).unwrap(), a);
        assert!(!String::from_utf8_lossy(&fs::read(&p).unwrap()).contains("sample-secret-only"));
        assert!(store(&p, &json!({})).is_err());
        let first = a.clone();
        a["tokens"]["access_token"] = json!("changed");
        store(&p, &a).unwrap();
        assert_eq!(load(&p.with_extension("previous")).unwrap(), first);
        fs::remove_dir_all(dir).unwrap();
    }
}
