use crate::{managed, network::*, now, platform, vault::*};
use anyhow::{anyhow, bail, ensure, Result};
use chrono::Utc;
use serde_json::{json, Value as V};
use std::{
    collections::HashSet,
    fs,
    path::{Path, PathBuf},
};

pub struct Store {
    pub root: PathBuf,
    pub live: PathBuf,
    pub settings: V,
    pub sandbox: bool,
    pub pending_import: Option<(PathBuf, Vec<u8>)>,
    pub notices: Vec<(String, String, String, bool)>,
    pub detected: String,
    quota_warning: Option<(String, Option<String>)>,
}
pub fn defaults() -> V {
    json!({"autoSwitchEnabled":false,"pollingIntervalMinutes":20,"theme":"system","language":"en","hideEmails":false,"autoRefreshQuota":true,"autoSyncCurrentAccount":false,"syncIntervalMinutes":5,"startWithSystem":false,"lowQuotaAlerts":true,"notifyWhenAvailable":true,"lowQuotaThresholdPercent":15,"proxyEnabled":false,"proxyUrl":"","serviceRunning":true,"availabilityByProfile":{}})
}
fn apply_settings(s: &mut V, patch: &V) -> Result<()> {
    for (key, value) in patch
        .as_object()
        .ok_or_else(|| anyhow!("Invalid settings"))?
    {
        match key.as_str() {
            "executablePath" => {
                let p = text(patch, key);
                ensure!(
                    p.is_empty() || platform::allowed(Path::new(p)),
                    "Select Codex.exe or ChatGPT.exe."
                );
                s[key] = json!(p)
            }
            "lowQuotaThresholdPercent" | "pollingIntervalMinutes" | "syncIntervalMinutes" => {
                let (min, max) = match key.as_str() {
                    "pollingIntervalMinutes" => (15, 30),
                    "syncIntervalMinutes" => (1, 30),
                    _ => (1, 95),
                };
                s[key] = json!(value
                    .as_i64()
                    .ok_or_else(|| anyhow!("Invalid numeric setting"))?
                    .clamp(min, max))
            }
            "theme" => {
                ensure!(
                    matches!(text(patch, key), "dark" | "light" | "system"),
                    "Invalid theme"
                );
                s[key] = value.clone()
            }
            "language" | "proxyUrl" => s[key] = json!(text(patch, key).trim()),
            _ if defaults()[key].is_boolean() && value.is_boolean() => s[key] = value.clone(),
            _ => (),
        }
    }
    Ok(())
}
fn newer(saved: &V, incoming: &V) -> bool {
    let stamp = |a: &V| chrono::DateTime::parse_from_rfc3339(text(a, "last_refresh")).ok();
    matches!((stamp(saved),stamp(incoming)),(Some(a),Some(b)) if a>b)
}
pub fn same(a: &V, b: &V) -> bool {
    let (x, y) = (identity(a, true), identity(b, true));
    let (u, v) = (identity(a, false), identity(b, false));
    if !u.is_empty() && !v.is_empty() && u != v {
        return false;
    }
    if !x.is_empty() && !y.is_empty() {
        return x == y;
    }
    !u.is_empty() && u == v || a == b
}
fn safe_id(s: &str) -> Result<()> {
    ensure!(
        !s.is_empty()
            && s.len() <= 128
            && s.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-'),
        "Invalid profile identifier"
    );
    Ok(())
}
fn protected_json(p: &Path, data: &V) -> Result<()> {
    seal(p, &serde_json::to_vec(data)?)
}
fn timekey() -> String {
    format!("{}-{}", Utc::now().format("%Y%m%d-%H%M%S"), &id()[..8])
}
pub fn mask(s: &str) -> String {
    s.split_whitespace()
        .map(|word| {
            if word.contains('@') {
                "••••••"
            } else {
                word
            }
        })
        .collect::<Vec<_>>()
        .join(" ")
}
fn plan(m: &V) -> String {
    let current = text(&m["usage"], "planType").trim();
    let name = if current.is_empty() {
        text(m, "planType").trim()
    } else {
        current
    };
    name.to_ascii_lowercase()
}

// A zero credit balance alone says nothing about the included usage windows.
fn has_quota(usage: &V) -> Option<bool> {
    if usage["status"] != "available" {
        return None;
    }
    let mut available = None;
    let pools = usage["pools"].as_array().into_iter().flatten();
    for pool in pools.chain([&usage["fiveHour"], &usage["weekly"], &usage["monthly"]]) {
        if pool.is_null() || text(pool, "id") == "codex-credits" {
            continue;
        }
        if pool["status"] == "exhausted" {
            return Some(false);
        }
        if pool["limit"].as_f64().is_some_and(|n| n > 0.) {
            if let Some(left) = pool["remaining"].as_f64() {
                if left <= 0. {
                    return Some(false);
                }
                available = Some(true);
            }
        }
    }
    available
}

