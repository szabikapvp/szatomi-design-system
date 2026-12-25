#!/usr/bin/env python3
"""Makes everything in this folder from Microsoft's Fluent System Icons, and copies it
to where the web components need it (vue/src/styles/icons/ and the end of components/bundle.css).

    npm pack @fluentui/react-icons          (about 32 MB)
    tar xzf fluentui-react-icons-*.tgz
    python3 icons/build.py package/lib/utils/fonts

Needs Python with fonttools and brotli. An icon keeps its character when Fluent gets a new
version, because the old names.json is read first.
"""
import base64, json, re, shutil, sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools import subset

HERE = Path(__file__).parent
FROM = Path(sys.argv[1])
# Fluent draws an icon again for every size. One drawing is enough here: the one for 24, or the nearest there is.
SIZES = [24, 20, 28, 16, 32, 48, 12, 10]
STYLES = {"Regular": "Fluent Line", "Filled": "Fluent Filled"}


def dashed(name):
    """WeatherMoon -> weather-moon, Wifi1 -> wifi-1, Cellular3G -> cellular-3g"""
    return re.sub(r"(?<=[a-z])(?=[A-Z])|(?<=[A-Z0-9])(?=[A-Z][a-z])|(?<=[a-zA-Z])(?=[0-9])", "-", name).lower()


found = {}
for style in STYLES:
    for key, code in json.loads((FROM / f"FluentSystemIcons-{style}.json").read_text()).items():
        m = re.fullmatch(rf"(.+?)({'|'.join(map(str, SIZES))}){style}", key)
        if m:
            found.setdefault(dashed(m[1]), {}).setdefault(style, {})[int(m[2])] = code

names_file = HERE / "names.json"
codes = {n: int(c, 16) for n, c in json.loads(names_file.read_text()).items()} if names_file.exists() else {}
free = max(codes.values(), default=0xDFFF) + 1
for name in sorted(found):
    if name not in codes:
        codes[name], free = free, free + 1
codes = {n: c for n, c in sorted(codes.items()) if n in found}
assert max(codes.values()) <= 0xF8FF, "out of room for private characters"

for style, family in STYLES.items():
    font = TTFont(FROM / f"FluentSystemIcons-{style}.ttf")
    old, new = font.getBestCmap(), {}
    for name, code in codes.items():
        drawings = found[name].get(style)
        if drawings:
            new[code] = old[drawings[next(s for s in SIZES if s in drawings)]]
    for table in font["cmap"].tables:
        table.cmap = dict(new)
    options = subset.Options(hinting=False, glyph_names=False, notdef_outline=True, layout_features=[])
    options.drop_tables += ["GSUB", "FFTM"]
    cutter = subset.Subsetter(options)
    cutter.populate(unicodes=new)
    cutter.subset(font)
    # Fluent's own fonts say that every drawing starts at 0, which pushes it to the left of its square
    for glyph, (width, _) in font["hmtx"].metrics.items():
        drawing = font["glyf"][glyph]
        drawing.recalcBounds(font["glyf"])
        font["hmtx"][glyph] = (width, drawing.xMin)
    for record in font["name"].names:
        text = {1: family, 3: family, 4: family, 6: family.replace(" ", ""), 16: family}.get(record.nameID)
        if text:
            record.string = text
    out = HERE / family.replace(" ", "")
    font.save(f"{out}.ttf")
    font.flavor = "woff2"
    font.save(f"{out}.woff2")
    print(family, len(new), "icons")

names_file.write_text("{\n" + ",\n".join(f'  "{n}": "{c:x}"' for n, c in codes.items()) + "\n}\n")

CSS = """[class^="fi-"], [class*=" fi-"] { font-family: var(--icon, "Fluent Line", "Fluent Filled") !important; font-style: normal; font-weight: 400; line-height: 1; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
/* Filled when on: put fi-on on the icon, or set --icon on the box around it */
:root { --icon-off: "Fluent Line", "Fluent Filled"; --icon-on: "Fluent Filled", "Fluent Line"; }
.fi-on { --icon: var(--icon-on); }
/* These look reversed when filled: a full battery would look empty. They stay lines */
[class*="fi-battery-"], .fi-record { font-family: var(--icon-off) !important; }
""" + "".join(f'.fi-{n}::before{{content:"\\{c:x}"}}\n' for n, c in codes.items())
HEAD = "/* Fluent System Icons by Microsoft, MIT License. Made by icons/build.py, never edited by hand. */\n"
face = lambda family, src: f'@font-face {{ font-family: "{family}"; src: url({src}) format("woff2"); font-display: block; }}\n'
files = {family: family.replace(" ", "") + ".woff2" for family in STYLES.values()}
(HERE / "fluent.css").write_text(HEAD + "".join(face(f, w) for f, w in files.items()) + CSS)

vue = HERE.parent / "vue/src/styles/icons"
vue.mkdir(exist_ok=True)
for name in ["fluent.css", "LICENSE-Fluent.txt", *files.values()]:
    shutil.copyfile(HERE / name, vue / name)

bundle = HERE.parent / "components/bundle.css"
own = bundle.read_text().split(HEAD)[0]
data = lambda w: "data:font/woff2;base64," + base64.b64encode((HERE / w).read_bytes()).decode()
bundle.write_text(own + HEAD + "".join(face(f, data(w)) for f, w in files.items()) + CSS)
