use anyhow::{bail, ensure, Result};
use std::{
    env,
    os::windows::process::CommandExt,
    path::{Path, PathBuf},
    process::Command,
    sync::OnceLock,
    thread,
    time::Duration,
};
use windows_sys::Win32::{
    Foundation::*,
    System::{Diagnostics::ToolHelp::*, Threading::*},
    UI::WindowsAndMessaging::*,
};
pub fn autostart(yes: bool) -> Result<()> {
    use winreg::{enums::*, RegKey};
    let (key, _) = RegKey::predef(HKEY_CURRENT_USER)
        .create_subkey("Software\\Microsoft\\Windows\\CurrentVersion\\Run")?;
    if yes {
        key.set_value(
            "Shiftfold",
            &format!("\"{}\" --tray", env::current_exe()?.display()),
        )?
    } else if key.get_raw_value("Shiftfold").is_ok() {
        key.delete_value("Shiftfold")?
    }
    Ok(())
}
fn sys(exe: &str) -> Command {
    let mut c = Command::new(
        PathBuf::from(env::var_os("SystemRoot").unwrap())
            .join("System32")
            .join(exe),
    );
    c.creation_flags(CREATE_NO_WINDOW);
    c
}
pub fn browse(target: &str) -> Result<()> {
    ensure!(
        target.starts_with("https://auth.openai.com/oauth/authorize?")
            || target == "https://github.com/voxelepic/Shiftfold/releases"
            || Path::new(target).is_dir(),
        "Unsupported location"
    );
    Command::new(PathBuf::from(env::var_os("SystemRoot").unwrap()).join("explorer.exe"))
        .arg(target)
        .spawn()?;
    Ok(())
}
pub fn allowed(p: &Path) -> bool {
    p.is_absolute()
        && p.file_name().is_some_and(|v| {
            matches!(
                v.to_string_lossy().to_ascii_lowercase().as_str(),
                "codex.exe" | "chatgpt.exe"
            )
        })
}
fn processes() -> Vec<(u32, PathBuf)> {
    let mut result = Vec::new();
    unsafe {
        let snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
        if snap == INVALID_HANDLE_VALUE {
            return result;
        }
        let mut e: PROCESSENTRY32W = std::mem::zeroed();
        e.dwSize = std::mem::size_of::<PROCESSENTRY32W>() as _;
        let mut more = Process32FirstW(snap, &mut e);
        while more != 0 {
            let name = String::from_utf16_lossy(
                &e.szExeFile[..e.szExeFile.iter().position(|c| *c == 0).unwrap_or(260)],
            )
            .to_ascii_lowercase();
            if matches!(name.as_str(), "codex.exe" | "chatgpt.exe")
                || crate::compat::legacy_process(&name)
            {
                let h = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, 0, e.th32ProcessID);
                if !h.is_null() {
                    let mut buf = [0u16; 2048];
                    let mut len = buf.len() as u32;
                    if QueryFullProcessImageNameW(h, 0, buf.as_mut_ptr(), &mut len) != 0 {
                        result.push((
                            e.th32ProcessID,
                            PathBuf::from(String::from_utf16_lossy(&buf[..len as usize])),
                        ));
                    }
                    CloseHandle(h);
                }
            }
            more = Process32NextW(snap, &mut e);
        }
        CloseHandle(snap);
    }
    result
}
pub fn electron_running() -> bool {
    processes()
        .iter()
        .any(|(_, p)| p.file_name().and_then(|n| n.to_str()).is_some_and(crate::compat::legacy_process))
}
fn desktop(p: &Path) -> bool {
    let name = p.to_string_lossy().to_lowercase();
    allowed(p)
        && !name.contains("\\resources\\")
        && !name.contains("\\node_modules\\")
        && !name.contains("\\.cargo\\")
        && !name.contains("\\bin\\")
}
pub fn target(custom: &str) -> Option<PathBuf> {
    if allowed(Path::new(custom)) && Path::new(custom).is_file() {
        return Some(custom.into());
    }
    if let Some((_, exe)) = processes().into_iter().find(|(_, p)| desktop(p)) {
        return Some(exe);
    }
    static FOUND: OnceLock<Option<PathBuf>> = OnceLock::new();
    FOUND.get_or_init(||{
 let base=PathBuf::from(env::var_os("LOCALAPPDATA")?);
 for relative in ["Programs/ChatGPT/ChatGPT.exe","ChatGPT/ChatGPT.exe","Programs/OpenAI ChatGPT/ChatGPT.exe","Programs/Codex/Codex.exe","Codex/Codex.exe","Programs/OpenAI Codex/Codex.exe","Microsoft/WindowsApps/ChatGPT.exe","Microsoft/WindowsApps/Codex.exe"]{
 let p=base.join(relative);if p.is_file(){return Some(p)}
 }
 let out=sys("WindowsPowerShell/v1.0/powershell.exe").args(["-NoProfile","-NonInteractive","-Command","'OpenAI.Codex','OpenAI.ChatGPT' | ForEach-Object { Get-AppxPackage -Name $_ } | Select-Object -ExpandProperty InstallLocation"]).output().ok()?;
 for folder in String::from_utf8_lossy(&out.stdout).lines(){
 for rel in ["app/ChatGPT.exe","app/Codex.exe","ChatGPT.exe","Codex.exe"]{
 let p=Path::new(folder.trim()).join(rel);if p.is_file(){return Some(p)}
 }}
 None
 }).clone()
}
fn matches(exe: &Path) -> Vec<u32> {
    let folder = exe.parent().unwrap();
    processes()
        .into_iter()
        .filter(|(_, p)| {
            p == exe
                || p.parent()
                    .is_some_and(|s| s == folder || s == folder.join("resources"))
                    && allowed(p)
        })
        .map(|(n, _)| n)
        .collect()
}
pub fn running() -> bool {
    processes().iter().any(|(_, p)| desktop(p))
}
pub fn close(exe: &Path) -> Result<()> {
    let ids = matches(exe);
    if ids.is_empty() {
        return Ok(());
    }
    unsafe extern "system" fn close_window(w: HWND, context: LPARAM) -> i32 {
        let mut pid = 0;
        GetWindowThreadProcessId(w, &mut pid);
        if (*(context as *const Vec<u32>)).contains(&pid) {
            PostMessageW(w, WM_CLOSE, 0, 0);
        }
        1
    }
    unsafe {
        EnumWindows(Some(close_window), &ids as *const _ as isize);
    }
    for _ in 0..20 {
        thread::sleep(Duration::from_millis(150));
        if matches(exe).is_empty() {
            return Ok(());
        }
    }
    // Close only the selected desktop installation, never unrelated Codex CLI sessions.
    for pid in matches(exe) {
        if !ids.contains(&pid) {
            continue;
        }
        let _ = sys("taskkill.exe")
            .args(["/PID", &pid.to_string(), "/F"])
            .output();
    }
    for _ in 0..25 {
        thread::sleep(Duration::from_millis(200));
        if matches(exe).is_empty() {
            return Ok(());
        }
    }
    bail!("Codex is still running. Quit it before switching.")
}
pub fn launch(exe: &Path) -> Result<()> {
    ensure!(allowed(exe), "Invalid desktop application");
    let package = exe
        .ancestors()
        .filter_map(|p| p.file_name()?.to_str())
        .find(|n| n.starts_with("OpenAI.Codex_") || n.starts_with("OpenAI.ChatGPT_"));
    if let Some(p) = package {
        let family = format!(
            "{}_{}",
            p.split('_').next().unwrap(),
            p.rsplit('_').next().unwrap()
        );
        Command::new(PathBuf::from(env::var_os("SystemRoot").unwrap()).join("explorer.exe"))
            .arg(format!("shell:AppsFolder\\{family}!App"))
            .spawn()?;
    } else {
        Command::new(exe)
            .current_dir(exe.parent().unwrap())
            .spawn()?;
    }
    Ok(())
}
