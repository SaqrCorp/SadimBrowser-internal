#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Draw Sadim's placeholder mark into every image Firefox's branding needs.

Sadim has no designed mark yet ([CONFIRM] with the owner). Until it does, this
script draws a stand-in from the Saqr palette: an ink rounded square with a
gold ring and a gold dot. It writes the same file names and pixel sizes as
Mozilla's browser/branding/unofficial, so no Mozilla artwork ships on Windows.

Usage: python3 scripts/make-branding-art.py   (needs Pillow)
Writes into branding/sadim/. Commit the script and its output together.
"""

from pathlib import Path

from PIL import Image, ImageDraw

INK = (0x14, 0x17, 0x1D)
GOLD = (0xDA, 0xA8, 0x42)
PAPER = (0xF4, 0xF1, 0xEA)
WHITE = (0xFF, 0xFF, 0xFF)
SS = 4  # supersampling factor

OUT = Path(__file__).resolve().parent.parent / "branding" / "sadim"


def mark(size, private=False, background=True):
    """The square mark at size x size, RGBA."""
    s = size * SS
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if background:
        d.rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * 0.22), fill=INK)
    c = s / 2
    r = s * 0.29
    w = max(int(s * 0.075), SS)
    d.ellipse((c - r, c - r, c + r, c + r), outline=GOLD, width=w)
    if private:
        # The private-window mark: a smaller inner ring instead of the dot.
        ri = s * 0.11
        d.ellipse((c - ri, c - ri, c + ri, c + ri), outline=GOLD, width=max(w // 2, SS))
    else:
        rd = s * 0.085
        d.ellipse((c - rd, c - rd, c + rd, c + rd), fill=GOLD)
    return im.resize((size, size), Image.LANCZOS)


def document(size):
    """A page with a folded corner and the mark, for file-type icons."""
    s = size * SS
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    left, right, top, bottom = s * 0.16, s * 0.84, s * 0.04, s * 0.96
    fold = s * 0.2
    d.polygon(
        [(left, top), (right - fold, top), (right, top + fold), (right, bottom), (left, bottom)],
        fill=PAPER,
        outline=INK,
    )
    d.polygon([(right - fold, top), (right - fold, top + fold), (right, top + fold)], fill=GOLD)
    m = mark(int(s * 0.46))
    im.alpha_composite(m, (int((s - m.width) / 2), int(s * 0.38)))
    return im.resize((size, size), Image.LANCZOS)


def scene(width, height, mode="RGB", bg=INK, mark_size=None, x=None):
    """A flat background with the mark, for banners and installer art."""
    im = Image.new("RGBA", (width, height), bg + (255,))
    size = mark_size or int(min(width, height) * 0.5)
    m = mark(size)
    left = int((width - size) / 2) if x is None else x
    im.alpha_composite(m, (left, int((height - size) / 2)))
    return im.convert(mode)


def save_ico(path, images):
    images = sorted(images, key=lambda i: i.width, reverse=True)
    images[0].save(
        path,
        format="ICO",
        sizes=[(i.width, i.height) for i in images],
        append_images=images[1:],
    )


def save_icns(path, draw):
    big = draw(1024)
    big.save(path, format="ICNS", append_images=[draw(n) for n in (16, 32, 64, 128, 256, 512)])


WORDMARK = """<!-- This Source Code Form is subject to the terms of the Mozilla Public
   - License, v. 2.0. If a copy of the MPL was not distributed with this
   - file, You can obtain one at http://mozilla.org/MPL/2.0/. -->
<!-- Placeholder wordmark drawn by scripts/make-branding-art.py. -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 99"{root_fill}>
  <text x="0" y="78" textLength="250" lengthAdjust="spacingAndGlyphs"
        font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="88"
        font-weight="600"{text_fill}>Sadim</text>
</svg>
"""

LOGO_SVG = """<!-- This Source Code Form is subject to the terms of the Mozilla Public
   - License, v. 2.0. If a copy of the MPL was not distributed with this
   - file, You can obtain one at http://mozilla.org/MPL/2.0/. -->
<!-- Placeholder mark drawn by scripts/make-branding-art.py. -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
  <rect width="256" height="256" rx="56" fill="#14171D"/>
  <circle cx="128" cy="128" r="74" fill="none" stroke="#DAA842" stroke-width="19"/>
  <circle cx="128" cy="128" r="22" fill="#DAA842"/>
</svg>
"""

DOCUMENT_PDF_SVG = """<!-- This Source Code Form is subject to the terms of the Mozilla Public
   - License, v. 2.0. If a copy of the MPL was not distributed with this
   - file, You can obtain one at http://mozilla.org/MPL/2.0/. -->
