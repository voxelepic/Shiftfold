![Shiftfold](assets/shoreline.png)

# Shiftfold 1.0.0

Switch between Codex accounts on Windows x64 and check how much quota each one has left. Use the dashboard or tray menu to switch manually, or enable **Auto-switch** to switch when the active account runs out.

[**Download Windows x64 setup**](https://github.com/voxelepic/Shiftfold/releases/download/v1.0.0/Shiftfold-Setup.exe) · [Setup checksum](https://github.com/voxelepic/Shiftfold/releases/download/v1.0.0/Shiftfold-Setup.exe.sha256)

[Portable ZIP](https://github.com/voxelepic/Shiftfold/releases/download/v1.0.0/Shiftfold-v1.0.0-win-x64.zip) · [SHA-256 checksum](https://github.com/voxelepic/Shiftfold/releases/download/v1.0.0/Shiftfold-v1.0.0-win-x64.zip.sha256)

![Dashboard with four sample accounts](assets/dashboard.png)

## Install or upgrade

Run **Shiftfold-Setup.exe** and choose the installation folder. Setup installs for your Windows user and registers an uninstaller in Windows Settings. The app uses Microsoft Edge WebView2. Windows may warn about an unknown publisher because the installer has no Authenticode certificate.

Shiftfold checks for updates shortly after launch and once a day while running. You can also select **Check for Updates**. You decide when to install and restart. Shiftfold verifies the installer signature before running it. If you use the portable download, accepting an update runs the Windows installer.

Quit any running copy from the tray before installing. Changing the installation folder does not move your account data.

**Upgrading from an earlier version?** Version 1.0.0 uses a new data folder. Before switching versions, export your accounts from the old app with a passphrase, turn off its Windows startup option and choose **Quit Application** from the tray. Keep the old installation and data until you verify the import. The export excludes icon preferences. Never run both versions together.

### Portable installation

1. Download the ZIP and checksum. Run the following command in your download folder and compare the result with the checksum before opening the ZIP.

   ```powershell
   Get-FileHash .\Shiftfold-v1.0.0-win-x64.zip -Algorithm SHA256
   ```

2. Extract the ZIP to a permanent folder and run `Shiftfold\Shiftfold.exe`.
3. Select **Add account** to sign in through your browser or **Import** to restore a local encrypted export. Review the account and workspace before saving.
4. Check your preferences in **Settings**. Enable Windows startup again if desired.

## Using Shiftfold

- **Switch** can restart Codex. Save your work first. If a sign-in expires, use **Sign in** on that card and choose the same account and workspace.
- **Auto-switch** checks the current account about once a minute. If no eligible account remains, you can wait for a reset or manually choose an available free account.
- **Quota** bars turn red at 15% remaining. This warning alone does not trigger a switch.
- **Profile icons** can be changed by clicking a portrait. Hover over a portrait or tab to its checkbox to select multiple accounts.
- **Closing the window** leaves the tray service running. Use the tray to reopen the dashboard or choose **Quit Application** to stop it.

## Local data

Shiftfold stores profiles under `%LOCALAPPDATA%\Shiftfold`. Sign-ins, settings and managed snapshots use Windows data protection or a vault passphrase. Local manifests may contain profile names, email addresses and quota information. Codex maintains its own live session under `%USERPROFILE%\.codex`.

Keep both folders, backups and exports private. Store your export passphrase separately. Removing a profile keeps a local recovery copy under `removed` and does not revoke the sign-in.

## Build and test

On Windows x64, install Python 3, Rust with the MSVC toolchain and Visual Studio C++ build tools. The font script downloads two unmodified web fonts and checks their hashes. The app embeds the frontend at build time.

```powershell
python fonts.py
cargo build --locked --release --bin Shiftfold
cargo test --locked --release --bin Shiftfold
```

The executable is written to `target\release\Shiftfold.exe`. Browser tests use Chrome, Node.js and synthetic profiles.

```powershell
npm install --no-save --no-package-lock playwright-core@1.66.0
node tests/settings-layout.mjs
node tests/auto-switch.mjs
node visual.mjs dashboard dark 4 en
node visual.mjs light light 9 en
```

## Publish a Windows update

Increase the version in Cargo.toml and tauri.conf.json, refresh Cargo.lock and build the release as above. With the original Tauri signing key available via the Tauri signing environment variables, run the following from the repository root. Keep the private key outside the repository.

```powershell
python -m pip install cryptography
npx --yes @tauri-apps/cli@2.13.1 bundle --bundles nsis
python installer.py
```

Upload Shiftfold-Setup.exe and its .sha256 file from target/release/bundle/nsis to the matching GitHub release tag (v followed by the version). Upload latest.json last and mark the release as latest. The manifest contains the verified updater signature.
