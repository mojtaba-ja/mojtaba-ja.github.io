"""Remake the two link-preview pictures (needs Chrome and Pillow):
assets/img/og-home.jpg from tools/share-card.html and assets/img/og-projects.jpg from tools/share-projects.html.
Give a name to make only one of them: python tools/share-card.py projects"""
import subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

here = Path(__file__).resolve().parent
chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
cards = {"home": "share-card.html", "projects": "share-projects.html"}
for name in sys.argv[1:] or cards:
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        png = Path(tmp) / "card.png"
        subprocess.run([chrome, "--headless=new", f"--user-data-dir={tmp}/profile", "--no-first-run",
                        "--hide-scrollbars", "--window-size=1200,630", "--force-device-scale-factor=1",
                        f"--screenshot={png}", (here / cards[name]).as_uri()],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        im = Image.open(png).convert("RGB")
        assert im.size == (1200, 630), im.size
        out = here.parent / "assets" / "img" / f"og-{name}.jpg"
        im.save(out, "JPEG", quality=90, subsampling=0, optimize=True)
        print(out, im.size, out.stat().st_size // 1024, "KB")
