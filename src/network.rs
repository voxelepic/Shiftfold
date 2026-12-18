use crate::{now, vault::*};
use anyhow::{anyhow, bail, ensure, Result};
use base64::{engine::general_purpose::URL_SAFE_NO_PAD as URL64, Engine};
use chrono::{DateTime, Utc};
use reqwest::blocking::Client;
use serde_json::{json, Value as V};
use sha2::{Digest, Sha256};
use std::{
    io::{BufRead, BufReader, Read, Write},
    net::TcpListener,
    sync::Mutex,
    thread,
    time::{Duration, Instant},
};
const CLIENT: &str = "app_EMoamEEZ73f0CkXaXp7hrann";
const CALLBACK: &str = "http://localhost:1455/auth/callback";
const TOKEN: &str = "https://auth.openai.com/oauth/token";
pub fn text<'a>(v: &'a V, k: &str) -> &'a str {
    v[k].as_str().unwrap_or("")
}
fn first<'a>(v: &'a V, keys: &str) -> &'a V {
    keys.split_whitespace()
        .find_map(|k| v.get(k).filter(|x| !x.is_null()))
        .unwrap_or(&V::Null)
}
fn claims(a: &V, name: &str) -> V {
    text(&a["tokens"], name)
        .split('.')
        .nth(1)
        .and_then(|p| URL64.decode(p.trim_end_matches('=')).ok())
        .and_then(|b| serde_json::from_slice(&b).ok())
        .unwrap_or(V::Null)
}
pub fn identity(a: &V, mail: bool) -> String {
    let keys = if mail {
        "email account_email accountEmail"
    } else {
        "account_id accountId chatgpt_account_id chatgptAccountId"
    };
    for v in [
        a,
        &a["tokens"],
        &a["account"],
        &claims(a, "id_token"),
        &claims(a, "access_token"),
    ] {
        for obj in [
            v,
            &v["https://api.openai.com/auth"],
            &v["https://api.openai.com/profile"],
        ] {
            if let Some(s) = first(obj, keys).as_str().filter(|s| !s.is_empty()) {
                return if mail { s.to_lowercase() } else { s.into() };
            }
        }
    }
    text(&a["account"], if mail { "email" } else { "id" }).to_owned()
}
pub fn client(settings: &V) -> Result<Client> {
    let mut b = Client::builder()
        .timeout(Duration::from_secs(12))
        .connect_timeout(Duration::from_secs(7))
        .redirect(reqwest::redirect::Policy::none());
    if settings["proxyEnabled"] == true && !text(settings, "proxyUrl").is_empty() {
        b = b.proxy(
            reqwest::Proxy::all(text(settings, "proxyUrl"))
                .map_err(|_| anyhow!("Check the proxy URL."))?,
        );
    }
    Ok(b.build()?)
}
#[derive(Debug)]
pub struct SignInRequired;
impl std::fmt::Display for SignInRequired {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str("This sign-in has expired. Sign in again to reconnect this account.")
    }
}
impl std::error::Error for SignInRequired {}
fn exchange(c: &Client, fields: &[(&str, &str)]) -> Result<V> {
    let res = c
        .post(TOKEN)
        .form(fields)
        .send()
        .map_err(|_| anyhow!("Cannot reach the login service."))?;
    // Never treat a transport error, rate limit or server outage as a logout.
    if fields.contains(&("grant_type", "refresh_token")) && res.status().as_u16() == 401 {
        return Err(SignInRequired.into());
    }
    ensure!(
        res.status().is_success(),
        "Login service returned HTTP {}. Sign in again if needed.",
        res.status().as_u16()
    );
    let data: V = res.json().map_err(|_| anyhow!("Invalid login response"))?;
    ensure!(
        !text(&data, "access_token").is_empty(),
        "No access token returned"
    );
    Ok(data)
}
pub fn expired(a: &V) -> bool {
    claims(a, "access_token")["exp"]
        .as_i64()
        .or_else(|| claims(a, "id_token")["exp"].as_i64())
        .is_some_and(|n| n <= Utc::now().timestamp() + 15)
}
pub fn renew(c: &Client, auth: &V) -> Result<V> {
    let refresh = text(&auth["tokens"], "refresh_token");
    ensure!(
        !refresh.is_empty(),
        "Sign in again to refresh this account."
    );
    let data = exchange(
        c,
        &[
            ("grant_type", "refresh_token"),
            ("client_id", CLIENT),
            ("refresh_token", refresh),
        ],
    )?;
    let mut out = auth.clone();
    for k in ["access_token", "id_token", "refresh_token"] {
        if !text(&data, k).is_empty() {
            out["tokens"][k] = data[k].clone()
        }
    }
    out["last_refresh"] = json!(now());
    Ok(out)
}
pub fn usage(c: &Client, a: &V) -> Result<Option<V>> {
    let account = identity(a, false);
    ensure!(!account.is_empty(), "Missing account ID");
    for key in ["access_token", "id_token"] {
        let token = text(&a["tokens"], key);
        if token.is_empty() {
            continue;
        }
        let result = c
            .get("https://chatgpt.com/backend-api/wham/usage")
            .bearer_auth(token)
            .header("ChatGPT-Account-Id", &account)
            .send()
            .map_err(|_| anyhow!("Quota request failed. Check your connection or proxy."))?;
        match result.status().as_u16() {
            401 | 403 => continue,
            200 => {
                let data: V = result
                    .json()
                    .map_err(|_| anyhow!("Unexpected usage response"))?;
                return Ok(Some(parse(&data)?));
            }
            n => bail!("Quota request returned HTTP {n}"),
        }
    }
    Ok(None)
}
fn num(v: &V, keys: &str) -> Option<f64> {
    let n = first(v, keys);
    n.as_f64()
        .or_else(|| n.as_str()?.parse().ok())
        .filter(|v| v.is_finite())
}
fn pool(w: &V) -> Option<V> {
    let pct = num(w, "used_percent usedPercent");
    let rem_pct = num(w, "remaining_percent remainingPercent");
    let limit = num(w, "limit total quota").or_else(|| pct.or(rem_pct).map(|_| 100.))?;
    let used = num(w, "used consumed").or(pct);
    let remaining = num(w, "remaining available")
        .or(rem_pct)
        .or_else(|| used.map(|n| (limit - n).max(0.)))?;
    let mut v = json!({"remaining":remaining,"limit":limit,"used":used.unwrap_or(limit-remaining)});
    let keys = "resetAt reset_at resets_at";
    let raw = first(w, keys);
    if let Some(t) =
        num(w, keys).or_else(|| num(w, "reset_seconds resetAfterSeconds reset_after_seconds"))
    {
        let ms = if t > 1e10 {
            t
        } else if t > 1e9 {
            t * 1000.
        } else {
            Utc::now().timestamp_millis() as f64 + t * 1000.
        };
        if let Some(date) = DateTime::from_timestamp_millis(ms as i64) {
            v["resetAt"] = json!(date.to_rfc3339())
        }
    } else if raw.is_string() {
        v["resetAt"] = raw.clone()
    }
    Some(v)
}
fn parse(body: &V) -> Result<V> {
    for c in [
        body,
        &body["codex"],
        &body["codex_usage"],
        &body["usage"],
        &body["limits"],
        &body["rate_limit"],
        &body["rate_limits"],
        &body["spend_control"],
    ] {
        let mut windows = [
            "five_hour fiveHour 5h five_hour_limit fiveHourLimit",
            "weekly week weekly_limit weeklyLimit",
            "individual_limit individualLimit monthly",
            "credits credit credit_balance creditBalance",
        ]
        .map(|k| pool(first(c, k)));
        let pair = [
            first(c, "primary_window primaryWindow"),
            first(c, "secondary_window secondaryWindow"),
        ];
        for w in pair {
            if let Some(p) = pool(w) {
                let seconds = num(w, "limit_window_seconds window_seconds windowSeconds")
                    .or_else(|| num(w, "window_minutes windowMinutes").map(|m| m * 60.));
                let idx = match seconds {
                    Some(t) if t >= 2160000. => 2,
                    Some(t) if t >= 259200. => 1,
                    Some(t) if t <= 43200. => 0,
                    _ if pair[1].is_null() && windows[1].is_none() => 1,
                    _ => windows.iter().position(Option::is_none).unwrap_or(0),
                };
                windows[idx].get_or_insert(p);
            }
        }
        let mut out = json!({"status":"available","checkedAt":now(),"source":"chatgpt-wham"});
        let mut pools = Vec::new();
        for (i, (k, label, id)) in [
            ("fiveHour", "5-hour", "five-hour"),
            ("weekly", "Weekly", "weekly"),
            ("monthly", "Monthly", "monthly"),
            ("credits", "Credits", "credits"),
        ]
        .into_iter()
        .enumerate()
        {
            if let Some(mut p) = windows[i].take() {
                out[k] = p.clone();
                p["id"] = json!(format!("codex-{id}"));
                p["label"] = json!(label);
                p["status"] = json!(if p["remaining"].as_f64().unwrap_or(0.) <= 0. {
                    "exhausted"
                } else {
                    "available"
                });
                pools.push(p)
            }
        }
        if !pools.is_empty() {
            out["pools"] = V::Array(pools);
            if let Some(plan) = first(body, "plan_type planType").as_str() {
                out["planType"] = json!(plan)
            }
            return Ok(out);
        }
    }
    bail!("Quota data unavailable. Kept the last known limits.")
}
pub fn percent(u: &V) -> Option<f64> {
    let p = u["pools"]
        .get(0)
        .unwrap_or_else(|| first(u, "fiveHour weekly monthly credits"));
    let limit = p["limit"].as_f64()?;
    if limit <= 0. {
        return None;
    }
    Some(p["remaining"].as_f64()? * 100. / limit)
}
pub fn limited(u: &V, t: f64) -> bool {
    percent(u).is_some_and(|v| v <= t)
        || u["pools"].as_array().is_some_and(|p| {
            p.iter()
                .any(|v| v["status"] == "exhausted" || v["remaining"].as_f64() == Some(0.))
        })
}

