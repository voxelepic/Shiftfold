"""Fetch exact, unmodified web fonts directly from Fontshare for local builds."""
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile

assets = Path(__file__).resolve().parent / "frontend/assets"
fonts = [
    ("supreme", "Supreme", "cc6fdb521873b0349da24fb8e00fdf3d15701c3c953b5f862643fe2fa1c498bb"),
    ("satoshi", "Satoshi", "e739aff9b4d02c264341d6d4872edcda28e79373aeda936f659566a1cd3eb47f"),
]
for slug, family, expected in fonts:
    with urlopen("https://api.fontshare.com/v2/fonts/download/" + slug, timeout=30) as response:
        with ZipFile(BytesIO(response.read())) as archive:
            file = family + "-Variable.woff2"
            font = archive.read(f"{family}_Complete/Fonts/WEB/fonts/{file}")
            license_text = archive.read(f"{family}_Complete/License/FFL.txt")
    if sha256(font).hexdigest() != expected or sha256(license_text).hexdigest() != "145e7fe2429a3336ba215c070ef722000e01348a3e1baaa127e871bb5012f554":
        raise RuntimeError(f"Review the updated font and license from Fontshare for {family}")
    (assets / file).write_bytes(font)
    (assets / "Fontshare-FFL.txt").write_bytes(license_text)
    print("Verified", file)
