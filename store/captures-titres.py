# Captures Play Store avec titre : reprend store/captures/*.png (1080 × 1920) et écrit store/captures-titrees/.
# Usage : python3 store/captures-titres.py   (Pillow et la police Inter installées)
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

DIR = Path(__file__).parent
FONT = '/usr/share/fonts/opentype/inter/Inter-{}.otf'
BG, AMBER, TEXT, MUTED = (5, 8, 15), (255, 138, 31), (238, 242, 247), (148, 163, 184)
W, H = 1080, 1920

SHOTS = [
    ('1-tir.png', 'Vos corrections en clics', 'Distance, vent à l’horloge, météo : le calcul suit'),
    ('2-table.png', 'Table de tir complète', 'Hausse, dérive, vitesse et énergie jusqu’à 1 500 m'),
    ('3-tar-epreuve.png', 'Épreuves TAR chronométrées', 'Commandes « Prêts ? Feu ! », score sur la cible'),
    ('4-controle-tar.png', 'Votre arme est-elle conforme ?', 'Contrôle TAR des armes de poing (FFTir)'),
    ('5-tir-nuit.png', 'Thème nuit, 100 % hors ligne', 'Lisible au stand, sans compte ni réseau'),
]

def font(weight, size): return ImageFont.truetype(FONT.format(weight), size)

def fitted(d, text, weight, size, maxw=960):
    while d.textlength(text, font=font(weight, size)) > maxw: size -= 2
    return font(weight, size)

def centered(d, y, text, f, fill):
    w = d.textlength(text, font=f)
    d.text(((W - w) / 2, y), text, font=f, fill=fill)

for name, title, sub in SHOTS:
    out = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(out)
    d.rectangle((W / 2 - 60, 120, W / 2 + 60, 128), fill=AMBER)
    centered(d, 165, title, fitted(d, title, 'Bold', 74), TEXT)
    centered(d, 268, sub, fitted(d, sub, 'Medium', 40), MUTED)
    shot = Image.open(DIR / 'captures' / name).convert('RGB')
    sh = 1460; sw = round(shot.width * sh / shot.height)
    shot = shot.resize((sw, sh), Image.LANCZOS)
    x, y = (W - sw) // 2, 390
    # ombre et cadre arrondi façon téléphone
    shadow = Image.new('L', (W, H), 0)
    ImageDraw.Draw(shadow).rounded_rectangle((x - 14, y - 6, x + sw + 14, y + sh + 30), 56, fill=150)
    out.paste((0, 0, 0), (0, 0), shadow.filter(ImageFilter.GaussianBlur(28)))
    ImageDraw.Draw(out).rounded_rectangle((x - 14, y - 14, x + sw + 14, y + sh + 14), 56, fill=(40, 48, 62))
    mask = Image.new('L', (sw, sh), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, sw - 1, sh - 1), 44, fill=255)
    out.paste(shot, (x, y), mask)
    out.save(DIR / 'captures-titrees' / name, optimize=True)
    print('écrit', name)
