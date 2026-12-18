#![windows_subsystem = "windows"]
mod compat;
mod managed;
mod network;
mod platform;
mod store;
mod updates;
mod vault;
use anyhow::{anyhow, bail, ensure, Result};
use network::{percent, text, Capture, Login};
use serde_json::{json, Value as V};
use std::{
    env, fs,
    path::{Path, PathBuf},
    sync::{
        atomic::{AtomicBool, Ordering},
        Mutex,
    },
    thread,
    time::{Duration, Instant},
};
use store::{mask, Store};
use tauri::{
    menu::{MenuBuilder, MenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    AppHandle, Manager, RunEvent, Theme, WebviewUrl, WebviewWindow, WebviewWindowBuilder,
    WindowEvent,
};
use tauri_winrt_notification::Toast;

fn now() -> String {
    chrono::Utc::now().to_rfc3339()
}
struct Runtime {
    store: Mutex<Option<Store>>,
    root: PathBuf,
    live: PathBuf,
    login: Login,
    view: Mutex<V>,
    cached: Mutex<V>,
    focus: Mutex<Option<String>>,
    parking: AtomicBool,
    frame: AtomicBool,
    offline: bool,
}
fn runtime(a: &AppHandle) -> tauri::State<'_, Runtime> {
    a.state::<Runtime>()
}
fn trusted(w: &WebviewWindow) -> bool {
    w.label() == "dashboard"
        && w.url().is_ok_and(|u| {
            matches!(u.scheme(), "http" | "https") && u.host_str() == Some("tauri.localhost")
        })
}
// Keep the native caption controls, hit testing, snap menu and accessibility.
// Older Windows builds without caption color support retain their system colors.
fn caption(window: &WebviewWindow, dark: bool) {
    use windows_sys::Win32::Graphics::Dwm::{
        DwmSetWindowAttribute, DWMWA_BORDER_COLOR, DWMWA_CAPTION_COLOR, DWMWA_COLOR_DEFAULT,
    };
    let Ok(hwnd) = window.hwnd() else { return };
    for (attribute, dark_color) in [(DWMWA_CAPTION_COLOR, 0x101010), (DWMWA_BORDER_COLOR, 0)] {
        let color: u32 = if dark {
            dark_color
        } else {
            DWMWA_COLOR_DEFAULT
        };
        // SAFETY: hwnd belongs to the live Tauri window and COLORREF is a DWORD.
        unsafe {
            DwmSetWindowAttribute(
                hwnd.0,
                attribute as u32,
                std::ptr::from_ref(&color).cast(),
                std::mem::size_of_val(&color) as u32,
            );
        }
    }
}
// A small neutral pane glyph for the caption. Keep the app icon in the tray.
fn caption_icon(window: &WebviewWindow) {
    use windows_sys::Win32::UI::WindowsAndMessaging::{
        CreateIcon, SendMessageW, ICON_SMALL, WM_SETICON,
    };
    static ICON: std::sync::OnceLock<usize> = std::sync::OnceLock::new();
    let Ok(hwnd) = window.hwnd() else { return };
    let icon = ICON.get_or_init(|| {
        let mut pixels = [0u32; 256];
        for y in 3..13 {
            for x in 1..15 {
                if x == 1 || x == 5 || x == 14 || y == 3 || y == 12 {
                    pixels[y * 16 + x] = 0xff888888;
                }
            }
        }
        // SAFETY: 16x16 monochrome mask and 32-bit BGRA plane. Reuse one
        // process-lifetime icon across WebView recreation.
        unsafe {
            CreateIcon(
                std::ptr::null_mut(),
                16,
                16,
                1,
                32,
                [0u8; 32].as_ptr(),
                pixels.as_ptr().cast(),
            ) as usize
        }
    });
    if *icon != 0 {
        // SAFETY: hwnd is the live dashboard and the icon remains valid.
        unsafe {
            SendMessageW(hwnd.0, WM_SETICON, ICON_SMALL as usize, *icon as isize);
        }
    }
}

#[tauri::command]
fn page_title(window: WebviewWindow, settings: bool) {
    if trusted(&window) {
        let _ = window.set_title(if settings { "Settings" } else { "Accounts" });
        caption_icon(&window);
    }
}

