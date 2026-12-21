"""
يولّد sitemap.xml تلقائياً من صفحات الموقع الفعلية.
- يضم كل ملف .html في المستودع ما عدا ملفات التحقق والصفحات التي فيها noindex.
- تاريخ lastmod = تاريخ آخر commit عدّل الصفحة فعلاً في Git (ليس تاريخاً مخترعاً).
- يُشغَّل تلقائياً عبر GitHub Actions (.github/workflows/seo.yml)، أو يدوياً:
  python3 tools/sitemap.py
"""
import re, subprocess
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://mhabosaad.github.io/"
SKIP_DIRS = ("tools/", ".github/", "node_modules/")

def lastmod(rel):
    out = subprocess.run(["git", "log", "-1", "--format=%cI", "--", rel],
                         cwd=ROOT, capture_output=True, text=True).stdout.strip()
    return out or None

def urls():
    found = []
    for f in sorted(ROOT.rglob("*.html")):
        rel = f.relative_to(ROOT).as_posix()
        if rel.startswith(SKIP_DIRS) or re.fullmatch(r"google[0-9a-f]+\.html", f.name): continue
        html = f.read_text(encoding="utf-8")
        if re.search(r'<meta[^>]+name="robots"[^>]+noindex', html, re.I): continue
        canon = re.search(r'<link rel="canonical" href="([^"]+)"', html)
        loc = canon.group(1) if canon else SITE + ("" if rel == "index.html" else rel.removesuffix("index.html"))
        found.append((0 if rel == "index.html" else 1, loc, lastmod(rel)))
    return [(loc, lm) for _, loc, lm in sorted(found)]

def main():
    body = "".join(f"  <url>\n    <loc>{escape(loc)}</loc>\n" + (f"    <lastmod>{lm}</lastmod>\n" if lm else "") + "  </url>\n"
                   for loc, lm in urls())
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n"
    path = ROOT / "sitemap.xml"
    if not path.exists() or path.read_text(encoding="utf-8") != xml:
        path.write_text(xml, encoding="utf-8"); print("sitemap.xml updated")
    else:
        print("sitemap.xml unchanged")

if __name__ == "__main__":
    main()
