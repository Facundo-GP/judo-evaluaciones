"""Genera los íconos y la pantalla de inicio de Android a partir del logo del club.

Uso: python3 android-icons.py <logo> <carpeta res de Android>
"""
import pathlib
import sys

from PIL import Image

PAPER = (246, 245, 241, 255)  # --paper de la app
logo = Image.open(sys.argv[1]).convert("RGBA")
res = pathlib.Path(sys.argv[2])

DENSITIES = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}


def place(size, scale, background=PAPER):
    canvas = Image.new("RGBA", (size, size), background)
    target = int(size * scale)
    l = logo.copy()
    l.thumbnail((target, target), Image.LANCZOS)
    canvas.alpha_composite(l, ((size - l.width) // 2, (size - l.height) // 2))
    return canvas


for name, f in DENSITIES.items():
    d = res / f"mipmap-{name}"
    d.mkdir(parents=True, exist_ok=True)
    legacy = int(48 * f)
    place(legacy, 0.86).save(d / "ic_launcher.png")
    # Ícono redondo: el logo dentro de un círculo
    sq = place(legacy, 0.74)
    mask = Image.new("L", sq.size, 0)
    from PIL import ImageDraw
    ImageDraw.Draw(mask).ellipse((0, 0, legacy - 1, legacy - 1), fill=255)
    rnd = Image.new("RGBA", sq.size, (0, 0, 0, 0))
    rnd.paste(sq, (0, 0), mask)
    rnd.save(d / "ic_launcher_round.png")
    # Ícono adaptable (Android 8+): 108dp, el contenido visible es el círculo central de 66dp
    place(int(108 * f), 0.58, (0, 0, 0, 0)).save(d / "ic_launcher_foreground.png")

# Color de fondo del ícono adaptable
values = res / "values"
values.mkdir(exist_ok=True)
(values / "ic_launcher_background.xml").write_text(
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
    '    <color name="ic_launcher_background">#F6F5F1</color>\n</resources>\n'
)

# Pantallas de inicio (splash) que trae la plantilla de Capacitor: se reemplazan por el logo
for png in res.glob("drawable*/splash.png"):
    w, h = Image.open(png).size
    canvas = Image.new("RGBA", (w, h), PAPER)
    side = int(min(w, h) * 0.45)
    l = logo.copy()
    l.thumbnail((side, side), Image.LANCZOS)
    canvas.alpha_composite(l, ((w - l.width) // 2, (h - l.height) // 2))
    canvas.convert("RGB").save(png)
print("Íconos de Android generados")
