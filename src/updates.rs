use crate::runtime;
use anyhow::{ensure, Result};
use rfd::{MessageButtons, MessageDialog, MessageDialogResult};
use std::{sync::Mutex, thread, time::Duration};
use tauri::AppHandle;
use tauri_plugin_updater::UpdaterExt;

static CHECK: Mutex<()> = Mutex::new(());

fn message(text: &str) -> MessageDialog {
    MessageDialog::new()
        .set_title("Shiftfold updates")
        .set_description(text)
}

pub fn schedule(app: AppHandle) {
    thread::spawn(move || {
        thread::sleep(Duration::from_secs(15));
        loop {
            check(&app, false);
            thread::sleep(Duration::from_secs(24 * 60 * 60));
        }
    });
}

pub fn check(app: &AppHandle, manual: bool) {
    if runtime(app).offline {
        return;
    }
    let Ok(_guard) = CHECK.try_lock() else {
        if manual {
            message("Shiftfold is already checking for updates.").show();
        }
        return;
    };
    if let Err(error) = tauri::async_runtime::block_on(run(app, manual)) {
        if manual {
            message(&format!("Could not check for updates. {error}")).show();
        }
    }
}

async fn run(app: &AppHandle, manual: bool) -> Result<()> {
    let updater = app
        .updater_builder()
        .timeout(Duration::from_secs(90))
        .build()?;
    let Some(update) = updater.check().await? else {
        if manual {
            message("Shiftfold is up to date.").show();
        }
        return Ok(());
    };
    let version = update.version.trim_start_matches('v');
    ensure!(update.download_url.as_str() == format!("https://github.com/voxelepic/Shiftfold/releases/download/v{version}/Shiftfold-Setup.exe"),
        "Unexpected installer location.");
    let answer = message(&format!("Shiftfold {version} is available. Download and install it now? Shiftfold will restart. Finish any sign-in and save your edits first."))
        .set_buttons(MessageButtons::YesNo).show();
    if answer != MessageDialogResult::Yes {
        return Ok(());
    }
    let result = async {
        let bytes = update.download(|_, _| {}, || {}).await?;
        // Keep the app from exiting in the middle of a vault write or sign-in.
        let rt = runtime(app);
        let _store = rt
            .store
            .try_lock()
            .map_err(|_| anyhow::anyhow!("Account operation in progress. Try again later."))?;
        let login = rt
            .login
            .try_lock()
            .map_err(|_| anyhow::anyhow!("Sign-in in progress."))?;
        ensure!(login.is_none(), "Finish signing in before updating.");
        update.install(bytes)?;
        Ok::<_, anyhow::Error>(())
    }
    .await;
    if let Err(error) = result {
        message(&format!("Shiftfold could not install the update. {error}")).show();
    }
    Ok(())
}