impl Store {
    pub fn new(root: PathBuf, live: PathBuf, sandbox: bool) -> Result<Self> {
        let file = root.join("settings.bin");
        let mut settings = defaults();
        if file.try_exists()? {
            let loaded: V = serde_json::from_slice(&unseal(&file)?)?;
            ensure!(loaded.is_object(), "Invalid saved settings");
            settings
                .as_object_mut()
                .unwrap()
                .extend(loaded.as_object().unwrap().clone());
        } else if root.join("transfer.json").exists() {
            bail!("Missing encrypted settings. Restore your backup before continuing.")
        }
        fs::create_dir_all(root.join("profiles"))?;
        let detected = if sandbox {
            String::new()
        } else {
            platform::target(text(&settings, "executablePath"))
                .map(|p| p.to_string_lossy().into_owned())
                .unwrap_or_default()
        };
        Ok(Self {
            root,
            live,
            settings,
            sandbox,
            pending_import: None,
            notices: vec![],
            quota_warning: None,
            detected,
        })
    }
    pub fn profile(&self, key: &str) -> Result<PathBuf> {
        safe_id(key)?;
        Ok(self.root.join("profiles").join(key))
    }
    fn record(&self, key: &str) -> Result<V> {
        let v = read_json(&self.profile(key)?.join("manifest.json"))?;
        ensure!(
            v["id"] == key && v["name"].is_string(),
            "Profile metadata mismatch"
        );
        Ok(v)
    }
    fn update(&self, m: &V) -> Result<()> {
        let p = self.profile(text(m, "id"))?;
        save_json(&p.join("manifest.json"), m)
    }
    fn list(&self) -> Result<Vec<V>> {
        let mut all = vec![];
        for e in fs::read_dir(self.root.join("profiles"))? {
            let e = e?;
            if !e.file_type()?.is_dir() {
                continue;
            }
            let key = e.file_name().to_string_lossy().to_string();
            let m = self.record(&key)?;
            ensure!(
                e.path().join("auth.bin").is_file(),
                "A saved sign-in is missing. Restore the profile backup."
            );
            all.push(m)
        }
        Ok(all)
    }
    fn auth(&self, key: &str) -> Result<V> {
        load(&self.profile(key)?.join("auth.bin"))
    }
    fn live_auth(&self) -> Result<Option<V>> {
        let p = self.live.join("auth.json");
        if !p.try_exists()? {
            return Ok(None);
        }
        let a =
            read_json(&p).map_err(|_| anyhow!("Codex sign-in cannot be read. No changes made."))?;
        valid(&a)?;
        Ok(Some(a))
    }
    fn matching(&self, auth: &V) -> Result<Option<String>> {
        let email = identity(auth, true);
        for m in self.list()? {
            if !email.is_empty()
                && !text(&m, "email").is_empty()
                && !email.eq_ignore_ascii_case(text(&m, "email"))
            {
                continue;
            }
            let key = text(&m, "id");
            if same(auth, &self.auth(key)?) {
                return Ok(Some(key.into()));
            }
        }
        Ok(None)
    }
    pub fn active(&self) -> Result<Option<String>> {
        if let Some(a) = self.live_auth()? {
            return self.matching(&a);
        }
        Ok(None)
    }
    pub fn state(&self) -> Result<V> {
        let active = self.active().unwrap_or_default();
        let mut profiles = self.list()?;
        for m in &mut profiles {
            let key = text(m, "id").to_owned();
            m["isActive"] = json!(active.as_deref() == Some(&key));
            if text(m, "email").is_empty() {
                if let Ok(a) = self.auth(&key) {
                    m["email"] = json!(identity(&a, true))
                }
            }
            // Never serialize sign-in data, internal paths or unrecognized manifest fields into the webview.
            m.as_object_mut().unwrap().retain(|k, _| {
                matches!(
                    k.as_str(),
                    "id" | "name"
                        | "email"
                        | "usage"
                        | "planType"
                        | "isActive"
                        | "createdAt"
                        | "updatedAt"
                        | "lastBackupAt"
                        | "lastUsedAt"
                )
            });
        }
        profiles.sort_by(|a, b| {
            b["isActive"]
                .as_bool()
                .cmp(&a["isActive"].as_bool())
                .then_with(|| {
                    percent(&b["usage"])
                        .partial_cmp(&percent(&a["usage"]))
                        .unwrap_or(std::cmp::Ordering::Equal)
                })
                .then_with(|| text(a, "name").cmp(text(b, "name")))
        });
        let warning = self.quota_warning.as_ref().and_then(|(source, free)| {
            if active.as_ref() != Some(source) {
                return None;
            }
            let target = free.as_ref().filter(|id| {
                profiles.iter().any(|m| {
                    m["id"] == **id && plan(m) == "free" && has_quota(&m["usage"]) == Some(true)
                })
            });
            Some(json!({"freeProfileId":target}))
        });
        let mut s = self.settings.clone();
        s["activeProfileId"] = json!(active);
        Ok(
            json!({"profiles":profiles,"quotaWarning":warning,"settings":s,"defaultExecutablePath":self.detected,"appInfo":{"version":env!("CARGO_PKG_VERSION"),"platform":"Windows · Rust + Tauri","storageEncrypted":true,"license":"CC BY-NC-SA 4.0"}}),
        )
    }
    fn save(&self) -> Result<()> {
        protected_json(&self.root.join("settings.bin"), &self.settings)
    }
    pub fn configure(&mut self, patch: &V) -> Result<()> {
        let old = self.settings.clone();
        let mut new = old.clone();
        apply_settings(&mut new, patch)?;
        if new["proxyEnabled"] == true {
            client(&new)?;
        }
        if !self.sandbox && patch.get("startWithSystem").is_some() {
            platform::autostart(new["startWithSystem"] == true)?;
        }
        self.settings = new;
        if let Err(e) = self.save() {
            self.settings = old;
            return Err(e);
        }
        if self.settings["autoSwitchEnabled"] != true {
            self.quota_warning = None;
        }
        Ok(())
    }
    pub fn rename(&self, key: &str, name: &str) -> Result<()> {
        let mut m = self.record(key)?;
        if !name.trim().is_empty() {
            m["name"] = json!(name.trim());
            m["updatedAt"] = json!(now());
            self.update(&m)?
        }
        Ok(())
    }
    pub fn backup(&self, key: &str) -> Result<()> {
        let mut m = self.record(key)?;
        let src = self.profile(key)?;
        let dir = self.root.join("backups").join(timekey());
        fs::create_dir_all(&dir)?;
        for file in ["manifest.json", "auth.bin", "managed.bin"] {
            if src.join(file).is_file() {
                let data = fs::read(src.join(file))?;
                atomic(&dir.join(file), &data)?;
                ensure!(
                    data == fs::read(dir.join(file))?,
                    "Backup verification failed"
                );
            }
        }
        ensure!(
            load(&dir.join("auth.bin"))? == self.auth(key)?,
            "Backup did not match"
        );
        m["lastBackupAt"] = json!(now());
        self.update(&m)?;
        self.prune("backups", 10)
    }
    fn prune(&self, sub: &str, max: usize) -> Result<()> {
        let mut dirs = Vec::new();
        for d in fs::read_dir(self.root.join(sub))? {
            let d = d?;
            let name = d.file_name().to_string_lossy().into_owned();
            if d.file_type()?.is_dir()
                && name.len() == 24
                && name.bytes().all(|c| c.is_ascii_hexdigit() || c == b'-')
            {
                dirs.push(d.path());
            }
        }
        dirs.sort();
        for p in dirs.iter().rev().skip(max) {
            fs::remove_dir_all(p)?
        }
        Ok(())
    }
    pub fn delete(&mut self, key: &str) -> Result<()> {
        self.record(key)?;
        let path = self.profile(key)?;
        let archive = self.root.join("removed");
        fs::create_dir_all(&archive)?;
        fs::rename(path, archive.join(format!("{}-{key}", timekey())))?;
        if self.settings["activeProfileId"] == key {
            self.settings["activeProfileId"] = V::Null
        }
        if let Some(o) = self.settings["availabilityByProfile"].as_object_mut() {
            o.remove(key);
        }
        self.save()
    }
    fn create(&self, auth: &V, mut m: V, files: Option<&managed::Files>) -> Result<String> {
        valid(auth)?;
        let key = id();
        m["id"] = json!(key);
        m["updatedAt"] = json!(now());
        if m["createdAt"].is_null() {
            m["createdAt"] = json!(now())
        }
        if text(&m, "email").is_empty() {
            m["email"] = json!(identity(auth, true))
        }
        if text(&m, "name").is_empty() {
            m["name"] = json!(if text(&m, "email").is_empty() {
                "Codex profile"
            } else {
                text(&m, "email")
            })
        }
        let stage = self.root.join(format!("pending-{key}"));
        store(&stage.join("auth.bin"), auth)?;
        if let Some(f) = files {
            managed::write_files(&stage.join("managed.bin"), f)?
        }
        save_json(&stage.join("manifest.json"), &m)?;
        fs::rename(stage, self.profile(&key)?)?;
        Ok(key)
    }
    fn mirror(&self, key: &str, auth: &V) -> Result<()> {
        let manifest = self.record(key)?;
        managed::mirror(
            &self.live,
            text(&manifest, "name"),
            &identity(auth, true),
            auth,
            |previous| {
                if !same(previous, auth) || newer(previous, auth) {
                    return Ok(false);
                }
                store(&self.profile(key)?.join("native-previous.bin"), previous)?;
                Ok(true)
            },
        )
    }
    pub fn capture(&mut self, auth: &V, name: &str, live: bool) -> Result<String> {
        valid(auth)?;
        let email = identity(auth, true);
        let files = if live {
            Some(managed::capture(&self.live)?)
        } else {
            None
        };
        let key = if let Some(key) = self.matching(auth)? {
            let mut m = self.record(&key)?;
            let dir = self.profile(&key)?;
            if !name.trim().is_empty() {
                m["name"] = json!(name.trim())
            }
            if !email.is_empty() {
                m["email"] = json!(email)
            }
            if let Some(f) = &files {
                managed::write_files(&dir.join("managed.bin"), f)?
            }
            if !live || !newer(&self.auth(&key)?, auth) {
                store(&dir.join("auth.bin"), auth)?;
                if m["usage"]["message"] == "Token expired" && !expired(auth) {
                    m["usage"] = V::Null;
                }
            }
            m["updatedAt"] = json!(now());
            self.update(&m)?;
            key
        } else {
            self.create(
                auth,
                json!({"name":name.trim(),"email":email}),
                files.as_ref(),
            )?
        };
        if live {
            self.settings["activeProfileId"] = json!(key);
            self.save()?
        } else {
            self.mirror(&key, auth)?;
        }
        Ok(key)
    }
    pub fn sync(&mut self, name: &str) -> Result<String> {
        let auth = self
            .live_auth()?
            .ok_or_else(|| anyhow!("Sign in to Codex before syncing."))?;
        self.capture(&auth, name, true)
    }
    pub fn bootstrap(&mut self) -> Result<()> {
        if let Ok(Some(a)) = self.live_auth() {
            if let Some(key) = self.matching(&a)? {
                self.settings["activeProfileId"] = json!(key)
            } else if !identity(&a, true).is_empty() {
                self.capture(&a, "", true)?;
            }
        }
        Ok(())
    }
    pub fn export_file(&self, path: &Path, pass: &str) -> Result<V> {
        ensure!(
            !path.starts_with(&self.root) && !path.starts_with(&self.live),
            "Save the export outside the active profile folders."
        );
        let mut profiles = vec![];
        for mut m in self.list()? {
            let key = text(&m, "id").to_owned();
            let a = self.auth(&key)?;
            m["authJson"] = json!(serde_json::to_string(&a)?);
            m["isActive"] = json!(self.settings["activeProfileId"] == key);
            profiles.push(m);
        }
        let count = profiles.len();
        let bundle = json!({"exportedBy":"shiftfold","version":"1.0","exportedAt":now(),"profiles":profiles});
        let sealed = export(&bundle, pass)?;
        ensure!(
            import(&sealed, pass.trim())? == bundle,
            "Export verification failed"
        );
        save_json(path, &sealed)?;
        Ok(json!({"count":count,"path":path}))
    }
    pub fn preview(&mut self, path: PathBuf) -> Result<V> {
        use sha2::{Digest, Sha256};
        ensure!(
            fs::metadata(&path)?.len() < 64 * 1024 * 1024,
            "The export is too large."
        );
        let bytes = fs::read(&path)?;
        let b: V = serde_json::from_slice(&bytes)?;
        let encrypted = b["cmSecure"] == 1;
        let mut profiles = vec![];
        if !encrypted {
            for p in entries(&b)? {
                let m = p.get("manifest").unwrap_or(p);
                profiles.push(json!({"name":m["name"],"email":m["email"]}));
            }
        }
        self.pending_import = Some((path.clone(), Sha256::digest(&bytes).to_vec()));
        Ok(json!({"path":path,"profiles":profiles,"encrypted":encrypted}))
    }
    pub fn confirm(&mut self, p: &str, pass: &str) -> Result<V> {
        use sha2::{Digest, Sha256};
        let (path, hash) = self
            .pending_import
            .as_ref()
            .ok_or_else(|| anyhow!("Choose the import file again."))?;
        ensure!(Path::new(p) == path, "Import path changed");
        let bytes = fs::read(path)?;
        ensure!(
            Sha256::digest(&bytes).as_slice() == hash,
            "Import file changed. Preview it again."
        );
        let mut b: V = serde_json::from_slice(&bytes)?;
        if b["cmSecure"] == 1 {
            b = import(&b, pass)?
        }
        let mut checked = vec![];
        for item in entries(&b)? {
            let m = item.get("manifest").unwrap_or(item);
            let auth = if let Some(t) = item["authJson"].as_str() {
                serde_json::from_str(t)?
            } else {
                item["authJson"].clone()
            };
            valid(&auth)?;
            checked.push((auth,json!({"name":text(m,"name"),"email":text(m,"email"),"usage":m["usage"],"createdAt":m["createdAt"],"planType":m["planType"]})));
        }
        let mut count = 0;
        for (a, m) in checked {
            if self.matching(&a)?.is_none() {
                self.create(&a, m, None)?;
                count += 1
            }
        }
        self.pending_import = None;
        if count == 0 {
            bail!("All selected accounts are already saved. Existing sign-ins were kept.")
        }
        Ok(json!({"path":p,"count":count}))
    }
}
fn entries(v: &V) -> Result<&Vec<V>> {
    let exporter = text(v, "exportedBy");
    ensure!(
        matches!(exporter, "shiftfold" | "codex-manager") || crate::compat::legacy_export_id(exporter),
        "Choose a Shiftfold export."
    );
    v["profiles"]
        .as_array()
        .filter(|a| !a.is_empty())
        .ok_or_else(|| anyhow!("Empty export"))
}
impl Store {
    pub fn switch(&mut self, key: &str) -> Result<()> {
        let mut manifest = self.record(key)?;
        let dir = self.profile(key)?;
        let mut target = self.auth(key)?;
        let mut target_files = managed::read_files(&dir.join("managed.bin"))?;
        if let Some(current) = self.live_auth()? {
            if same(&current, &target) {
                return Ok(());
            }
        }
        let exe = if self.sandbox {
            None
        } else {
            ensure!(
                !platform::electron_running(),
                "Quit the Electron backup before switching."
            );
            Some(
                platform::target(text(&self.settings, "executablePath")).ok_or_else(|| {
                    anyhow!("Choose the Codex executable in Settings before switching.")
                })?,
            )
        };
        if manifest["usage"]["message"] == "Token expired" {
            return Err(SignInRequired.into());
        }
        // Resolve expiry before closing Codex or touching its current sign-in.
        if !self.sandbox && expired(&target) {
            self.refresh_inner(key, true)?;
            manifest = self.record(key)?;
            target = self.auth(key)?;
            ensure!(!expired(&target), "Sign in again before switching.");
        }
        // Validate all incoming data before stopping Codex. Refresh the live snapshot after exit.
        let before = managed::capture(&self.live)?;
        let mut check = target_files.clone();
        managed::prepare(&mut check, &before, &self.root.join("profiles"))?;
        if let Some(exe) = &exe {
            platform::close(exe)?
        }
        let result = (|| -> Result<()> {
            let old = self.live_auth()?;
            let live_files = managed::capture(&self.live)?;
            let backup = self.root.join("backups").join(timekey());
            managed::write_files(&backup.join("managed.bin"), &live_files)?;
            if let Some(a) = &old {
                store(&backup.join("auth.bin"), a)?;
                if same(a, &target) {
                    return Ok(());
                }
                self.capture(a, "", true)?;
            }
            managed::prepare(&mut target_files, &live_files, &self.root.join("profiles"))?;
            let prev = self.settings.clone();
            let action = (|| -> Result<()> {
                managed::apply(&self.live, &target_files, false)?;
                self.mirror(key, &target)?;
                managed::write_files(&dir.join("managed.bin"), &target_files)?;
                // Commit sign-in only after preferences, projects and the native index are ready.
                ensure!(
                    self.live_auth()? == old,
                    "Codex sign-in changed during switching. Retry."
                );
                save_json(&self.live.join("auth.json"), &target)?;
                ensure!(
                    self.live_auth()?.as_ref() == Some(&target),
                    "Could not verify the activated account"
                );
                self.settings["activeProfileId"] = json!(key);
                self.save()?;
                manifest["lastUsedAt"] = json!(now());
                manifest["updatedAt"] = json!(now());
                self.update(&manifest)?;
                Ok(())
            })();
            if let Err(err) = action {
                let current = self.live_auth()?;
                if current.as_ref() == Some(&target) {
                    if let Some(a) = old {
                        save_json(&self.live.join("auth.json"), &a)?
                    } else {
                        fs::remove_file(self.live.join("auth.json"))?
                    }
                }
                self.settings = prev;
                self.save()?;
                managed::apply(&self.live, &live_files, true)?;
                return Err(err);
            }
            let _ = self.prune("backups", 10);
            Ok(())
        })();
        let launch = exe.as_ref().map(|p| platform::launch(p)).transpose();
        result?;
        self.quota_warning = None;
        launch?;
        Ok(())
    }
    pub fn next(&self, threshold: f64) -> Result<Option<String>> {
        let state = self.state()?;
        Ok(state["profiles"]
            .as_array()
            .unwrap()
            .iter()
            .find(|p| {
                p["isActive"] != true
                    && p["usage"]["status"] == "available"
                    && percent(&p["usage"]).is_some()
                    && !limited(&p["usage"], threshold)
            })
            .map(|p| text(p, "id").to_owned()))
    }
    // A batch supplies only the IDs whose quota checks succeeded. When checking
    // just the active account, verify alternatives on demand before switching.
    fn auto_switch(&mut self, current: &str, batch: Option<&HashSet<String>>) -> Result<()> {
        if self.settings["autoSwitchEnabled"] != true || self.active()?.as_deref() != Some(current)
        {
            return Ok(());
        }
        let source = self.record(current)?;
        if plan(&source) != "plus" || has_quota(&source["usage"]) != Some(false) {
            self.quota_warning = None;
            return Ok(());
        }
        let state = self.state()?;
        let mut free = None;
        let mut unverified = false;
        let mut candidates: Vec<_> = state["profiles"].as_array().unwrap().iter().collect();
        // Preserve the dashboard's quota ranking within each group.
        candidates.sort_by_key(|m| plan(m) != "plus");
        for profile in candidates {
            let id = text(profile, "id");
            if id == current || profile["usage"]["message"] == "Token expired" {
                continue;
            }
            let expected = plan(profile);
            let mut candidate = profile.clone();
            if let Some(fresh) = batch {
                if !fresh.contains(id) {
                    unverified |= expected == "plus";
                    continue;
                }
            } else {
                if !matches!(expected.as_str(), "plus" | "free" | "") {
                    continue;
                }
                let Ok(usage) = self.refresh_inner(id, false) else {
                    unverified |= expected == "plus";
                    continue;
                };
                candidate["usage"] = usage;
            }
            let available = has_quota(&candidate["usage"]);
            unverified |= available.is_none() && plan(&candidate) == "plus";
            if available != Some(true) {
                continue;
            }
            match plan(&candidate).as_str() {
                "plus" => {
                    if self.active()?.as_deref() != Some(current) {
                        return Ok(());
                    }
                    self.switch(id)?;
                    self.notices.push((
                        "Account switched".into(),
                        "Shiftfold switched to an account with available quota.".into(),
                        id.into(),
                        false,
                    ));
                    return Ok(());
                }
                "free" if free.is_none() => free = Some(id.to_owned()),
                _ => (),
            }
        }
        if unverified || self.active()?.as_deref() != Some(current) {
            return Ok(());
        }
        if self.quota_warning.as_ref().map(|w| w.0.as_str()) != Some(current) {
            self.notices.push((
                "Quota reached".into(),
                "Switch to a free account or wait for your quota to reset.".into(),
                free.clone().unwrap_or_default(),
                false,
            ));
        }
        self.quota_warning = Some((current.into(), free));
        Ok(())
    }
    pub fn refresh(&mut self, key: &str) -> Result<V> {
        let snapshot = self.refresh_inner(key, false)?;
        self.auto_switch(key, None)?;
        Ok(snapshot)
    }
    pub(crate) fn mark_rejected(&self, key: &str) -> Result<()> {
        let mut m = self.record(key)?;
        if m["usage"]["message"] != "Token expired" {
            m["usage"] =
                json!({"status":"unavailable","message":"Token expired","checkedAt":now()});
            self.update(&m)?;
        }
        Ok(())
    }
    pub(crate) fn refresh_inner(&mut self, key: &str, proactive: bool) -> Result<V> {
        let mut m = self.record(key)?;
        if self.sandbox {
            return Ok(m["usage"].clone());
        }
        ensure!(
            !platform::electron_running(),
            "Quit the Electron backup before refreshing accounts."
        );
        let dir = self.profile(key)?;
        let saved = self.auth(key)?;
        let live = self.live_auth()?;
        let active = live.as_ref().is_some_and(|a| same(a, &saved));
        let auth = live
            .as_ref()
            .filter(|a| active && !newer(&saved, a))
            .unwrap_or(&saved);
        let c = client(&self.settings)?;
        if m["usage"]["message"] == "Token expired" && expired(auth) && auth == &saved {
            return Err(SignInRequired.into());
        }
        let initial = if proactive { None } else { usage(&c, auth)? };
        let mut snapshot = if let Some(u) = initial {
            if active && self.live_auth()?.as_ref() == Some(auth) && auth != &saved {
                store(&dir.join("auth.bin"), auth)?;
            }
            u
        } else {
            let renewed = match renew(&c, auth) {
                Ok(value) => value,
                Err(e) => {
                    if e.is::<SignInRequired>() && expired(auth) && self.auth(key)? == saved {
                        self.mark_rejected(key)?;
                    }
                    return Err(e);
                }
            };
            // A rotated refresh token must be persisted even if the next HTTP request fails.
            store(&dir.join("auth.bin"), &renewed)?;
            if active {
                ensure!(
                    self.live_auth()? == live,
                    "Live account changed during refresh. The new credential is saved in Shiftfold."
                );
                save_json(&self.live.join("auth.json"), &renewed)?;
                self.mirror(key, &renewed)?;
            }
            usage(&c, &renewed)?.ok_or_else(|| anyhow!("Sign in to this account again."))?
        };
        snapshot["accountEmail"] = m["email"].clone();
        if !text(&snapshot, "planType").trim().is_empty() {
            m["planType"] = snapshot["planType"].clone();
        }
        let old = &m["usage"];
        let available = !limited(&snapshot, 0.);
        let crossed = limited(
            &snapshot,
            self.settings["lowQuotaThresholdPercent"]
                .as_f64()
                .unwrap_or(15.),
        ) && !limited(
            old,
            self.settings["lowQuotaThresholdPercent"]
                .as_f64()
                .unwrap_or(15.),
        );
        let name = if self.settings["hideEmails"] == true {
            mask(text(&m, "name"))
        } else {
            text(&m, "name").to_owned()
        };
        if self.settings["notifyWhenAvailable"] == true && available && limited(old, 0.) {
            self.notices.push((
                "Account available again".into(),
                format!("{name} has quota available."),
                key.into(),
                true,
            ));
        }
        let switching = active
            && self.settings["autoSwitchEnabled"] == true
            && text(&m, "planType").trim().eq_ignore_ascii_case("plus")
            && has_quota(&snapshot) == Some(false);
        if self.settings["lowQuotaAlerts"] == true && crossed && !switching {
            let next = if active && self.settings["autoSwitchEnabled"] != true {
                self.next(0.)?
            } else {
                None
            };
            self.notices.push((
                "Low quota".into(),
                format!("{name} is running low on quota."),
                next.clone().unwrap_or_else(|| key.into()),
                next.is_some(),
            ));
        }
        m["usage"] = snapshot.clone();
        m["updatedAt"] = json!(now());
        self.update(&m)?;
        self.settings["availabilityByProfile"][key] = json!({"profileId":key,"status":if available{"available"}else{"at_limit"},"lastUsage":snapshot,"updatedAt":now()});
        self.save()?;
        Ok(snapshot)
    }
    pub fn refresh_all(&mut self) -> Result<()> {
        let active = self.active()?;
        let mut updated = HashSet::new();
        let list = self.list()?;
        for m in &list {
            let key = text(m, "id");
            if self.refresh_inner(key, false).is_ok() {
                updated.insert(key.to_owned());
            }
            if !self.sandbox {
                std::thread::sleep(std::time::Duration::from_millis(200))
            }
        }
        if let Some(id) = active.filter(|id| updated.contains(id)) {
            self.auto_switch(&id, Some(&updated))?;
        }
        ensure!(
            list.is_empty() || !updated.is_empty(),
            "Quota refresh failed. Previous values have been kept."
        );
        Ok(())
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn stale_live_sync_preserves_newer_sign_in() -> Result<()> {
        let root = std::env::temp_dir().join(id());
        let live = root.join("live");
        let mut s = Store::new(root.join("store"), live.clone(), true)?;
        let a = json!({"tokens":{"access_token":"older","account_id":"one"},"last_refresh":"2026-01-01T00:00:00Z"});
        let b = json!({"tokens":{"access_token":"newer","account_id":"one"},"last_refresh":"2026-01-02T00:00:00Z"});
        save_json(&live.join("auth.json"), &b)?;
        let key = s.sync("Test")?;
        save_json(&live.join("auth.json"), &a)?;
        s.sync("")?;
        assert_eq!(s.auth(&key)?, b);
        assert_eq!(s.live_auth()?, Some(a));
        fs::remove_dir_all(root)?;
        Ok(())
    }
    fn set_quota(s: &Store, key: &str, plan: &str, short: u32, weekly: u32) -> Result<()> {
        let mut m = s.record(key)?;
        m["usage"] = json!({"status":"available","planType":plan,
            "pools":[{"limit":100,"remaining":short},{"limit":100,"remaining":weekly},
                {"id":"codex-credits","limit":100,"remaining":0}]});
        s.update(&m)
    }
    #[test]
    fn warning_and_manual_fallback() -> Result<()> {
        let root = std::env::temp_dir().join(id());
        let live = root.join("live");
        let mut s = Store::new(root.join("store"), live.clone(), true)?;
        let account = |id: &str| json!({"tokens":{"access_token":"mock","account_id":id}});
        save_json(&live.join("auth.json"), &account("a"))?;
        let current = s.sync("Current")?;
        let second = s.capture(&account("b"), "Second", false)?;
        let free = s.capture(&account("c"), "Manual", false)?;
        let other = s.capture(&account("d"), "Other", false)?;
        s.configure(&json!({"autoSwitchEnabled":true,"lowQuotaAlerts":false}))?;
        set_quota(&s, &current, " PLUS ", 0, 12)?;
        set_quota(&s, &second, "plus", 83, 0)?;
        set_quota(&s, &free, "Free", 99, 50)?;
        set_quota(&s, &other, "Pro", 100, 99)?;
        s.refresh_all()?;
        s.refresh(&current)?;
        assert_eq!(s.active()?.as_ref(), Some(&current));
        assert_eq!(s.state()?["quotaWarning"]["freeProfileId"], free);
        assert_eq!(s.notices.len(), 1);
        assert!(!s.notices[0].3);
        set_quota(&s, &current, "plus", 50, 12)?;
        s.refresh(&current)?;
        assert!(s.state()?["quotaWarning"].is_null());
        set_quota(&s, &current, "plus", 0, 12)?;
        set_quota(&s, &free, "free", 0, 0)?;
        s.refresh_all()?;
        assert_eq!(s.notices.len(), 2);
        assert_eq!(s.state()?["quotaWarning"], json!({"freeProfileId":null}));
        set_quota(&s, &second, "plus", 1, 3)?;
        s.auto_switch(&current, Some(&HashSet::from([current.clone()])))?;
        assert_eq!(s.active()?.as_ref(), Some(&current));
        s.refresh_all()?;
        assert_eq!(s.active()?.as_ref(), Some(&second));
        assert!(s.state()?["quotaWarning"].is_null());
        s.switch(&free)?;
        s.refresh_all()?;
        assert_eq!(s.active()?, Some(free));
        assert!(s.state()?["quotaWarning"].is_null());
        fs::remove_dir_all(root)?;
        Ok(())
    }
    #[test]
    fn switch_only_on_exhaustion() -> Result<()> {
        let root = std::env::temp_dir().join(id());
        let live = root.join("live");
        fs::create_dir_all(&live)?;
        let mut s = Store::new(root.join("store"), live.clone(), true)?;
        let a = json!({"email":"test@example.invalid","tokens":{"access_token":"synthetic","account_id":"one"}});
        let b = json!({"email":"test@example.invalid","tokens":{"access_token":"synthetic2","account_id":"two"}});
        let one = s.capture(&a, "first", false)?;
        let two = s.capture(&b, "second", false)?;
        let native = live.join("profiles/test-example-invalid-chatgpt.json");
        assert_eq!(read_json(&native)?, a);
        save_json(&live.join("auth.json"), &a)?;
        set_quota(&s, &one, "Plus", 1, 10)?;
        set_quota(&s, &two, "plus", 2, 85)?;
        s.configure(&json!({"autoSwitchEnabled":true,"autoSwitchThresholdPercent":10,"serviceRunning":false}))?;
        s.refresh(&one)?;
        assert_eq!(s.active()?.as_ref(), Some(&one));
        set_quota(&s, &one, "Plus", 1, 0)?;
        s.configure(&json!({"autoSwitchEnabled":false}))?;
        s.refresh_all()?;
        assert_eq!(s.active()?.as_ref(), Some(&one));
        s.configure(&json!({"autoSwitchEnabled":true}))?;
        s.auto_switch(&one, Some(&HashSet::from([one.clone()])))?;
        assert!(s.notices.is_empty());
        assert_eq!(s.active()?.as_ref(), Some(&one));
        s.refresh(&one)?;
        assert_eq!(s.active()?, Some(two));
        assert_eq!(s.notices.len(), 1);
        assert_eq!(read_json(&native)?, a);
        fs::remove_dir_all(root)?;
        Ok(())
    }
    #[test]
    fn rejected_account_cannot_replace_session() -> Result<()> {
        let base = std::env::temp_dir().join(id());
        let live = base.join("test");
        fs::create_dir_all(&live)?;
        let mut s = Store::new(base.join("store"), live.clone(), true)?;
        let a = json!({"tokens":{"access_token":"a","account_id":"one"}});
        let b = json!({"tokens":{"access_token":"b","account_id":"two"}});
        save_json(&live.join("auth.json"), &a)?;
        s.sync("Current")?;
        let key = s.capture(&b, "Expired", false)?;
        let mut m = s.record(&key)?;
        m["usage"] = json!({"status":"available","pools":[{"limit":100,"remaining":99}]});
        s.update(&m)?;
        assert!(s.next(0.)?.is_some());
        s.mark_rejected(&key)?;
        assert!(s.next(0.)?.is_none());
        assert!(s.switch(&key).unwrap_err().is::<SignInRequired>());
        assert_eq!(s.live_auth()?, Some(a));
        assert_eq!(s.auth(&key)?, b);
        let mut updated = b.clone();
        updated["tokens"]["access_token"] = json!("new");
        assert_eq!(s.capture(&updated, "", false)?, key);
        assert!(s.record(&key)?["usage"].is_null());
        assert_eq!(s.list()?.len(), 2);
        fs::remove_dir_all(base)?;
        Ok(())
    }
    #[test]
    fn switch_and_recovery() -> Result<()> {
        let root = std::env::temp_dir().join(id());
        let live = root.join("live");
        fs::create_dir_all(&live)?;
        let mut s = Store::new(root.join("store"), live.clone(), true)?;
        let a = json!({"tokens":{"access_token":"synthetic-one","account_id":"first"}});
        let b = json!({"tokens":{"access_token":"synthetic-two","account_id":"second"}});
        save_json(&live.join("auth.json"), &a)?;
        atomic(&live.join("state_5.sqlite"), b"shared")?;
        atomic(&live.join("config.toml"), b"[plugins.example]\non=true")?;
        let one = s.sync("First")?;
        let two = s.capture(&b, "Second", false)?;
        assert_eq!(s.active()?.as_ref(), Some(&one));
        assert!(!s.state()?.to_string().contains("synthetic-one"));
        s.switch(&two)?;
        assert_eq!(s.live_auth()?, Some(b.clone()));
        assert_eq!(s.auth(&one)?, a);
        assert_eq!(s.auth(&two)?, b);
        let original = fs::read(live.join("profiles.json"))?;
        atomic(&live.join("profiles.json"), b"invalid")?;
        assert!(s.switch(&one).is_err());
        assert_eq!(s.live_auth()?, Some(b.clone()));
        atomic(&live.join("profiles.json"), &original)?;
        s.switch(&one)?;
        assert_eq!(s.live_auth()?, Some(a));
        assert_eq!(fs::read(live.join("state_5.sqlite"))?, b"shared");
        assert!(s.profile("../escape").is_err());
        s.rename(&two, "renamed")?;
        s.backup(&two)?;
        let file = root.join("export.json");
        s.export_file(&file, "test pass")?;
        s.delete(&two)?;
        assert_eq!(s.preview(file.clone())?["encrypted"], true);
        assert!(s.confirm(file.to_str().unwrap(), "bad").is_err());
        assert_eq!(s.list()?.len(), 1);
        assert_eq!(s.confirm(file.to_str().unwrap(), "test pass")?["count"], 1);
        assert_eq!(s.list()?.len(), 2);
        assert!(s.matching(&b)?.is_some());
        fs::remove_dir_all(root)?;
        Ok(())
    }
}
