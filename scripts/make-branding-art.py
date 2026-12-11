#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Export the Sadim mark from the owner's artwork and render Firefox's branding.

1. Reads the owner's docs/design/Branding.svg and writes the Sadim mark as
   standalone SVGs in brand/sadim/: the mark alone (gradient, white, and plain
   in the interface's colour), the gradient app tile, the light tile, and two
   derived tiles: a small-size tile without the thin second underline, and the
   private-window tile.
2. Renders those SVGs with resvg into every image Firefox's branding needs, at
   the file names and pixel sizes of Mozilla's browser/branding/unofficial, so
   no Mozilla artwork ships on Windows.

Usage (dependencies in docs/DEPENDENCIES.md):
  python3 -m venv .venv && .venv/bin/pip install -r scripts/requirements.txt
  .venv/bin/python scripts/make-branding-art.py
Commit the script and everything it writes together.
"""

import copy
import io
import re
import xml.etree.ElementTree as ET
from pathlib import Path

import resvg_py
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "docs" / "design" / "Branding.svg"
BRAND = ROOT / "brand" / "sadim"
OUT = ROOT / "branding" / "sadim"

SVG_NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", SVG_NS)
Q = "{%s}" % SVG_NS

# The Sadim row of Branding.svg: two 400 x 400 tiles.
DARK_TILE = ("clip0_0_1", 106, 168)  # white mark on the indigo to purple gradient
LIGHT_TILE = ("clip1_0_1", 583, 168)  # gradient mark on white
TILE = 400

INDIGO, PURPLE = "#3A5A7A", "#6C4F98"  # the gradient's two stops in Branding.svg
# Neutrals and the private tile's deep violet (PURPLE at 40% over black, white
# on it 14.5:1). No Saqr Tech colour (.agents/memory/no-saqr-colours.md).
INK, NIGHT, PAPER, WHITE = "#14151B", "#2B203D", "#F5F5F7", "#FFFFFF"

HEADER = (
    "<!-- The Sadim mark, exported by scripts/make-branding-art.py from the owner's\n"
    "     docs/design/Branding.svg ({what}). -->\n"
)


# Export ---------------------------------------------------------------------


def tile_group(root, clip_id):
    for g in root.iter(Q + "g"):
        if g.get("clip-path") == f"url(#{clip_id})":
            return g
    raise SystemExit(f"error: {SOURCE.name} has no group clipped by #{clip_id}")


def referenced_defs(root, element):
    """The <defs> children (filters, gradients) that element refers to."""
    ids = set(re.findall(r"url\(#([^)]+)\)", ET.tostring(element, encoding="unicode")))
    defs = root.find(Q + "defs")
    return [copy.deepcopy(d) for d in defs if d.get("id") in ids]


def mark_paths(group):
    """The mark's two paths: the letter, then the thin second underline."""
    paths = [copy.deepcopy(p) for p in group.iter(Q + "path")]
    if len(paths) != 2:
        raise SystemExit(f"error: expected 2 paths in a Sadim tile, found {len(paths)}")
    return paths


def svg_document(view_box, body, defs=(), what=""):
    svg = ET.Element(Q + "svg", {"viewBox": view_box, "fill": "none"})
    if defs:
        d = ET.SubElement(svg, Q + "defs")
        d.extend(defs)
    svg.extend(body)
    ET.indent(svg)
    return HEADER.format(what=what) + ET.tostring(svg, encoding="unicode") + "\n"


def translated(children, dx, dy):
    g = ET.Element(Q + "g", {"transform": f"translate({-dx} {-dy})"})
    g.extend(children)
    return g


def tile_svg(root, tile, what, keep_underline=True, recolor=None, background=None):
    clip_id, x, y = tile
    group = copy.deepcopy(tile_group(root, clip_id))
    if not keep_underline or recolor:
        for g in list(group):
            # Drop the drop-shadow filters on derived tiles: they blur at small sizes.
            if g.tag == Q + "g":
                g.attrib.pop("filter", None)
    if not keep_underline:
        group.remove([g for g in group if g.tag == Q + "g"][1])
    if recolor:
        for p in group.iter(Q + "path"):
            p.set("fill", recolor)
    if background:
        group.find(Q + "rect").set("fill", background)
    del group.attrib["clip-path"]
    clip = ET.Element(Q + "clipPath", {"id": "tile"})
    ET.SubElement(clip, Q + "rect", {"width": str(TILE), "height": str(TILE)})
    defs = [clip] + referenced_defs(root, group)
    body = ET.Element(Q + "g", {"clip-path": "url(#tile)"})
    body.append(translated(list(group), x, y))
    return svg_document(f"0 0 {TILE} {TILE}", [body], defs, what)


def alpha_bbox(svg_text, size):
    """Bounding box of the drawn pixels, in the SVG's own units."""
    im = render(svg_text, size, size)
    left, top, right, bottom = im.getchannel("A").getbbox()
    k = TILE / size
    return left * k, top * k, right * k, bottom * k


def mark_svg(root, tile, what, pad=4):
    clip_id, x, y = tile
    paths = mark_paths(tile_group(root, clip_id))
    holder = ET.Element(Q + "g")
    holder.extend(paths)
    defs = referenced_defs(root, holder)
    probe = svg_document(f"0 0 {TILE} {TILE}", [translated(copy.deepcopy(paths), x, y)], defs)
    left, top, right, bottom = alpha_bbox(probe, 1600)
    left, top = left - pad, top - pad
    width, height = right - left + pad, bottom - top + pad
    body = translated(paths, x + left, y + top)
    return svg_document(f"0 0 {width:.2f} {height:.2f}", [body], defs, what)


def export():
    root = ET.parse(SOURCE).getroot()
    files = {
        "sadim-tile.svg": tile_svg(root, DARK_TILE, "app tile, as drawn"),
        "sadim-tile-light.svg": tile_svg(root, LIGHT_TILE, "light tile, as drawn"),
        "sadim-tile-small.svg": tile_svg(
            root, DARK_TILE, "app tile for 16 and 24 px: no thin second underline, no shadow",
            keep_underline=False,
        ),
        "sadim-tile-private.svg": tile_svg(
            root, DARK_TILE, "private windows: the white mark on deep violet, no shadow",
            recolor=WHITE, background=NIGHT,
        ),
        "sadim-mark.svg": mark_svg(root, LIGHT_TILE, "mark only, gradient, for light backgrounds"),
        "sadim-mark-white.svg": mark_svg(root, DARK_TILE, "mark only, white, for dark backgrounds"),
    }
    # The plain mark for the interface (the new tab's tab icon, Settings): one
    # colour, the icon colour of wherever it is drawn (context-fill).
    files["sadim-mark-plain.svg"] = files["sadim-mark-white.svg"].replace(
        "mark only, white, for dark backgrounds", "mark only, plain, in the colour it is drawn in (context-fill)"
    ).replace('fill="white"', 'fill="context-fill"')
    BRAND.mkdir(parents=True, exist_ok=True)
    for name, text in files.items():
        (BRAND / name).write_text(text)
    return files


# Render ---------------------------------------------------------------------


def render(svg_text, width, height):
    png = resvg_py.svg_to_bytes(svg_string=svg_text, width=width, height=height)
    return Image.open(io.BytesIO(bytes(png))).convert("RGBA")


def gradient(width, height):
    """The tile's vertical indigo to purple gradient at any size."""
    svg = (
        f'<svg xmlns="{SVG_NS}" viewBox="0 0 {width} {height}"><defs>'
        f'<linearGradient id="g" x1="0" y1="0" x2="0" y2="{height}" gradientUnits="userSpaceOnUse">'
        f'<stop stop-color="{INDIGO}"/><stop offset="1" stop-color="{PURPLE}"/>'
        f'</linearGradient></defs><rect width="{width}" height="{height}" fill="url(#g)"/></svg>'
    )
    return render(svg, width, height)


def main():
    svgs = export()

    def tile(size, private=False):
        if private:
            return render(svgs["sadim-tile-private.svg"], size, size)
        name = "sadim-tile-small.svg" if size <= 24 else "sadim-tile.svg"
        return render(svgs[name], size, size)

    def mark(height, white=True):
        text = svgs["sadim-mark-white.svg" if white else "sadim-mark.svg"]
        w, h = (float(v) for v in re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', text).groups())
        return render(text, round(w * height / h), height)

    def on(background, mark_image, x=None):
        x = (background.width - mark_image.width) // 2 if x is None else x
        background.alpha_composite(mark_image, (x, (background.height - mark_image.height) // 2))
        return background

    def scene(width, height, mark_height):
        return on(gradient(width, height), mark(mark_height))

    def square_mark(size, white):
        """The mark alone, centred on a transparent square (unplated tiles)."""
        return on(Image.new("RGBA", (size, size)), mark(int(size * 0.8), white))

    def document(size):
        """A page with a folded corner and the app tile, for file-type icons."""
        s = size * 4
        im = Image.new("RGBA", (s, s))
        d = ImageDraw.Draw(im)
        left, right, top, bottom, fold = s * 0.16, s * 0.84, s * 0.04, s * 0.96, s * 0.2
        d.polygon(
            [(left, top), (right - fold, top), (right, top + fold), (right, bottom), (left, bottom)],
            fill=PAPER, outline=INK,
        )
        d.polygon([(right - fold, top), (right - fold, top + fold), (right, top + fold)], fill=PURPLE)
        t = tile(size if size <= 24 else 256).resize((int(s * 0.46),) * 2, Image.LANCZOS)
        im.alpha_composite(t, ((s - t.width) // 2, int(s * 0.38)))
        return im.resize((size, size), Image.LANCZOS)

    def save_ico(path, images):
        images = sorted(images, key=lambda i: i.width, reverse=True)
        images[0].save(path, format="ICO", sizes=[i.size for i in images], append_images=images[1:])

    def save_icns(path, draw):
        draw(1024).save(path, format="ICNS", append_images=[draw(n) for n in (16, 32, 64, 128, 256, 512)])

    for folder in ("content", "msix/Assets", "stubinstaller"):
        (OUT / folder).mkdir(parents=True, exist_ok=True)

    for n in (16, 22, 24, 32, 48, 64, 128, 256):
        tile(n).save(OUT / f"default{n}.png")
    tile(300).save(OUT / "VisualElements_150.png")
    tile(142).save(OUT / "VisualElements_70.png")
    tile(300, private=True).save(OUT / "PrivateBrowsing_150.png")
    tile(142, private=True).save(OUT / "PrivateBrowsing_70.png")
    scene(1440, 880, 360).save(OUT / "background.png")

    save_ico(OUT / "firefox.ico", [tile(n) for n in (16, 24, 32, 48, 256)])
    save_ico(OUT / "firefox64.ico", [tile(n) for n in (16, 24, 32, 48, 64)])
    save_ico(OUT / "newtab.ico", [tile(n) for n in (16, 32)])
    save_ico(OUT / "newwindow.ico", [tile(n) for n in (16, 32)])
    save_ico(OUT / "pbmode.ico", [tile(n, private=True) for n in (16, 24, 32, 48, 256)])
    save_ico(OUT / "document.ico", [document(n) for n in (16, 32, 48, 256)])
    save_ico(OUT / "document_pdf.ico", [document(n) for n in (16, 32, 48, 256)])

    save_icns(OUT / "firefox.icns", tile)
    save_icns(OUT / "document.icns", document)
    save_icns(OUT / "disk.icns", tile)

    # NSIS installer art: 24-bit bitmaps. The header is white, the mark at the
    # inline end (right in English, left in right-to-left languages).
    header = mark(45, white=False)
    on(Image.new("RGBA", (150, 57), WHITE), header, x=150 - header.width - 10).convert("RGB").save(
        OUT / "wizHeader.bmp"
    )
    on(Image.new("RGBA", (150, 57), WHITE), header, x=10).convert("RGB").save(OUT / "wizHeaderRTL.bmp")
    scene(164, 314, 110).convert("RGB").save(OUT / "wizWatermark.bmp")
    scene(1344, 822, 340).convert("RGB").save(OUT / "stubinstaller" / "bgstub.jpg", quality=92)

    assets = OUT / "msix" / "Assets"
    tile(44).save(assets / "Document44x44.png")
    tile(620).save(assets / "LargeTile.scale-200.png")
    tile(300).save(assets / "MedTile.scale-200.png")
    tile(142).save(assets / "SmallTile.scale-200.png")
    tile(300).save(assets / "Square150x150Logo.scale-200.png")
    tile(88).save(assets / "Square44x44Logo.scale-200.png")
    tile(256).save(assets / "Square44x44Logo.targetsize-256.png")
    # Unplated: no tile behind the mark, on the taskbar's own colour.
    square_mark(256, white=True).save(assets / "Square44x44Logo.altform-unplated_targetsize-256.png")
    square_mark(256, white=False).save(assets / "Square44x44Logo.altform-lightunplated_targetsize-256.png")
    tile(100).save(assets / "StoreLogo.scale-200.png")
    scene(620, 300, 210).save(assets / "Wide310x150Logo.scale-200.png")

    content = OUT / "content"
    scene(300, 236, 150).convert("RGB").save(content / "about.png")
    tile(192).save(content / "about-logo.png")
    tile(384).save(content / "about-logo@2x.png")
    tile(192, private=True).save(content / "about-logo-private.png")
    tile(384, private=True).save(content / "about-logo-private@2x.png")
    (content / "about-logo.svg").write_text(svgs["sadim-tile.svg"])
    (content / "document_pdf.svg").write_text(document_pdf_svg(svgs["sadim-tile-small.svg"]))
    (content / "about-wordmark.svg").write_text(WORDMARK.format(root_fill="", text_fill=' fill="context-fill"'))
    (content / "firefox-wordmark.svg").write_text(
        WORDMARK.format(root_fill=f' fill="context-fill {INK}"', text_fill="")
    )


def document_pdf_svg(tile_text):
    inner = tile_text[tile_text.index(">", tile_text.index("<svg")) + 1 : tile_text.rindex("</svg>")]
    return f"""<!-- This Source Code Form is subject to the terms of the Mozilla Public
   - License, v. 2.0. If a copy of the MPL was not distributed with this
   - file, You can obtain one at http://mozilla.org/MPL/2.0/. -->
<!-- PDF document icon drawn by scripts/make-branding-art.py with the Sadim tile. -->
<svg xmlns="{SVG_NS}" width="256" height="256" viewBox="0 0 256 256">
  <path d="M41 10h122l51 51v185H41z" fill="{PAPER}" stroke="{INK}" stroke-width="4"/>
  <path d="M163 10v51h51z" fill="{PURPLE}"/>
  <svg x="69" y="97" width="118" height="118" viewBox="0 0 {TILE} {TILE}">{inner}</svg>
</svg>
"""


# The owner's artwork has no Sadim wordmark yet: set the name in the system font.
WORDMARK = """<!-- This Source Code Form is subject to the terms of the Mozilla Public
   - License, v. 2.0. If a copy of the MPL was not distributed with this
   - file, You can obtain one at http://mozilla.org/MPL/2.0/. -->
<!-- Wordmark set in the system font by scripts/make-branding-art.py. -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 99"{root_fill}>
  <text x="0" y="78" textLength="250" lengthAdjust="spacingAndGlyphs"
        font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="88"
        font-weight="600"{text_fill}>Sadim</text>
</svg>
"""


if __name__ == "__main__":
    main()
