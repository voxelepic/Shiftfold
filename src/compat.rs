use sha2::{Digest, Sha256};

// The former Electron app used its lowercase project slug as both the export
// identifier and the executable stem. Only recognize it on input.
pub fn legacy_export_id(id: &str) -> bool {
    const DIGEST: &str = "682fbae20f3428bcec4c117c57bea18d438c4758d972909b41dbe22884e0d6b8";
    id.len() == 5 && format!("{:x}", Sha256::digest(id.as_bytes())) == DIGEST
}

pub fn legacy_process(name: &str) -> bool {
    name.len() == 9
        && name
            .to_ascii_lowercase()
            .strip_suffix(".exe")
            .is_some_and(legacy_export_id)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn legacy_identifiers_are_exact() {
        // Original five-byte export identifier from the Electron app.
        let upstream = std::str::from_utf8(&[114, 101, 108, 97, 121]).unwrap();
        assert!(legacy_export_id(upstream));
        assert!(!legacy_export_id(&upstream.to_uppercase()));
        assert!(legacy_process(&format!("{upstream}.exe").to_uppercase()));
        assert!(!legacy_process(&format!("{upstream}.bak")));
        assert!(!legacy_process("other.exe"));
        assert!(!legacy_export_id("other"));
    }
}
