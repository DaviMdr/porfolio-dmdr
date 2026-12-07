"""
Gera, a partir da cena publicada, as versões derivadas:
  * public/scene/cena-960.webp  — cena menor para telas estreitas (srcset)
  * public/og.jpg               — imagem de prévia para links (1200 × 630)

Uso (na raiz do projeto, depois de art/escurecer_fundo.py):
  "C:\\Program Files\\Blender Foundation\\Blender 5.3\\blender.exe" -b --factory-startup -P art/gerar_variacoes.py -- public/scene/cena.webp public
"""

import os
import sys

import bpy

args = sys.argv[sys.argv.index("--") + 1 :]
SRC, PUBLIC = os.path.abspath(args[0]), os.path.abspath(args[1])


def load():
    return bpy.data.images.load(SRC, check_existing=False)


# 1) Cena menor, mesma proporção.
small = load()
w, h = small.size
small.scale(960, round(960 * h / w))
small.filepath_raw = os.path.join(PUBLIC, "scene", "cena-960.webp")
small.file_format = "WEBP"
small.save(quality=85)
print("[variações] cena-960.webp", small.size[:])

# 2) Prévia 1200 × 630: corta faixas de cima e de baixo para a proporção 1,905 e reduz.
import numpy as np  # noqa: E402

og = load()
w, h = og.size
px = np.array(og.pixels[:], dtype=np.float32).reshape(h, w, 4)  # origem embaixo (Blender)
crop_h = round(w * 630 / 1200)
top_cut = 12  # quase nada do topo, para não cortar as bolhas de cima
y_top = h - top_cut  # em coordenadas do Blender (de baixo para cima)
y0 = y_top - crop_h
cropped = px[y0:y_top].copy()
out = bpy.data.images.new("og", w, crop_h, alpha=False)
out.pixels = cropped.ravel()
out.scale(1200, 630)
out.filepath_raw = os.path.join(PUBLIC, "og.jpg")
out.file_format = "JPEG"
out.save(quality=86)
print("[variações] og.jpg", out.size[:])
