"""
Escurece o fundo da ilustração para acompanhar a paleta do site, sem mexer
no personagem, nas bolhas e nos logos.

Uso (na raiz do projeto):
  "C:\\Program Files\\Blender Foundation\\Blender 5.3\\blender.exe" -b --factory-startup -P art/escurecer_fundo.py -- \
      art/cena-original.webp public/scene/cena.webp

Como funciona:
  * Pixels de pele (laranja), brancos e quase pretos ficam como estão.
  * O resto (parede roxa, prateleiras, plantas, cadeira) perde brilho e um
    pouco de saturação, puxando para o violeta escuro do site.
  * Bolhas, "!" e logos </> ficam protegidos por máscaras suaves, com as
    mesmas posições de src/scene/sceneMap.ts.
"""

import math
import sys

import bpy
import numpy as np

args = sys.argv[sys.argv.index("--") + 1 :]
SRC, OUT = args[0], args[1]

DARKEN = 0.42  # quanto de brilho o fundo perde (0–1)
DESATURATE = 0.18  # quanto de saturação o fundo perde
TINT = np.array([0x14, 0x10, 0x26]) / 255  # violeta escuro do site, misturado de leve
TINT_AMOUNT = 0.12

# Áreas protegidas: x, y, largura, altura, rotação (graus), em pixels da imagem.
BUBBLES = [
    (334, 34, 356, 160, -5),
    (222, 236, 354, 148, -2),
    (208, 410, 324, 140, -3),
    (1194, 40, 350, 152, 7),
    (1304, 282, 334, 146, -5),
]
SPOTS = [  # elipses: "!" e logos </>
    (732, 28, 96, 108),
    (1262, 486, 110, 100),
    (1262, 196, 100, 84),
    (244, 594, 80, 60),
    (905, 822, 128, 96),
    (1494, 848, 96, 74),
]
FEATHER = 16  # suavização da borda das máscaras, em px


def load(path):
    img = bpy.data.images.load(path)
    w, h = img.size
    px = np.array(img.pixels[:], dtype=np.float32).reshape(h, w, 4)[::-1].copy()
    return px, w, h


def rgb_to_hsv(rgb):
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mx = rgb.max(-1)
    mn = rgb.min(-1)
    delta = mx - mn
    hue = np.zeros_like(mx)
    mask = delta > 1e-6
    rc = np.where(mask, (mx - r) / np.where(mask, delta, 1), 0)
    gc = np.where(mask, (mx - g) / np.where(mask, delta, 1), 0)
    bc = np.where(mask, (mx - b) / np.where(mask, delta, 1), 0)
    hue = np.where(r == mx, bc - gc, np.where(g == mx, 2.0 + rc - bc, 4.0 + gc - rc))
    hue = np.where(mask, (hue / 6.0) % 1.0, 0) * 360
    sat = np.where(mx > 1e-6, delta / np.where(mx > 1e-6, mx, 1), 0)
    return hue, sat, mx


def smoothstep(edge0, edge1, x):
    t = np.clip((x - edge0) / (edge1 - edge0), 0, 1)
    return t * t * (3 - 2 * t)


def pill_mask(xx, yy, x, y, w, h, rot, margin):
    """1 dentro da pílula (retângulo de pontas redondas), girada, com borda suave."""
    cx, cy = x + w / 2, y + h / 2
    a = math.radians(-rot)
    lx = (xx - cx) * math.cos(a) - (yy - cy) * math.sin(a)
    ly = (xx - cx) * math.sin(a) + (yy - cy) * math.cos(a)
    r = h / 2 + margin
    half = max(w / 2 - h / 2, 0)
    dx = np.maximum(np.abs(lx) - half, 0)
    dist = np.sqrt(dx**2 + ly**2) - r
    return 1 - smoothstep(-FEATHER / 2, FEATHER / 2, dist)


def ellipse_mask(xx, yy, x, y, w, h, margin):
    cx, cy = x + w / 2, y + h / 2
    rx, ry = w / 2 + margin, h / 2 + margin
    d = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
    return 1 - smoothstep(1 - FEATHER / (2 * min(rx, ry)), 1 + FEATHER / (2 * min(rx, ry)), d)


px, w, h = load(SRC)
rgb = px[..., :3]
hue, sat, val = rgb_to_hsv(rgb)

# Proteções por cor.
skin = smoothstep(0.25, 0.45, sat) * (1 - smoothstep(42, 52, hue)) * (1 - smoothstep(355, 360, hue)) * smoothstep(0.45, 0.6, val)
whites = smoothstep(0.75, 0.88, val) * (1 - smoothstep(0.2, 0.35, sat))
darks = 1 - smoothstep(0.1, 0.2, val)
keep = np.maximum.reduce([skin, whites, darks])

# Proteções por área (bolhas com o brilho em volta, "!" e logos).
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
for x, y, bw, bh, rot in BUBBLES:
    keep = np.maximum(keep, pill_mask(xx, yy, x, y, bw, bh, rot, margin=14))
for x, y, bw, bh in SPOTS:
    keep = np.maximum(keep, ellipse_mask(xx, yy, x, y, bw, bh, margin=6))

amount = (1 - keep)[..., None]

# Escurece, tira saturação e puxa de leve para o violeta do site.
gray = rgb.mean(-1, keepdims=True)
dark = rgb + (gray - rgb) * DESATURATE
dark = dark * (1 - DARKEN)
dark = dark + (TINT - dark) * TINT_AMOUNT
out_rgb = rgb + (dark - rgb) * amount

px[..., :3] = np.clip(out_rgb, 0, 1)

out = bpy.data.images.new("cena", w, h, alpha=False)
out.pixels = px[::-1].ravel()
out.filepath_raw = OUT
out.file_format = "WEBP"
out.save(quality=88)
print("[cena] salva:", OUT)
