"""Build Ponomar with the author's blackletter alternates enabled by default."""
from io import BytesIO
from urllib.request import urlopen

from fontfix import fix

SOURCE = "https://raw.githubusercontent.com/slavonic/Ponomar/a3023c5d838ee65b5617f3f9179269160bd177e5/"


def register(root):
    filename = "zine-scriptorium-r.ttf"
    license_name = "zine-scriptorium-OFL.txt"
    if not (root / filename).exists():
        from fontTools.ttLib import TTFont

        font = TTFont(BytesIO(urlopen(SOURCE + "fonts/ttf/Ponomar-Regular.ttf").read()), recalcTimestamp=False)
        gsub = font["GSUB"].table
        feature = next(r.Feature for r in gsub.FeatureList.FeatureRecord if r.FeatureTag == "ss02")
        alternate = {}
        for index in feature.LookupListIndex:
            for subtable in gsub.LookupList.Lookup[index].SubTable:
                alternate.update(subtable.mapping)
        for table in font["cmap"].tables:
            if table.isUnicode():
                for code, glyph in list(table.cmap.items()):
                    table.cmap[code] = alternate.get(glyph, glyph)
        names = {1: "Zine Scriptorium", 2: "Regular", 3: "ZineScriptorium-Regular-1",
                 4: "Zine Scriptorium Regular", 6: "ZineScriptorium-Regular",
                 16: "Zine Scriptorium", 17: "Regular"}
        for rec in font["name"].names:
            if rec.nameID in names:
                rec.string = names[rec.nameID].encode(rec.getEncoding())
        output = BytesIO()
        font.save(output)
        (root / filename).write_bytes(fix(output.getvalue()))
    license_path = root / "licenses" / license_name
    if not license_path.exists():
        license_path.write_bytes(urlopen(SOURCE + "OFL.txt").read())
    return dict(id="zine-scriptorium", name="Zine Scriptorium", role="heading", cat="display",
                files={"r": filename}, license=license_name)