pub struct Capture {
    pub key: String,
    verifier: String,
    state: String,
    pub url: String,
    listener: TcpListener,
    started: Instant,
    pub result: Option<V>,
}
pub type Login = Mutex<Option<Capture>>;
impl Capture {
    pub fn start() -> Result<Self> {
        let listener = TcpListener::bind("127.0.0.1:1455")
            .map_err(|_| anyhow!("Another sign-in is using port 1455."))?;
        listener.set_nonblocking(true)?;
        let verifier = URL64.encode(random::<64>());
        let state = id();
        let challenge = URL64.encode(Sha256::digest(verifier.as_bytes()));
        let url = url::Url::parse_with_params(
            "https://auth.openai.com/oauth/authorize",
            &[
                ("response_type", "code"),
                ("client_id", CLIENT),
                ("redirect_uri", CALLBACK),
                ("scope", "openid profile email offline_access"),
                ("code_challenge_method", "S256"),
                ("code_challenge", &challenge),
                ("id_token_add_organizations", "true"),
                ("codex_cli_simplified_flow", "true"),
                ("originator", "codex_manager"),
                ("state", &state),
                ("prompt", "login"),
            ],
        )?;
        Ok(Self {
            key: id(),
            verifier,
            state,
            url: url.into(),
            listener,
            started: Instant::now(),
            result: None,
        })
    }
}
pub fn wait_login(login: &Login, key: &str, settings: &V) -> Result<V> {
    let (listener, state, verifier, start) = {
        let l = login.lock().unwrap();
        let s = l
            .as_ref()
            .filter(|s| s.key == key)
            .ok_or_else(|| anyhow!("Sign-in canceled"))?;
        (
            s.listener.try_clone()?,
            s.state.clone(),
            s.verifier.clone(),
            s.started,
        )
    };
    loop {
        ensure!(
            login.lock().unwrap().as_ref().is_some_and(|s| s.key == key),
            "Sign-in canceled"
        );
        ensure!(start.elapsed().as_secs() < 900, "Sign-in timed out");
        let mut stream = match listener.accept() {
            Ok((s, _)) => s,
            Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => {
                thread::sleep(Duration::from_millis(80));
                continue;
            }
            Err(e) => return Err(e.into()),
        };
        stream.set_read_timeout(Some(Duration::from_secs(2)))?;
        let mut line = String::new();
        if BufReader::new((&stream).take(16384))
            .read_line(&mut line)
            .is_err()
        {
            continue;
        }
        let Some(raw) = line.split_whitespace().nth(1) else {
            continue;
        };
        let Ok(url) = url::Url::parse(&format!("http://localhost{raw}")) else {
            continue;
        };
        let q = url
            .query_pairs()
            .collect::<std::collections::HashMap<_, _>>();
        if url.path() != "/auth/callback" || q.get("state").is_none_or(|v| v != &state) {
            let _ = stream.write_all(
                b"HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\nInvalid login request",
            );
            continue;
        }
        let _=stream.write_all(b"HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\nReturn to Shiftfold to complete sign-in.");
        drop(stream);
        let code = q
            .get("code")
            .ok_or_else(|| anyhow!("Login was not completed"))?;
        let resp = exchange(
            &client(settings)?,
            &[
                ("grant_type", "authorization_code"),
                ("code", code),
                ("redirect_uri", CALLBACK),
                ("client_id", CLIENT),
                ("code_verifier", &verifier),
            ],
        )?;
        ensure!(
            !text(&resp, "id_token").is_empty() && !text(&resp, "refresh_token").is_empty(),
            "Incomplete login response"
        );
        let mut auth = json!({"auth_mode":"chatgpt","last_refresh":now(),"tokens":{"access_token":resp["access_token"],"refresh_token":resp["refresh_token"],"id_token":resp["id_token"],"account_id":resp["account_id"]}});
        let account = identity(&auth, false);
        ensure!(!account.is_empty(), "No account ID provided");
        auth["tokens"]["account_id"] = json!(account);
        let email = identity(&auth, true);
        let mut l = login.lock().unwrap();
        let s = l
            .as_mut()
            .filter(|s| s.key == key)
            .ok_or_else(|| anyhow!("Sign-in canceled"))?;
        s.result = Some(auth);
        return Ok(json!({"captureId":key,"accountEmail":email,"suggestedName":email}));
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn windows_from_quota() {
        let u=parse(&json!({"rate_limit":{"primary_window":{"used_percent":14,"limit_window_seconds":18000},"secondary_window":{"used_percent":100,"limit_window_seconds":604800}}})).unwrap();
        assert_eq!(percent(&u), Some(86.));
        assert!(limited(&u, 0.));
        assert_eq!(u["weekly"]["remaining"], 0.);
    }
    #[test]
    fn cancel_login() {
        let l = Mutex::new(None);
        assert!(wait_login(&l, "other", &V::Null).is_err());
    }
}
