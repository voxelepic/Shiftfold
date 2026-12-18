use crate::vault::*;
use anyhow::{anyhow, ensure, Result};
use base64::{engine::general_purpose::STANDARD, Engine};
use serde_json::{json, Value as V};
use std::{
    collections::{BTreeMap, HashSet},
    fs,
    os::windows::fs::MetadataExt,
    path::{Component, Path},
};
use zeroize::Zeroizing;

pub const MANAGED: &[&str] = &[
    "config.toml",
    "cap_sid",
    "memories",
    "rules",
    "agents",
    "hooks",
    "hooks.json",
    "AGENTS.md",
    ".codex-global-state.json",
    ".codex-global-state.json.bak",
];
pub type Files = BTreeMap<String, String>;
const GLOBAL: &str = ".codex-global-state.json";
fn regular(path: &Path) -> Result<()> {
    ensure!(
        fs::symlink_metadata(path)?.file_attributes() & 0x400 == 0,
        "Shiftfold cannot safely replace a linked file or folder."
    );
    Ok(())
}
fn add(base: &Path, p: &Path, files: &mut Files) -> Result<()> {
    regular(p)?;
    if p.is_dir() {
        for e in fs::read_dir(p)? {
            add(base, &e?.path(), files)?
        }
    } else {
        let name = p
            .strip_prefix(base)?
            .to_str()
            .ok_or_else(|| anyhow!("Unsupported file name"))?
            .to_owned();
        files.insert(name, STANDARD.encode(fs::read(p)?));
    }
    Ok(())
}
pub fn capture(base: &Path) -> Result<Files> {
    let mut files = Files::new();
    regular(base)?;
    for name in MANAGED {
        let p = base.join(name);
        if p.try_exists()? {
            add(base, &p, &mut files)?
        }
    }
    Ok(files)
}
pub fn write_files(path: &Path, files: &Files) -> Result<()> {
    seal(path, &Zeroizing::new(serde_json::to_vec(files)?))
}
pub fn read_files(path: &Path) -> Result<Files> {
    if !path.try_exists()? {
        return Ok(Files::new());
    }
    Ok(serde_json::from_slice(&unseal(path)?)?)
}
fn decode(files: &Files, k: &str) -> Result<Option<Vec<u8>>> {
    Ok(files.get(k).map(|s| STANDARD.decode(s)).transpose()?)
}
fn globals(files: &Files) -> Result<V> {
    let Some(v) = decode(files, GLOBAL)? else {
        return Ok(json!({}));
    };
    let data: V = serde_json::from_slice(&v)?;
    ensure!(data.is_object(), "Invalid Codex workspace data");
    Ok(data)
}
fn merge_projects(target: &mut V, live: &V) {
    target
        .as_object_mut()
        .unwrap()
        .remove("electron-account-renderer-state-v1");
    for k in [
        "electron-saved-workspace-roots",
        "active-workspace-roots",
        "project-order",
        "projectless-thread-ids",
        "electron-completed-local-data-migration-ids",
        "pinned-project-ids",
        "pinned-thread-ids",
    ] {
        let mut seen = HashSet::new();
        let arr: Vec<_> = [&live[k], &target[k]]
            .into_iter()
            .filter_map(V::as_array)
            .flatten()
            .filter_map(V::as_str)
            .filter(|s| seen.insert(s.to_string()))
            .map(str::to_owned)
            .collect();
        if !arr.is_empty() {
            target[k] = json!(arr)
        }
    }
    for k in [
        "electron-workspace-root-labels",
        "thread-workspace-root-hints",
        "local-projects",
        "thread-project-assignments",
        "thread-writable-roots",
        "thread-project-membership-host-ids",
        "app-server-projects-migration-by-host",
        "app-server-project-id-by-legacy-project-id-by-host",
        "project-appearances",
        "thread-projectless-output-directories",
        "sidebar-project-thread-orders",
    ] {
        if let Some(map) = live[k].as_object() {
            if !target[k].is_object() {
                target[k] = json!({})
            }
            for (name, value) in map {
                if k == "app-server-project-id-by-legacy-project-id-by-host"
                    && target[k][name].is_object()
                    && value.is_object()
                {
                    target[k][name]
                        .as_object_mut()
                        .unwrap()
                        .extend(value.as_object().unwrap().clone());
                } else {
                    target[k][name] = value.clone()
                }
            }
        }
    }
    if !live["selected-project"].is_null() {
        target["selected-project"] = live["selected-project"].clone()
    }
}
fn plugins(input: &str) -> (String, BTreeMap<String, String>) {
    let mut rest = String::new();
    let mut parts = BTreeMap::<String, String>::new();
    let mut key = None;
    for line in input.lines() {
        let s = line.trim();
        if s.starts_with('[') && s.contains(']') {
            let name = s.trim_start_matches('[').split(']').next().unwrap().trim();
            key = matches!(
                name.split('.').next().unwrap().to_lowercase().as_str(),
                "plugin" | "plugins" | "marketplace" | "marketplaces" | "tools"
            )
            .then(|| name.to_owned());
        }
        let t = match &key {
            Some(k) => parts.entry(k.clone()).or_default(),
            None => &mut rest,
        };
        t.push_str(line);
        t.push('\n');
    }
    (rest, parts)
}
pub fn prepare(target: &mut Files, live: &Files, profiles: &Path) -> Result<()> {
    let mut g = globals(target)?;
    merge_projects(&mut g, &globals(live)?);
    if g["local-projects"].as_object().is_none_or(|o| o.is_empty()) {
        for entry in fs::read_dir(profiles)? {
            let f = entry?.path().join("managed.bin");
            if let Ok(candidate) = read_files(&f).and_then(|s| globals(&s)) {
                if candidate["local-projects"]
                    .as_object()
                    .is_some_and(|o| !o.is_empty())
                {
                    let merged = candidate;
                    merge_projects(&mut g, &merged);
                    merge_projects(&mut g, &globals(live)?);
                    break;
                }
            }
        }
    }
    if target.contains_key(GLOBAL) || live.contains_key(GLOBAL) || g.get("local-projects").is_some()
    {
        target.insert(
            GLOBAL.into(),
            STANDARD.encode(serde_json::to_vec_pretty(&g)?),
        );
    }
    let config = "config.toml";
    if let Some(raw) = decode(target, config)? {
        let (mut base, mut group) = plugins(std::str::from_utf8(&raw)?);
        group.extend(
            plugins(std::str::from_utf8(
                &decode(live, config)?.unwrap_or_default(),
            )?)
            .1,
        );
        for part in group.values() {
            base.push('\n');
            base.push_str(part)
        }
        target.insert(config.into(), STANDARD.encode(base));
    }
    Ok(())
}
// Limit replacement to the original account-specific allowlist. Sessions, SQLite
// files, native account mirrors and unrelated Codex files are never swept.
pub fn apply(root: &Path, files: &Files, rollback: bool) -> Result<()> {
    for name in files.keys() {
        let mut comps = Path::new(name).components();
        ensure!(
            matches!(comps.next(),Some(Component::Normal(n)) if MANAGED.iter().any(|k|n==*k))
                && comps.all(|x| matches!(x, Component::Normal(_)))
                && !name.contains(':'),
            "Unsafe managed path"
        );
    }
    let current = capture(root)?;
    for (name, content) in files {
        if current.get(name) != Some(content) {
            atomic(&root.join(name), &STANDARD.decode(content)?)?
        }
    }
    for name in current.keys() {
        let top = name.split(['\\', '/']).next().unwrap();
        let is_set = files
            .keys()
            .any(|s| s.split(['\\', '/']).next() == Some(top));
        if (rollback || is_set || name == "cap_sid") && !files.contains_key(name) {
            fs::remove_file(root.join(name))?
        }
    }
    Ok(())
}
pub fn mirror(
    root: &Path,
    name: &str,
    email: &str,
    auth: &V,
    may_replace: impl FnOnce(&V) -> Result<bool>,
) -> Result<()> {
    let p = root.join("profiles.json");
    let mut index = if p.try_exists()? {
        read_json(&p)?
    } else {
        json!({"profiles":[]})
    };
    let list = index["profiles"]
        .as_array_mut()
        .ok_or_else(|| anyhow!("Unexpected Codex profile index. No records removed."))?;
    let old = list.iter().position(|v| {
        !email.is_empty()
            && v["email"]
                .as_str()
                .is_some_and(|s| s.eq_ignore_ascii_case(email))
    });
    let slug = email
        .to_ascii_lowercase()
        .split(|c: char| !c.is_ascii_alphanumeric())
        .filter(|x| !x.is_empty())
        .collect::<Vec<_>>()
        .join("-");
    let mut key = format!(
        "{}-chatgpt",
        if slug.is_empty() {
            id()
        } else {
            slug.chars().take(64).collect()
        }
    );
    let dir = root.join("profiles");
    fs::create_dir_all(&dir)?;
    regular(&dir)?;
    if old.is_none() && dir.join(format!("{key}.json")).exists() {
        key = format!("{key}-{}", &id()[..8])
    }
    let mut entry = old.map(|i| list[i].clone()).unwrap_or(json!({}));
    if let Some(s) = entry["id"].as_str() {
        key = s.to_owned()
    }
    let file = entry["file"]
        .as_str()
        .map(str::to_owned)
        .unwrap_or_else(|| format!("{key}.json"));
    ensure!(
        !file.contains(['/', '\\', ':']) && file.ends_with(".json"),
        "Invalid native account entry"
    );
    let path = dir.join(&file);
    if path.try_exists()? {
        regular(&path)?;
        // An email address can refer to more than one workspace. A mismatch
        // must never cause an unrelated native sign-in to be replaced.
        let Ok(previous) = read_json(&path) else {
            return Ok(());
        };
        if previous != *auth && !may_replace(&previous)? {
            return Ok(());
        }
    }
    entry["id"] = json!(key);
    entry["label"] = json!(name);
    entry["file"] = json!(file);
    entry["email"] = json!(email);
    entry["updatedAt"] = json!(crate::now());
    save_json(&path, auth)?;
    if let Some(i) = old {
        list[i] = entry
    } else {
        list.push(entry)
    }
    save_json(&p, &index)
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn keeps_projects_and_plugins() {
        let mut a = json!({"local-projects":{"one":1},"electron-account-renderer-state-v1":42,"pinned-thread-ids":["a"]});
        merge_projects(
            &mut a,
            &json!({"local-projects":{"two":2},"pinned-thread-ids":["b"]}),
        );
        assert_eq!(a["local-projects"].as_object().unwrap().len(), 2);
        assert_eq!(a["pinned-thread-ids"], json!(["b", "a"]));
        assert!(a.get("electron-account-renderer-state-v1").is_none());
        let (rest, map) = plugins("x=1\n[plugins.a]\ny=2\n[profile]\na=2");
        assert!(
            rest.contains("[profile]") && !rest.contains("y=2") && map.contains_key("plugins.a")
        );
    }
}
