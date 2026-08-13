"""Prepara os screenshots do produto para o site: mascara CNPJ e gera WebP otimizado."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "screenshots"
OUT.mkdir(parents=True, exist_ok=True)

MASK_TEXT = "00.000.000/0001-00"

# Regioes com CNPJ visivel, em coordenadas da imagem original.
MASKS = {
    "Dashboard.png": [(52, 168, 240, 192)],
    "Emissao de NFe.png": [(300, 145, 552, 170)],
}

FILES = {
    "Dashboard.png": "dashboard",
    "IA.png": "assistente-fiscal",
    "Controle de Estoque.png": "estoque",
    "Fluxo de Caixa.png": "fluxo-de-caixa",
    "Emissao de NFe.png": "emissao-nfe",
    "Captura de Tela 2026-08-12 às 16.46.25.png": "gerador-anuncios",
}


def load_font(size: int):
    for path in (
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


for source, slug in FILES.items():
    image = Image.open(ROOT / source).convert("RGB")
    draw = ImageDraw.Draw(image)

    for box in MASKS.get(source, []):
        x0, y0, x1, y1 = box
        background = image.getpixel((x0 - 6, y0 + (y1 - y0) // 2))
        draw.rectangle(box, fill=background)
        font = load_font(int((y1 - y0) * 0.78))
        text_color = (255, 255, 255) if sum(background) < 380 else (30, 41, 59)
        draw.text((x0 + 2, y0 + 2), MASK_TEXT, fill=text_color, font=font)

    width = 1600
    height = round(image.height * width / image.width)
    resized = image.resize((width, height), Image.LANCZOS)
    resized.save(OUT / f"{slug}.webp", "WEBP", quality=82, method=6)
    print(f"{slug}.webp {resized.size}")
