#!/usr/bin/env python3
"""Print e GIF do gravador de rolo do ARA 989 (PIL, offline)."""
import math, os
from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(RAIZ, "assets")
os.makedirs(ASSETS, exist_ok=True)

def fonte(tam, negrito=False):
    for nome in ["DejaVuSerif-Bold.ttf" if negrito else "DejaVuSerif.ttf",
                 "DejaVuSans-Bold.ttf" if negrito else "DejaVuSans.ttf"]:
        try:
            return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/" + nome, tam)
        except OSError:
            pass
    return ImageFont.load_default()

def rolo(d, cx, cy, r, angulo):
    d.ellipse([cx-r, cy-r, cx+r, cy+r], fill=(46, 33, 19), outline=(201, 180, 138), width=6)
    for i in range(6):
        a = math.radians(angulo + i * 60)
        x, y = cx + (r-26) * math.cos(a), cy + (r-26) * math.sin(a)
        d.ellipse([x-17, y-17, x+17, y+17], fill=(243, 234, 216))
    d.ellipse([cx-20, cy-20, cx+20, cy+20], fill=(201, 162, 39), outline=(46, 33, 19), width=3)

def cena(angulo):
    img = Image.new("RGB", (960, 620), (138, 106, 72))
    d = ImageDraw.Draw(img)
    for y in range(0, 620, 48):
        d.line([0, y, 960, y], fill=(125, 95, 62), width=2)
    d.text((480, 52), "LÍNGUAS EM EXTINÇÃO", font=fonte(34, True), fill=(247, 236, 210), anchor="mm")
    d.text((480, 86), "ARA 989 · língua fictícia · simulação rotulada", font=fonte(17), fill=(247, 236, 210), anchor="mm")
    d.rounded_rectangle([110, 120, 850, 430], 22, fill=(74, 56, 38), outline=(46, 33, 19), width=5)
    rolo(d, 280, 262, 105, angulo)
    rolo(d, 680, 262, 105, -angulo)
    d.line([280, 157, 680, 157], fill=(29, 20, 11), width=5)
    d.rectangle([410, 238, 550, 286], fill=(29, 20, 11), outline=(201, 180, 138), width=3)
    d.text((480, 262), "FITA 01", font=fonte(18, True), fill=(247, 236, 210), anchor="mm")
    for i, (palavra, glosa) in enumerate([("nharé", "rio"), ("katu", "bom, bonito"), ("mitã", "criança")]):
        x = 150 + i * 240
        d.rectangle([x, 462, x+200, 566], fill=(247, 236, 210), outline=(179, 155, 109), width=2)
        for yy in range(492, 566, 24):
            d.line([x+8, yy, x+192, yy], fill=(228, 211, 172))
        d.text((x+16, 478), palavra, font=fonte(26, True), fill=(51, 36, 26))
        d.text((x+16, 518), glosa, font=fonte(17), fill=(122, 100, 64))
    d.text((480, 596), "fichas de palavras · som é tom procedural de brinquedo",
           font=fonte(16), fill=(247, 236, 210), anchor="mm")
    return img

cena(20).save(os.path.join(ASSETS, "print.png"))
quadros = [cena(i * 18) for i in range(12)]
quadros[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                append_images=quadros[1:], duration=130, loop=0)
print("assets: print.png e demo.gif escritos")
