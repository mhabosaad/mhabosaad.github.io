/* صفحة سلسلة «تعليم Claude» — العرض فقط.
   لتعديل المحتوى والروابط: assets/js/claude-series.js */
{
  const S = window.CLAUDE_SERIES, cfg = window.SITE_CONFIG;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ordinals = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة", "التاسعة", "العاشرة", "الحادية عشرة", "الثانية عشرة"];
  const pad = n => String(n).padStart(2, "0");
  const ytId = u => { const m = String(u || "").match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : ""; };

  // قائمتان: الحلقات والتطبيقات العملية — لكل عنصر مفتاح في الرابط (#ep-3 أو #app-1)
  const prep = (list, kind) => list.map((e, i) => {
    const yt = ytId(e.video);
    return { ...e, kind, n: i + 1, key: `${kind}-${i + 1}`, yt, ok: !!e.available && !!(e.video || e.link),
      thumbSrc: e.thumb || (yt ? `https://i.ytimg.com/vi/${yt}/oar2.jpg` : "") };
  });
  const eps = prep(S.episodes, "ep"), apps = prep(S.apps || [], "app");
  const groups = { ep: eps, app: apps };
  const total = eps.length, ready = eps.filter(e => e.ok).length;
  const label = it => it.kind === "ep" ? `الحلقة ${it.n}` : `التطبيق العملي ${it.n}`;
  const counter = it => it.kind === "ep" ? `الحلقة ${it.n} من ${total}` : `التطبيق العملي ${it.n} من ${apps.length}`;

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

  /* ---------- الصور المصغرة (مع بديل مصمم عند عدم توفرها) ---------- */
  const art = (txt, light) => `<svg class="ph" viewBox="0 0 180 320" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="180" height="320" fill="${light ? "#EFE6D4" : "#0E3B43"}"/><circle cx="170" cy="10" r="110" fill="${light ? "#E4D9C3" : "#145560"}"/>
      <circle cx="10" cy="320" r="80" fill="none" stroke="#D4B278" stroke-opacity=".45"/>
      <text x="90" y="180" fill="${light ? "#A9843E" : "#D4B278"}" font-family="Alexandria, sans-serif" font-weight="700" font-size="64" text-anchor="middle">${txt}</text>
    </svg>`;
  const thumb = it => it.thumbSrc
    ? `<img src="${esc(it.thumbSrc)}" alt="${esc(label(it))}: ${esc(it.title)}" loading="lazy" data-fb="${it.kind === "ep" ? pad(it.n) : "0" + it.n}" data-light="${it.kind === "app" ? 1 : ""}">`
    : art(it.kind === "ep" ? pad(it.n) : "0" + it.n, it.kind === "app");
  // صورة مفقودة: 404، أو صورة YouTube الرمادية الافتراضية (120×90)
  const fixThumb = img => { if (!img.dataset.done) { img.dataset.done = 1; img.insertAdjacentHTML("afterend", art(img.dataset.fb, !!img.dataset.light)); img.remove(); } };
  document.addEventListener("error", e => { if (e.target.matches?.("img[data-fb]")) fixThumb(e.target); }, true);
  document.addEventListener("load", e => { const t = e.target; if (t.matches?.("img[data-fb]") && t.naturalWidth && t.naturalWidth <= 120) fixThumb(t); }, true);

  const play = '<span class="ep-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>';

  /* ---------- بطاقات الحلقات ---------- */
  $("#epGrid").innerHTML = eps.map(e => `
    <article class="ep reveal" id="${e.key}">
      <button class="ep-media" type="button" data-open="${e.key}" aria-label="${e.ok ? "شاهد" : "تفاصيل"} الحلقة ${e.n}: ${esc(e.title)}">
        ${thumb(e)}
        <span class="ep-num">الحلقة ${pad(e.n)}</span>
        ${e.ok ? play : '<span class="ep-soon">قريباً</span>'}
      </button>
      <div class="ep-body">
        <span class="ep-kicker">الحلقة ${ordinals[e.n - 1] || e.n}</span>
        <h3>${esc(e.title)}</h3>
        <p>${esc(e.desc)}</p>
        <button class="btn ${e.ok ? "btn-main" : "btn-ghost"}" type="button" data-open="${e.key}">${e.ok ? "شاهد الحلقة" : "قريباً"}</button>
      </div>
    </article>`).join("");

  /* ---------- بطاقات التطبيقات العملية ---------- */
  $("#appsGrid").innerHTML = apps.map(a => `
    <article class="app reveal" id="${a.key}">
      <button class="ep-media" type="button" data-open="${a.key}" aria-label="${a.ok ? "شاهد" : "تفاصيل"} ${esc(a.title)}">
        ${thumb(a)}
        ${a.ok ? play : '<span class="ep-soon">قريباً</span>'}
      </button>
      <div class="ep-body">
        <span class="app-tag">تطبيق عملي ${pad(a.n)}</span>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
        <button class="btn ${a.ok ? "btn-gold" : "btn-ghost"}" type="button" data-open="${a.key}">${a.ok ? "شاهد التطبيق" : "قريباً"}</button>
      </div>
    </article>`).join("");

  /* ---------- مشغل YouTube (IFrame API) ---------- */
  let ytReady = null, player = null, playerFailed = false;
  const loadYT = () => ytReady || (ytReady = new Promise(res => {
    if (window.YT?.Player) return res(true);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); res(true); };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => res(false);
    document.head.appendChild(s);
    setTimeout(() => res(!!window.YT?.Player), 8000);
  }));

  const dlg = $("#epDlg"), stage = $("#epStage"), endBox = $("#epEnd"), errBox = $("#epErr");
  let cur = null, timer = null;

  const clearEnd = () => { clearInterval(timer); timer = null; endBox.hidden = true; };
  const nextOf = it => groups[it.kind][it.n] || null;          // العنصر التالي في نفس المجموعة
  const prevOf = it => groups[it.kind][it.n - 2] || null;

  const showEnd = () => {
    const nx = cur && nextOf(cur);
    if (!nx || !nx.ok) { $("#epEndTitle").textContent = cur.kind === "ep" ? "أنهيت السلسلة 🎉" : "انتهى التطبيق"; $("#epEndNext").hidden = true; $("#epEndCount").textContent = ""; endBox.hidden = false; return; }
    $("#epEndTitle").textContent = `التالي: ${label(nx)}`;
    $("#epEndNext").hidden = false;
    let left = 6;
    $("#epEndCount").textContent = `تبدأ تلقائياً خلال ${left} ثوانٍ`;
    endBox.hidden = false;
    timer = setInterval(() => {
      left--;
      if (left <= 0) { clearEnd(); open(nx.key); }
      else $("#epEndCount").textContent = `تبدأ تلقائياً خلال ${left} ثوانٍ`;
    }, 1000);
  };
  const showErr = () => {
    errBox.hidden = false;
    $("#epErrLink").href = cur.yt ? `https://www.youtube.com/shorts/${cur.yt}` : cur.video;
  };

  const plainIframe = it => {
    stage.querySelector(".ep-frame").innerHTML = `<iframe src="https://www.youtube.com/embed/${it.yt}?playsinline=1&rel=0&autoplay=1" title="${esc(it.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  };

  const mountMedia = async it => {
    const frame = stage.querySelector(".ep-frame");
    errBox.hidden = true; clearEnd();
    stage.classList.toggle("is-wait", !it.ok);
    if (!it.ok) { player?.stopVideo?.(); frame.innerHTML = `<div class="ep-wait">${thumb(it)}<div><b>قريباً</b><span>ستتوفر للمشاهدة هنا قريباً</span></div></div>`; player = null; return; }
    if (it.yt) {
      if (player && player.loadVideoById && frame.querySelector("iframe")) { player.loadVideoById(it.yt); return; }
      frame.innerHTML = '<div id="ytHost"></div>';
      const ok = !playerFailed && await loadYT();
      if (cur !== it) return;                                  // المستخدم انتقل لعنصر آخر أثناء التحميل
      if (!ok) { playerFailed = true; plainIframe(it); return; }
      player = new YT.Player("ytHost", {
        host: "https://www.youtube.com", videoId: it.yt,
        playerVars: { playsinline: 1, rel: 0, autoplay: 1, modestbranding: 1 },
        events: {
          onStateChange: e => { if (e.data === 0) showEnd(); if (e.data === 1) clearEnd(); },
          onError: showErr
        }
      });
      return;
    }
    player = null;
    if (it.video) { frame.innerHTML = `<video src="${esc(it.video)}" controls playsinline autoplay${it.thumb ? ` poster="${esc(it.thumb)}"` : ""}></video>`; frame.querySelector("video").addEventListener("ended", showEnd); return; }
    frame.innerHTML = `<div class="ep-wait">${thumb(it)}<div><b>شاهد على المنصة</b><a class="btn btn-gold" href="${esc(it.link)}" target="_blank" rel="noopener">${esc(it.linkLabel || "فتح الفيديو")}</a></div></div>`;
  };

  const find = key => { const [k, n] = String(key).split("-"); return groups[k]?.[+n - 1] || null; };
  const open = key => {
    const it = find(key); if (!it) return;
    cur = it;
    $("#epDlgNum").textContent = counter(it);
    $("#epDlgTitle").textContent = it.title;
    $("#epDlgDesc").textContent = it.desc;
    const p = prevOf(it), n = nextOf(it);
    $("#epPrev").disabled = !p; $("#epNext").disabled = !n;
    $("#epPrevTxt").textContent = it.kind === "ep" ? "الحلقة السابقة" : "السابق";
    $("#epNextTxt").textContent = it.kind === "ep" ? "الحلقة التالية" : "التالي";
    $("#epBack").textContent = it.kind === "ep" ? "قائمة الحلقات" : "التطبيقات العملية";
    history.replaceState(null, "", "#" + it.key);
    if (!dlg.open) dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
    mountMedia(it);
  };
  const close = () => {
    clearEnd();
    try { player?.destroy?.(); } catch {}
    player = null;
    stage.querySelector(".ep-frame").innerHTML = "";
    dlg.close ? dlg.close() : dlg.removeAttribute("open");
    const back = cur?.kind === "app" ? "practice" : "episodes";
    history.replaceState(null, "", location.pathname + "#" + back);
    document.getElementById(cur?.key)?.scrollIntoView({ block: "center" });
  };

  document.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open); });
  $("#epPrev").addEventListener("click", () => { const p = prevOf(cur); if (p) open(p.key); });
  $("#epNext").addEventListener("click", () => { const n = nextOf(cur); if (n) open(n.key); });
  $("#epEndNext").addEventListener("click", () => { const n = nextOf(cur); clearEnd(); if (n) open(n.key); });
  $("#epEndStay").addEventListener("click", clearEnd);
  $("#epClose").addEventListener("click", close);
  $("#epBack").addEventListener("click", close);
  dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.addEventListener("keydown", e => {
    if (e.target.closest("iframe")) return;
    if (e.key === "ArrowLeft" && nextOf(cur)) open(nextOf(cur).key);   // RTL: اليسار = التالي
    if (e.key === "ArrowRight" && prevOf(cur)) open(prevOf(cur).key);
  });
  $("#epCopy").addEventListener("click", async ev => {
    const b = ev.currentTarget, url = location.origin + location.pathname + "#" + cur.key;
    try { await navigator.clipboard.writeText(url); b.textContent = "تم نسخ الرابط ✓"; }
    catch { b.textContent = url; }
    setTimeout(() => b.textContent = "نسخ رابط المشاهدة", 2200);
  });

  // فتح مباشر من الرابط: claude.html#ep-3 أو claude.html#app-1
  const fromHash = () => { const m = location.hash.match(/^#((?:ep|app)-\d+)$/); if (m) open(m[1]); };
  addEventListener("hashchange", fromHash);
  fromHash();

  /* ---------- ظهور ناعم ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .1 }) : null;
  document.querySelectorAll("#epGrid .reveal, #appsGrid .reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));
}