<!-- Placeholder PDF document icon drawn by scripts/make-branding-art.py. -->
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <path d="M41 10h122l51 51v185H41z" fill="#F4F1EA" stroke="#14171D" stroke-width="4"/>
  <path d="M163 10v51h51z" fill="#DAA842"/>
  <rect x="69" y="97" width="118" height="118" rx="26" fill="#14171D"/>
  <circle cx="128" cy="156" r="34" fill="none" stroke="#DAA842" stroke-width="9"/>
  <circle cx="128" cy="156" r="10" fill="#DAA842"/>
</svg>
"""


def main():
    (OUT / "content").mkdir(parents=True, exist_ok=True)
    (OUT / "msix" / "Assets").mkdir(parents=True, exist_ok=True)
    (OUT / "stubinstaller").mkdir(parents=True, exist_ok=True)

    for n in (16, 22, 24, 32, 48, 64, 128, 256):
        mark(n).save(OUT / f"default{n}.png")
    mark(300).save(OUT / "VisualElements_150.png")
    mark(142).save(OUT / "VisualElements_70.png")
    mark(300, private=True).save(OUT / "PrivateBrowsing_150.png")
    mark(142, private=True).save(OUT / "PrivateBrowsing_70.png")
    scene(1440, 880, mode="RGBA", mark_size=320).save(OUT / "background.png")

    save_ico(OUT / "firefox.ico", [mark(n) for n in (16, 32, 48, 256)])
    save_ico(OUT / "firefox64.ico", [mark(n) for n in (16, 32, 48, 64)])
    save_ico(OUT / "newtab.ico", [mark(n) for n in (16, 32)])
    save_ico(OUT / "newwindow.ico", [mark(n) for n in (16, 32)])
    save_ico(OUT / "pbmode.ico", [mark(n, private=True) for n in (16, 32, 48, 256)])
    save_ico(OUT / "document.ico", [document(n) for n in (16, 32, 48, 256)])
    save_ico(OUT / "document_pdf.ico", [document(n) for n in (16, 32, 48, 256)])

    save_icns(OUT / "firefox.icns", mark)
    save_icns(OUT / "document.icns", document)
    save_icns(OUT / "disk.icns", mark)

    # NSIS installer art: 24-bit bitmaps.
    scene(150, 57, bg=WHITE, mark_size=41, x=150 - 41 - 8).save(OUT / "wizHeader.bmp")
    scene(150, 57, bg=WHITE, mark_size=41, x=8).save(OUT / "wizHeaderRTL.bmp")
    scene(164, 314, mark_size=96).save(OUT / "wizWatermark.bmp")
    scene(1344, 822, mark_size=300).save(OUT / "stubinstaller" / "bgstub.jpg", quality=90)

    assets = OUT / "msix" / "Assets"
    mark(44).save(assets / "Document44x44.png")
    mark(620).save(assets / "LargeTile.scale-200.png")
    mark(300).save(assets / "MedTile.scale-200.png")
    mark(142).save(assets / "SmallTile.scale-200.png")
    mark(300).save(assets / "Square150x150Logo.scale-200.png")
    mark(88).save(assets / "Square44x44Logo.scale-200.png")
    for name in (
        "Square44x44Logo.targetsize-256.png",
        "Square44x44Logo.altform-unplated_targetsize-256.png",
        "Square44x44Logo.altform-lightunplated_targetsize-256.png",
    ):
        mark(256).save(assets / name)
    mark(100).save(assets / "StoreLogo.scale-200.png")
    scene(620, 300, mode="RGBA", mark_size=200).save(assets / "Wide310x150Logo.scale-200.png")

    content = OUT / "content"
    scene(300, 236, mark_size=140).save(content / "about.png")
    mark(192).save(content / "about-logo.png")
    mark(384).save(content / "about-logo@2x.png")
    mark(192, private=True).save(content / "about-logo-private.png")
    mark(384, private=True).save(content / "about-logo-private@2x.png")
    (content / "about-logo.svg").write_text(LOGO_SVG)
    (content / "document_pdf.svg").write_text(DOCUMENT_PDF_SVG)
    (content / "about-wordmark.svg").write_text(
        WORDMARK.format(root_fill="", text_fill=' fill="context-fill"')
    )
    (content / "firefox-wordmark.svg").write_text(
        WORDMARK.format(root_fill=' fill="context-fill #14171D"', text_fill="")
    )


if __name__ == "__main__":
    main()
