"""
يكتب محتوى الأقسام التي يرسمها JavaScript داخل ملفات HTML نفسها،
حتى تقرأها محركات البحث مباشرة. الزائر يرى نفس الشيء تماماً: عند فتح
الصفحة يستبدل JavaScript هذا المحتوى بنسخة مطابقة، فلا يظهر مرتين.

يُشغَّل تلقائياً عبر GitHub Actions بعد كل تحديث (.github/workflows/seo.yml)،
ويمكن تشغيله يدوياً:  python3 tools/prerender.py
يحتاج: pip install playwright && playwright install chromium
"""
import asyncio, functools, hashlib, http.server, os, re, sys, threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTAINERS = ["heroSocial", "svcGrid", "filters", "workGrid", "mainBtns", "waBtn", "channels",
              "footSocial", "footServices", "footContact", "fabMenu",
              "csBar", "epGrid", "appsGrid", "csCover", "revGrid", "pkgGrid", "offerBox", "offerPill"]
MARK = re.compile(r'(\bid="(%s)"[^>]*>)<!--pr-->.*?<!--/pr-->' % "|".join(CONTAINERS), re.S)

ASSET = re.compile(r'((?:href|src)=")(assets/(?:css|js)/[\w.-]+\.(?:css|js))(?:\?v=[0-9a-f]+)?(")')

def version_assets():
    """يضيف رقم نسخة (?v=) لملفات CSS وJS حسب محتواها، حتى يحمّل الزائر النسخة الجديدة فوراً بعد كل تحديث."""
    changed = []
    for f in sorted(ROOT.glob("*.html")):
        src = f.read_text(encoding="utf-8")
        def sub(m):
            asset = ROOT / m.group(2)
            if not asset.exists(): return m.group(0)
            v = hashlib.sha1(asset.read_bytes()).hexdigest()[:8]
            return f"{m.group(1)}{m.group(2)}?v={v}{m.group(3)}"
        new = ASSET.sub(sub, src)
        if new != src: f.write_text(new, encoding="utf-8"); changed.append(f.name)
    print("asset versions:", ", ".join(changed) if changed else "no changes")

def pages():
    out = []
    for f in sorted(ROOT.rglob("*.html")):
        rel = f.relative_to(ROOT).as_posix()
        if rel.startswith(("tools/", ".github/", "node_modules/")): continue
        if "<!--pr-->" in f.read_text(encoding="utf-8"): out.append(rel)
    return out

async def run():
    from playwright.async_api import async_playwright
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    handler = functools.partial(Quiet, directory=str(ROOT))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    port = srv.server_address[1]
    changed = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None)
        ctx = await browser.new_context(viewport={"width": 1280, "height": 900})
        # لا رسالة ترحيب ولا تحميل صور خارجية أثناء التوليد
        await ctx.add_init_script("try{localStorage.setItem('mhabosaad-welcome-hidden-until',Date.now()+9e9)}catch(e){}")
        for rel in pages():
            page = await ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            await page.goto(f"http://127.0.0.1:{port}/{rel}")
            await page.wait_for_timeout(1500)
            if errors:
                print(f"! {rel}: JavaScript error, file left unchanged: {errors[0]}"); await page.close(); continue
            snap = await page.evaluate("""(ids) => {
                const o = {};
                for (const id of ids) {
                    const el = document.getElementById(id);
                    if (!el) continue;
                    const c = el.cloneNode(true);
                    c.querySelectorAll('.reveal.in').forEach(x => x.classList.remove('in'));
                    c.querySelectorAll('[data-done]').forEach(x => x.removeAttribute('data-done'));
                    o[id] = c.innerHTML;
                }
                return o;
            }""", CONTAINERS)
            await page.close()
            path = ROOT / rel
            src = path.read_text(encoding="utf-8")
            new = MARK.sub(lambda m: f'{m.group(1)}<!--pr-->{snap.get(m.group(2), "")}<!--/pr-->' if m.group(2) in snap else m.group(0), src)
            if new != src:
                path.write_text(new, encoding="utf-8"); changed.append(rel)
        await browser.close()
    srv.shutdown()
    print("prerendered:", ", ".join(changed) if changed else "no changes")

if __name__ == "__main__":
    asyncio.run(run())
    version_assets()
