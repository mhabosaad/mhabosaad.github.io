/* صفحة «افحص شبكتك»: تشغيل الفيديو داخل الصفحة ونسخ البرومبت */
{
  const $ = s => document.querySelector(s);
  const play = $("#nwPlay");
  play.addEventListener("click", () => {
    if (play.classList.contains("on")) return;
    play.classList.add("on");
    play.innerHTML = `<iframe src="https://www.youtube.com/embed/${play.dataset.yt}?playsinline=1&rel=0&autoplay=1" title="افحص شبكتك عبر Claude Code" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  });

  const pre = $("#nwPrompt");
  const copy = async btn => {
    const text = pre.textContent, label = "نسخ البرومبت";
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; }
    catch {
      // بديل للمتصفحات التي تمنع الحافظة: تحديد النص ونسخه
      const r = document.createRange(); r.selectNodeContents(pre);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      try { ok = document.execCommand("copy"); } catch {}
    }
    btn.textContent = ok ? "تم النسخ ✓" : "حدّد النص وانسخه";
    setTimeout(() => btn.textContent = label, 2200);
  };
  ["#nwCopy", "#nwCopy2"].forEach(id => $(id).addEventListener("click", e => copy(e.currentTarget)));
}
