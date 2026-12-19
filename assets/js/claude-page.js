/* صفحة سلسلة «تعليم Claude» — العرض فقط.
   لتعديل المحتوى: assets/js/claude-series.js */
{
  const S = window.CLAUDE_SERIES, cfg = window.SITE_CONFIG;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ordinals = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة", "التاسعة", "العاشرة", "الحادية عشرة", "الثانية عشرة"];
  const eps = S.episodes.map((e, i) => ({ ...e, n: i + 1, ok: !!e.available && !!(e.video || e.link) }));
  const total = eps.length, ready = eps.filter(e => e.ok).length;
  const pad = n => String(n).padStart(2, "0");

  /* ---------- رأس السلسلة ---------- */
  $("#csTitle").textContent = S.title;
  $("#csDesc").textContent = S.desc;
  $("#csPresenter").textContent = S.presenter;
  const snap = $("#csSnap");
  snap.textContent = "@" + S.snapchatHandle;
  if (cfg?.contact?.snapchat) snap.href = cfg.contact.snapchat;
  $("#csCount").textContent = total;
  $("#csReady").textContent = ready;
  $("#csBar").innerHTML = eps.map(e => `<i class="${e.ok ? "on" : ""}" title="الحلقة ${e.n}"></i>`).join("");
  $("#csBarText").textContent = ready === total ? "كل الحلقات متاحة للمشاهدة" : ready ? `${ready} من ${total} حلقة متاحة للمشاهدة` : "الحلقات تُضاف للمشاهدة هنا تباعاً";
  const cover = S.cover || cfg?.brand?.logo;
  if (cover) $("#csCover").innerHTML = `<img src="${esc(cover)}" alt="شعار سلسلة ${esc(S.name)}" width="220" height="220">`;

  /* ---------- البطاقات ---------- */
  const thumbArt = e => `<svg viewBox="0 0 320 180" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="180" fill="#0E3B43"/><circle cx="300" cy="0" r="120" fill="#145560"/>
      <circle cx="30" cy="190" r="70" fill="none" stroke="#D4B278" stroke-opacity=".35"/>
      <text x="40" y="118" fill="#D4B278" font-family="Alexandria, sans-serif" font-weight="700" font-size="76" text-anchor="start" direction="ltr">${pad(e.n)}</text>
    </svg>`;
  const thumb = e => e.thumb ? `<img src="${esc(e.thumb)}" alt="${esc(e.title)}" loading="lazy">` : thumbArt(e);
  $("#epGrid").innerHTML = eps.map(e => `
    <article class="ep reveal" id="ep-${e.n}">
      <button class="ep-media" type="button" data-ep="${e.n}" aria-label="${e.ok ? "شاهد" : "تفاصيل"} الحلقة ${e.n}: ${esc(e.title)}">
        ${thumb(e)}
        <span class="ep-num">الحلقة ${e.n}</span>
        ${e.ok ? '<span class="ep-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>' : '<span class="ep-soon">قريباً</span>'}
      </button>
      <div class="ep-body">
        <span class="ep-kicker">الحلقة ${ordinals[e.n - 1] || e.n}</span>
        <h3>${esc(e.title)}</h3>
        <p>${esc(e.desc)}</p>
        <button class="btn ${e.ok ? "btn-main" : "btn-ghost"}" type="button" data-ep="${e.n}">${e.ok ? "شاهد الحلقة" : "قريباً"}</button>
      </div>
    </article>`).join("");

  /* ---------- التطبيقات العملية ---------- */
  $("#appsGrid").innerHTML = S.apps.map((a, i) => {
    const ok = a.available && a.link;
    return `<article class="app reveal">
      <div class="app-media">${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">` : `<svg viewBox="0 0 320 180" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#EFE6D4"/><rect x="118" y="30" width="84" height="120" rx="16" fill="none" stroke="#0E3B43" stroke-width="3"/><path d="M146 84l-12 10 12 10M174 84l12 10-12 10" fill="none" stroke="#A9843E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
        ${ok ? "" : '<span class="ep-soon">قريباً</span>'}</div>
      <div class="ep-body">
        <span class="ep-kicker">تطبيق عملي ${i + 1}</span>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
        ${ok ? `<a class="btn btn-main" href="${esc(a.link)}" target="_blank" rel="noopener">شاهد التطبيق</a>` : '<span class="btn btn-ghost is-off" aria-disabled="true">قريباً</span>'}
      </div>
    </article>`;
  }).join("");

  /* ---------- نافذة المشاهدة ---------- */
  const dlg = $("#epDlg"), stage = $("#epStage");
  let cur = 0;
  const yt = u => { const m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : ""; };
  const player = e => {
    if (e.ok && e.video) {
      const id = yt(e.video);
      if (id) return `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${esc(e.title)}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
      return `<video src="${esc(e.video)}" controls playsinline preload="metadata"${e.thumb ? ` poster="${esc(e.thumb)}"` : ""}></video>`;
    }
    return `<div class="ep-wait">${thumb(e)}<div><b>${e.ok ? "شاهد الحلقة على المنصة" : "الحلقة قريباً"}</b><span>${e.ok ? "اضغط الزر بالأسفل لفتحها" : "ستتوفر هذه الحلقة للمشاهدة هنا قريباً"}</span></div></div>`;
  };
  const show = n => {
    const e = eps[n - 1]; if (!e) return;
    cur = n;
    stage.className = "ep-stage" + (e.ok && e.video && !yt(e.video) ? " is-video" : "");
    stage.innerHTML = player(e);
    $("#epDlgNum").textContent = `الحلقة ${e.n} من ${total}`;
    $("#epDlgTitle").textContent = e.title;
    $("#epDlgDesc").textContent = e.desc;
    const ext = $("#epExt");
    ext.hidden = !(e.ok && !e.video && e.link);
    if (!ext.hidden) { ext.href = e.link; ext.textContent = e.linkLabel || "شاهد الحلقة"; }
    $("#epPrev").disabled = n <= 1;
    $("#epNext").disabled = n >= total;
    history.replaceState(null, "", "#ep-" + n);
    if (!dlg.open) dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
    stage.querySelector("video")?.play().catch(() => {});
  };
  const close = () => {
    stage.innerHTML = "";
    dlg.close ? dlg.close() : dlg.removeAttribute("open");
    history.replaceState(null, "", location.pathname + "#episodes");
  };
  document.addEventListener("click", e => { const b = e.target.closest("[data-ep]"); if (b) show(+b.dataset.ep); });
  $("#epPrev").addEventListener("click", () => show(cur - 1));
  $("#epNext").addEventListener("click", () => show(cur + 1));
  $("#epClose").addEventListener("click", close);
  dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" && cur < total) show(cur + 1);   // RTL: اليسار = التالي
    if (e.key === "ArrowRight" && cur > 1) show(cur - 1);
  });
  $("#epCopy").addEventListener("click", async ev => {
    const b = ev.currentTarget, url = location.origin + location.pathname + "#ep-" + cur;
    try { await navigator.clipboard.writeText(url); b.textContent = "تم نسخ الرابط ✓"; }
    catch { b.textContent = url; }
    setTimeout(() => b.textContent = "نسخ رابط الحلقة", 2200);
  });

  // فتح حلقة مباشرة من الرابط: claude.html#ep-3
  const fromHash = () => { const m = location.hash.match(/^#ep-(\d+)$/); if (m) show(+m[1]); };
  addEventListener("hashchange", fromHash);
  fromHash();

  /* ---------- ظهور ناعم ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .1 }) : null;
  document.querySelectorAll("#epGrid .reveal, #appsGrid .reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));
}
