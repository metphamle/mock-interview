"""Gộp index.html, CSS và JS thành một file HTML duy nhất (dist/phong-phong-van.html)."""
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="css/style.css">',
                    "<style>\n" + (root / "css/style.css").read_text(encoding="utf-8") + "\n</style>")
def inline(m):
    return "<script>\n" + (root / m.group(1)).read_text(encoding="utf-8").replace("</script", "<\\/script") + "\n</script>"
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
out = root / "dist" / "phong-phong-van.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding="utf-8")
print(out, len(html))
