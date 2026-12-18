"""Prepare the signed Windows installer and Tauri update feed after tauri bundle."""
import base64
import hashlib
import json
import os
from pathlib import Path
from datetime import datetime, timezone

from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey


def prepare():
    config = json.loads(Path("tauri.conf.json").read_text(encoding="utf-8"))
    version = config["version"]
    target = Path(os.environ.get("CARGO_TARGET_DIR", "target"))
    folder = target / "release/bundle/nsis"
    installer = folder / f"Shiftfold_{version}_x64-setup.exe"
    data = installer.read_bytes()
    signature = installer.with_suffix(".exe.sig").read_text().strip()
    # Verify Tauri's prehashed Minisign signature before publishing.
    pubkey = base64.b64decode(config["plugins"]["updater"]["pubkey"])
    key = base64.b64decode(pubkey.splitlines()[1])
    lines = base64.b64decode(signature).splitlines()
    packet = base64.b64decode(lines[1])
    if packet[:2] != b"ED" or key[2:10] != packet[2:10]:
        raise ValueError("Unexpected signing key or signature format")
    verifier = Ed25519PublicKey.from_public_bytes(key[10:])
    verifier.verify(packet[10:], hashlib.blake2b(data).digest())
    verifier.verify(base64.b64decode(lines[3]), packet[10:] + lines[2].removeprefix(b"trusted comment: "))

    name = "Shiftfold-Setup.exe"
    manifest = {
        "version": version,
        "pub_date": datetime.now(timezone.utc).isoformat(),
        "platforms": {"windows-x86_64": {
            "url": f"https://github.com/voxelepic/Shiftfold/releases/download/v{version}/{name}",
            "signature": signature,
        }},
    }
    (folder / name).write_bytes(data)
    (folder / (name + ".sha256")).write_text(f"{hashlib.sha256(data).hexdigest()}  {name}\n")
    (folder / "latest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"Verified Shiftfold {version} installer in {folder}")


if __name__ == "__main__":
    prepare()