fn open(a: &AppHandle) {
    let rt = runtime(a);
    rt.parking.store(false, Ordering::SeqCst);
    if let Some(w) = a.get_webview_window("dashboard") {
        let _ = w.unminimize();
        let _ = w.show();
        let _ = w.set_focus();
        if let Some(id) = rt.focus.lock().unwrap().take() {
            let _ = w.eval(format!(
                "window.shiftfoldEvent?.('focus',{})",
                json!({"profileId":id})
            ));
        }
        return;
    }
    if rt.frame.swap(true, Ordering::SeqCst) {
        return;
    }
    let theme = match text(&rt.cached.lock().unwrap()["settings"], "theme") {
        "light" => Some(Theme::Light),
        "dark" => Some(Theme::Dark),
        _ => None,
    };
    let result = WebviewWindowBuilder::new(a, "dashboard", WebviewUrl::App("index.html".into()))
        .title("Accounts")
        .theme(theme)
        .visible(false)
        .inner_size(1144., 695.)
        .min_inner_size(884., 561.)
        .on_navigation(|u| {
            u.host_str() == Some("tauri.localhost") && matches!(u.scheme(), "https" | "http")
        })
        .on_new_window(|_, _| tauri::webview::NewWindowResponse::Deny)
        .build();
    rt.frame.store(false, Ordering::SeqCst);
    if let Ok(window) = result {
        caption(
            &window,
            matches!(theme.or_else(|| window.theme().ok()), Some(Theme::Dark)),
        );
        caption_icon(&window);
        let _ = window.show();
    } else {
        alert("The dashboard could not open. Check that Microsoft Edge WebView2 is installed.")
    }
}
fn alert(msg: &str) {
    rfd::MessageDialog::new()
        .set_title("Shiftfold")
        .set_description(msg)
        .set_level(rfd::MessageLevel::Error)
        .show();
}
fn announce(a: &AppHandle, title: &str, body: &str, key: &str, offer: bool) {
    let app = a.clone();
    let key = key.to_owned();
    let mut toast = Toast::new("app.shiftfold.desktop")
        .title(title)
        .text1(body);
    if offer {
        toast = toast.add_button("Switch account", "switch")
    }
    let _ = toast
        .add_button("Open Shiftfold", "show")
        .on_activated(move |action| {
            let a = app.clone();
            let k = key.clone();
            thread::spawn(move || {
                if offer && action.as_deref() == Some("switch") {
                    background(&a, "switchProfile", json!({"profileId":k}));
                } else {
                    if !k.is_empty() {
                        *runtime(&a).focus.lock().unwrap() = Some(k)
                    }
                    open(&a)
                }
            });
            Ok(())
        })
        .show();
}
fn tray_menu(a: &AppHandle, state: &V) -> tauri::Result<()> {
    let Some(tray) = a.tray_by_id("shiftfold") else {
        return Ok(());
    };
    let list = state["profiles"].as_array().unwrap();
    let current = list.iter().find(|m| m["isActive"] == true);
    let label = current
        .map(|m| {
            if text(m, "email").is_empty() {
                text(m, "name")
            } else {
                text(m, "email")
            }
        })
        .unwrap_or("No active account");
    let name = if state["settings"]["hideEmails"] == true {
        mask(label)
    } else {
        label.to_owned()
    };
    let usage = current
        .and_then(|m| percent(&m["usage"]))
        .map(|n| format!("{n:.0}% remaining"))
        .unwrap_or_else(|| "Unavailable".into());
    let item = |id: &str, s: &str, yes: bool| MenuItem::with_id(a, id, s, yes, None::<&str>);
    let menu = MenuBuilder::new(a)
        .item(&item(
            "current",
            &format!("Current: {}", name.replace('&', "&&")),
            false,
        )?)
        .item(&item("quota", &format!("Quota: {usage}"), false)?)
        .separator()
        .item(&item("next", "Switch to Next Account", list.len() > 1)?)
        .item(&item(
            "refresh",
            "Refresh Current Quota",
            current.is_some(),
        )?)
        .separator()
        .text("show", "Show Main Window")
        .text("quit", "Quit Application")
        .build()?;
    tray.set_menu(Some(menu))
}
fn publish(a: &AppHandle, state: V, notices: Vec<(String, String, String, bool)>) {
    *runtime(a).cached.lock().unwrap() = state.clone();
    let _ = tray_menu(a, &state);
    if let Some(w) = a.get_webview_window("dashboard") {
        let _ = w.eval("window.shiftfoldEvent?.('change')");
    }
    for (t, b, k, s) in notices {
        announce(a, &t, &b, &k, s)
    }
}
fn dispatch(a: &AppHandle, method: &str, input: V) -> Result<V> {
    let rt = runtime(a);
    let key = text(&input, "profileId");
    let cid = text(&input, "captureId");
    if method == "needsPassphrase" {
        return Ok(json!(rt.cached.lock().unwrap().is_null()));
    }
    if method == "unlock" {
        let mut slot = rt.store.lock().unwrap();
        ensure!(slot.is_none(), "Already unlocked");
        vault::unlock(&rt.root, text(&input, "passphrase"))?;
        let mut s = Store::new(rt.root.clone(), rt.live.clone(), rt.offline)?;
        if !rt.offline {
            s.bootstrap()?
        }
        let state = s.state()?;
        *slot = Some(s);
        publish(a, state, vec![]);
        if !rt.offline {
            let h = a.clone();
            thread::spawn(move || timers(h));
        }
        return Ok(json!(true));
    }
    ensure!(
        !rt.cached.lock().unwrap().is_null(),
        "Unlock Shiftfold first."
    );
    if rt.offline
        && matches!(
            method,
            "startLoginCapture" | "beginLoginCapture" | "openLoginCapture" | "waitLoginCapture"
        )
    {
        bail!("Login disabled in offline tests.")
    }
    match method {
        "getState" => return Ok(rt.cached.lock().unwrap().clone()),
        "startLoginCapture" | "beginLoginCapture" => {
            // A timed-out capture may still own the loopback port.
            let mut pending = rt.login.lock().unwrap();
            *pending = None;
            let login = Capture::start()?;
            let result = json!({"captureId":login.key,"authorizationUrl":login.url});
            let key = login.key.clone();
            *pending = Some(login);
            drop(pending);
            if method == "beginLoginCapture" {
                let i = json!({"captureId":key});
                dispatch(a, "openLoginCapture", i.clone())?;
                return dispatch(a, "waitLoginCapture", i);
            }
            return Ok(result);
        }
        "openLoginCapture" => {
            let l = rt.login.lock().unwrap();
            let v = l
                .as_ref()
                .filter(|s| s.key == cid)
                .ok_or_else(|| anyhow!("Login expired"))?;
            platform::browse(&v.url)?;
            return Ok(V::Null);
        }
        "waitLoginCapture" => {
            let settings = rt.cached.lock().unwrap()["settings"].clone();
            return network::wait_login(&rt.login, cid, &settings);
        }
        "cancelLoginCapture" => {
            let mut l = rt.login.lock().unwrap();
            if l.as_ref().is_some_and(|v| v.key == cid) {
                *l = None
            }
            return Ok(V::Null);
        }
        "browseExecutable" => {
            return Ok(json!(rfd::FileDialog::new()
                .add_filter("Codex or ChatGPT", &["exe"])
                .pick_file()))
        }
        "checkForUpdates" => {
            updates::check(a, true);
            return Ok(V::Null);
        }
        _ => (),
    }
    let path = match method {
        "exportProfiles" => match rfd::FileDialog::new()
            .set_file_name("codex-accounts.json")
            .add_filter("Encrypted Shiftfold export", &["json"])
            .save_file()
        {
            Some(p) => p,
            None => return Ok(json!({"count":0})),
        },
        "previewImport" => match rfd::FileDialog::new()
            .add_filter("Shiftfold accounts", &["json"])
            .pick_file()
        {
            Some(p) => p,
            None => return Ok(V::Null),
        },
        _ => PathBuf::new(),
    };
    let mut slot = rt
        .store
        .lock()
        .map_err(|_| anyhow!("Restart Shiftfold before continuing."))?;
    let s = slot
        .as_mut()
        .ok_or_else(|| anyhow!("Unlock Shiftfold first."))?;
    let mut return_value = None;
    let mut follow = None;
    let action = (|| -> Result<Option<V>> {
        match method {
            "openLogDirectory" => {
                platform::browse(&s.root.to_string_lossy())?;
                return Ok(Some(V::Null));
            }
            "openProfileFolder" => {
                platform::browse(&s.profile(key)?.to_string_lossy())?;
                return Ok(Some(V::Null));
            }
            "exportProfiles" => return s.export_file(&path, text(&input, "passphrase")).map(Some),
            "previewImport" => return s.preview(path).map(Some),
            "confirmImport" => {
                return_value = Some(s.confirm(text(&input, "path"), text(&input, "passphrase"))?)
            }
            "updateSettings" => {
                s.configure(&input)?;
                if input["serviceRunning"] == true {
                    follow = Some(String::new())
                }
            }
            "createProfile" => {
                let mut login = rt.login.lock().unwrap();
                let auth = login
                    .as_ref()
                    .filter(|l| l.key == cid)
                    .and_then(|l| l.result.as_ref())
                    .ok_or_else(|| anyhow!("Finish signing in before saving."))?;
                follow = Some(s.capture(auth, text(&input, "name"), false)?);
                *login = None;
            }
            "syncCurrentProfile" => follow = Some(s.sync(text(&input, "name"))?),
            "switchProfile" => {
                s.switch(key)?;
                follow = Some(key.to_owned())
            }
            "next" => {
                let id = s
                    .next(0.)?
                    .ok_or_else(|| anyhow!("No other account has remaining quota."))?;
                s.switch(&id)?;
                follow = Some(id)
            }
            "backupProfile" => s.backup(key)?,
            "deleteProfile" => s.delete(key)?,
            "renameProfile" => s.rename(key, text(&input, "name"))?,
            "checkQuota" => {
                if s.settings["autoSwitchEnabled"] == true {
                    if let Some(id) = s.active()? {
                        s.refresh(&id)?;
                    }
                }
            }
            "refreshUsage" | "refreshCurrent" | "afterSwitch" => {
                let id = if method == "refreshCurrent" {
                    s.active()?.ok_or_else(|| anyhow!("No active account"))?
                } else {
                    key.to_owned()
                };
                return_value = Some(s.refresh(&id)?);
            }
            "refreshAllQuotas" | "poll" => s.refresh_all()?,
            "autoSync" => {
                if platform::running() && s.active()?.is_some() {
                    s.sync("")?;
                }
            }
            _ => bail!("Unknown Shiftfold operation"),
        }
        Ok(None)
    })();
    if let Err(err) = action {
        // A failed renewal can change account eligibility. Push it to the tray and dashboard.
        if let Ok(state) = s.state() {
            publish(a, state, vec![]);
        }
        return Err(err);
    }
    if let Ok(Some(value)) = action {
        return Ok(value);
    }
    let state = s.state()?;
    let notices = std::mem::take(&mut s.notices);
    let ret = return_value.unwrap_or_else(|| state.clone());
    publish(a, state, notices);
    drop(slot);
    if let Some(id) = follow {
        let app = a.clone();
        thread::spawn(move || {
            if id.is_empty() {
                background(&app, "poll", V::Null)
            } else {
                background(&app, "afterSwitch", json!({"profileId":id}))
            }
        });
    }
    Ok(ret)
}
fn background(a: &AppHandle, method: &str, input: V) {
    if runtime(a).offline {
        return;
    }
    if let Err(e) = dispatch(a, method, input) {
        if matches!(method, "switchProfile" | "next" | "refreshCurrent") {
            announce(a, "Shiftfold", &e.to_string(), "", false);
        }
    }
}
#[tauri::command]
async fn shiftfold(
    window: WebviewWindow,
    method: String,
    input: V,
) -> std::result::Result<V, String> {
    if !trusted(&window)
        || matches!(
            method.as_str(),
            "next" | "autoSync" | "poll" | "checkQuota" | "refreshCurrent" | "afterSwitch"
        )
    {
        return Err("Unavailable".into());
    }
    let app = window.app_handle().clone();
    tauri::async_runtime::spawn_blocking(move || {
        dispatch(&app, &method, input).map_err(|e| e.to_string())
    })
    .await
    .map_err(|_| "Shiftfold operation interrupted".to_owned())?
}
#[tauri::command]
fn theme(window: WebviewWindow, theme: String) {
    if trusted(&window) {
        let dark = theme == "dark";
        let _ = window.set_theme(Some(if dark { Theme::Dark } else { Theme::Light }));
        caption(&window, dark);
    }
}
#[tauri::command]
fn view(window: WebviewWindow) -> V {
    if trusted(&window) {
        runtime(window.app_handle()).view.lock().unwrap().clone()
    } else {
        json!({})
    }
}
#[tauri::command]
fn mounted(window: WebviewWindow, cards: usize) {
    if !trusted(&window) {
        return;
    }
    let rt = runtime(window.app_handle());
    if let Some(key) = rt.focus.lock().unwrap().take() {
        let _ = window.eval(format!(
            "window.shiftfoldEvent?.('focus',{})",
            json!({"profileId":key})
        ));
    }
    if rt.offline {
        let _ = fs::write("mounted.txt", cards.to_string());
    }
}
#[tauri::command]
async fn park(window: WebviewWindow, keep: bool, view: V) {
    if !trusted(&window) {
        return;
    }
    let rt = runtime(window.app_handle());
    if !keep && rt.parking.swap(false, Ordering::SeqCst) && matches!(window.is_visible(), Ok(false))
    {
        *rt.view.lock().unwrap() = view;
        let _ = window.destroy();
    }
}
fn timers(app: AppHandle) {
    let mut polled = Instant::now();
    let mut checked: Option<Instant> = None;
    let mut synced = Instant::now();
    let mut first = true;
    loop {
        thread::sleep(Duration::from_secs(if first { 3 } else { 5 }));
        let (s, waiting) = {
            let rt = runtime(&app);
            let state = rt.cached.lock().unwrap();
            (state["settings"].clone(), state["quotaWarning"].is_object())
        };
        if platform::electron_running() {
            continue;
        }
        if s["serviceRunning"] == true
            && (first
                || polled.elapsed().as_secs()
                    >= 60
                        * s["pollingIntervalMinutes"]
                            .as_u64()
                            .unwrap_or(20)
                            .clamp(15, 30))
        {
            background(&app, "poll", V::Null);
            polled = Instant::now();
            checked = Some(polled);
        } else if s["autoSwitchEnabled"] == true {
            // Check only the current account until it runs out. Back off once
            // the remaining accounts have also been checked and a warning shown.
            let interval = if waiting { 300 } else { 60 };
            if checked.is_none_or(|t| t.elapsed().as_secs() >= interval) {
                background(&app, "checkQuota", V::Null);
                checked = Some(Instant::now());
            }
        } else if first && s["autoRefreshQuota"] == true {
            background(&app, "refreshCurrent", V::Null)
        }
        if s["autoSwitchEnabled"] != true {
            checked = None;
        }
        if s["autoSyncCurrentAccount"] == true
            && (first
                || synced.elapsed().as_secs()
                    >= 60 * s["syncIntervalMinutes"].as_u64().unwrap_or(5).clamp(1, 30))
        {
            background(&app, "autoSync", V::Null);
            synced = Instant::now();
        }
        first = false;
    }
}
fn run(root: PathBuf, live: PathBuf, offline: bool) -> Result<()> {
    let locked = vault::needs_passphrase(&root)?;
    let store = if locked {
        None
    } else {
        Some(Store::new(root.clone(), live.clone(), offline)?)
    };
    let initial = store
        .as_ref()
        .map(Store::state)
        .transpose()?
        .unwrap_or(V::Null);
    let start_hidden = env::args().any(|s| s == "--tray");
    // A fixture launch must never redirect to the user's running dashboard.
    let builder = tauri::Builder::default();
    let builder = if offline {
        builder
    } else {
        builder.plugin(tauri_plugin_single_instance::init(|app, _, _| open(app)))
    };
    let app = builder
        .plugin(tauri_plugin_updater::Builder::new().build())
        .manage(Runtime {
            cached: Mutex::new(initial),
            store: Mutex::new(store),
            root,
            live,
            view: Mutex::new(json!({})),
            login: Mutex::new(None),
            focus: Mutex::new(None),
            parking: AtomicBool::new(false),
            frame: AtomicBool::new(false),
            offline,
        })
        .invoke_handler(tauri::generate_handler![
            shiftfold, theme, page_title, view, mounted, park
        ])
        .on_window_event(|w, ev| {
            if let WindowEvent::CloseRequested { api, .. } = ev {
                api.prevent_close();
                let a = w.app_handle();
                runtime(a).parking.store(true, Ordering::SeqCst);
                if let Some(web) = a.get_webview_window("dashboard") {
                    let _ = web.hide();
                    let _ = web.eval("window.shiftfoldPark?.()");
                }
            }
        })
        .setup(move |a| {
            let tray = TrayIconBuilder::with_id("shiftfold")
                .icon(a.default_window_icon().unwrap().clone())
                .tooltip("Shiftfold")
                .show_menu_on_left_click(false)
                .on_tray_icon_event(|t, event| {
                    if matches!(
                        event,
                        TrayIconEvent::Click {
                            button: MouseButton::Left,
                            button_state: MouseButtonState::Up,
                            ..
                        }
                    ) {
                        open(t.app_handle())
                    }
                })
                .on_menu_event(|a, event| match event.id().as_ref() {
                    "show" => open(a),
                    "quit" => {
                        let app = a.clone();
                        thread::spawn(move || {
                            let rt = runtime(&app);
                            let _guard = rt.store.lock();
                            app.exit(0)
                        });
                    }
                    "next" | "refresh" => {
                        let op = if event.id().as_ref() == "next" {
                            "next"
                        } else {
                            "refreshCurrent"
                        };
                        let app = a.clone();
                        thread::spawn(move || background(&app, op, V::Null));
                    }
                    _ => (),
                })
                .build(a)?;
            a.manage(tray);
            let app = a.handle().clone();
            let rt = runtime(&app);
            if !locked {
                if !offline {
                    let mut slot = rt.store.lock().unwrap();
                    let s = slot.as_mut().unwrap();
                    s.bootstrap()?;
                    *rt.cached.lock().unwrap() = s.state()?;
                }
                let state = rt.cached.lock().unwrap().clone();
                tray_menu(&app, &state)?;
            } else {
                tray_menu(&app, &json!({"profiles":[]}))?;
            }
            if !start_hidden || locked {
                open(&app)
            }
            if !offline {
                updates::schedule(app.clone());
                if !locked {
                    thread::spawn(move || timers(app));
                }
            } else {
                thread::spawn(move || {
                    for _ in 0..900 {
                        thread::sleep(Duration::from_millis(100));
                        if Path::new("quit.flag").exists() {
                            break;
                        }
                        if fs::remove_file("park.flag").is_ok() {
                            if let Some(w) = app.get_webview_window("dashboard") {
                                let _ = w.close();
                            }
                        }
                        if fs::remove_file("restore.flag").is_ok() {
                            open(&app)
                        }
                    }
                    app.exit(0);
                });
            }
            Ok(())
        })
        .build(tauri::generate_context!())?;
    app.run(|_, ev| {
        if let RunEvent::ExitRequested {
            api, code: None, ..
        } = ev
        {
            api.prevent_exit()
        }
    });
    Ok(())
}
fn start() -> Result<()> {
    let offline = env::args().any(|v| v == "--fixture");
    let root = if offline {
        env::current_dir()?.join("fixture/Shiftfold")
    } else {
        PathBuf::from(env::var("LOCALAPPDATA")?).join("Shiftfold")
    };
    let live = if offline {
        env::current_dir()?.join("fixture/fake-live")
    } else {
        PathBuf::from(env::var("USERPROFILE")?).join(".codex")
    };
    if env::args().any(|v| v == "--verify") {
        ensure!(root.join("transfer.json").is_file(), "No transfer record");
        let s = Store::new(root, live, offline)?;
        s.active()?;
        let state = s.state()?;
        for item in state["profiles"].as_array().unwrap() {
            let dir = s.profile(text(item, "id"))?;
            vault::load(&dir.join("auth.bin"))?;
            ensure!(dir.join("managed.bin").is_file(), "Missing settings");
            managed::read_files(&dir.join("managed.bin"))?;
        }
        ensure!(
            state["profiles"].as_array().unwrap().len()
                == vault::read_json(&s.root.join("transfer.json"))?["profiles"]
                    .as_u64()
                    .unwrap_or(0) as usize,
            "Incomplete transfer"
        );
        return Ok(());
    }
    if !offline && platform::electron_running() {
        bail!("Quit the Electron backup before opening Shiftfold.")
    }
    run(root, live, offline)
}
fn main() {
    if let Err(e) = start() {
        if !env::args().any(|v| v == "--verify" || v == "--fixture") {
            alert(&e.to_string())
        }
        std::process::exit(1)
    }
}
