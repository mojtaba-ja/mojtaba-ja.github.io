"""Remake assets/img/og-home.jpg from tools/share-card.html (needs Chrome and Pillow)."""
import subprocess, tempfile
from pathlib import Path
from PIL import Image

here = Path(__file__).resolve().parent
chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    png = Path(tmp) / "card.png"
    subprocess.run([chrome, "--headless=new", f"--user-data-dir={tmp}/profile", "--no-first-run",
                    "--hide-scrollbars", "--window-size=1200,630", "--force-device-scale-factor=1",
                    f"--screenshot={png}", (here / "share-card.html").as_uri()],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    im = Image.open(png).convert("RGB")
    assert im.size == (1200, 630), im.size
    out = here.parent / "assets" / "img" / "og-home.jpg"
    im.save(out, "JPEG", quality=90, subsampling=0, optimize=True)
    print(out, im.size, out.stat().st_size // 1024, "KB")
