/* MHABOSAAD — منطق الموقع
   لا حاجة لتعديل هذا الملف لتغيير البيانات: عدّل assets/js/config.js فقط. */
{
  const cfg = window.SITE_CONFIG, I = window.ICONS, B = cfg.brand, C = cfg.contact;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;

  /* ---------- الروابط القديمة لأقسام انتقلت من الرئيسية إلى صفحاتها ---------- */
  const moved = { "#arar": "snapchat-ads-arar.html", "#packages": "snapchat-ads-arar.html#packages", "#reviews": "reviews.html" };
  const goMoved = () => { if ($(".hero") && moved[location.hash]) location.replace(moved[location.hash]); };
  goMoved(); addEventListener("hashchange", goMoved);

  /* ---------- بيانات التواصل (مصدر واحد) ---------- */
  const digits = C.phone.replace(/\D/g, "");
  const waLink = text => `https://wa.me/${digits}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  const channels = [
    { k: "whatsapp", name: "واتساب", sub: C.phoneDisplay, href: waLink(C.whatsappGreeting), ext: true, ltr: true },
    { k: "phone", name: "اتصال مباشر", sub: C.phoneDisplay, href: `tel:${C.phone}`, ltr: true },
    { k: "snapchat", name: "سناب شات", sub: C.snapchatHandle || "تابعني على سناب شات", href: C.snapchat, ext: true, ltr: !!C.snapchatHandle },
    { k: "tiktok", name: "تيك توك", sub: C.tiktokHandle || "تابعني على تيك توك", href: C.tiktok, ext: true, ltr: !!C.tiktokHandle },
    { k: "instagram", name: "إنستغرام", sub: C.instagramHandle || "تابعني على إنستغرام", href: C.instagram, ext: true, ltr: !!C.instagramHandle },
    { k: "youtube", name: "يوتيوب", sub: C.youtubeHandle || "تابعني على يوتيوب", href: C.youtube, ext: true, ltr: !!C.youtubeHandle }
  ].filter(c => c.href && !/^tel:$/.test(c.href));
  const extAttr = c => c.ext ? ' target="_blank" rel="noopener"' : "";
  const chip = c => `<a class="chip" data-k="${c.k}" href="${esc(c.href)}"${extAttr(c)} aria-label="${esc(c.name)}">${icon(c.k)}</a>`;
  const fill = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };

  // العلامة
  $$("[data-brand]").forEach(el => el.textContent = B[el.dataset.brand]);
  if (B.logo) ["logoMark", "logoMark2"].forEach(id => $("#" + id).innerHTML = `<img src="${esc(B.logo)}" alt="شعار ${esc(B.name)}">`);

  // الأماكن التي تستخدم بيانات التواصل
  fill("#footSocial", channels.map(chip).join(""));
  fill("#mainBtns",
    `<a class="btn btn-call" href="tel:${esc(C.phone)}">${icon("phone")} اتصال مباشر</a>` +
    `<a class="btn btn-wa" href="${esc(waLink(C.whatsappGreeting))}" target="_blank" rel="noopener">${icon("whatsapp")} راسلني واتساب</a>`);
  // الرئيسية: واتساب زر أساسي، وبقية الوسائل أيقونات متساوية
  fill("#waBtn", `<a class="btn btn-wa" href="${esc(waLink(C.whatsappGreeting))}" target="_blank" rel="noopener">${icon("whatsapp")} راسلني على واتساب</a>`);
  fill("#channels", channels.filter(c => c.k !== "whatsapp").map(c =>
    `<a class="channel" href="${esc(c.href)}"${extAttr(c)}><span class="chip">${icon(c.k)}</span>${esc(c.name)}</a>`).join(""));
  fill("#fabMenu", channels.map(c => `<a href="${esc(c.href)}"${extAttr(c)}><span class="chip" data-k="${c.k}">${icon(c.k)}</span>${esc(c.name)}</a>`).join(""));

  /* ---------- القائمة وزر الجوال ---------- */
  const menuBtn = $("#menuBtn"), nav = $("#nav");
  const setMenu = open => { nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); menuBtn.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة"); };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $$("#nav a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", e => { if (!e.target.closest(".top")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });

  // الرئيسية: تمييز القسم الحالي في القائمة
  if ($(".hero")) {
    const spots = $$("#nav a").map(a => ({ a, el: $(a.getAttribute("href")) })).filter(x => x.el);
    const mark = () => {
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const now = end ? spots[spots.length - 1] : spots.filter(x => x.el.getBoundingClientRect().top <= innerHeight * .35).pop() || spots[0];
      spots.forEach(x => x === now ? x.a.setAttribute("aria-current", "true") : x.a.removeAttribute("aria-current"));
    };
    addEventListener("scroll", mark, { passive: true }); addEventListener("resize", mark); mark();
  }

  const fab = $("#fab"), fabBtn = $("#fabBtn");
  fabBtn.addEventListener("click", e => {
    e.stopPropagation();
    fabBtn.setAttribute("aria-expanded", fab.classList.toggle("open"));
  });
  document.addEventListener("click", e => { if (!fab.contains(e.target)) { fab.classList.remove("open"); fabBtn.setAttribute("aria-expanded", false); } });
  // الزر العائم يختفي حين تكون الأزرار نفسها ظاهرة (الواجهة، قسم التواصل، التذييل)
  if ("IntersectionObserver" in window) {
    const seen = new Set();
    const fo = new IntersectionObserver(es => { es.forEach(x => x.isIntersecting ? seen.add(x.target) : seen.delete(x.target)); fab.classList.toggle("off", seen.size > 0); });
    [".hero", "#contact", ".foot"].forEach(q => { const el = $(q); if (el) fo.observe(el); });
  }

  /* ---------- الخدمات ---------- */
  const svcIcons = {
    motion: '<svg viewBox="0 0 32 32"><rect x="3" y="7" width="26" height="18" rx="5"/><path d="M13 12.5v7l6-3.5z" fill="currentColor"/><path d="M8 29h16"/></svg>',
    support: '<svg viewBox="0 0 32 32"><path d="M20.5 5.5a6.5 6.5 0 0 0-8.3 8.3L4.5 21.5a2.8 2.8 0 0 0 4 4l7.7-7.7a6.5 6.5 0 0 0 8.3-8.3l-3.9 3.9-3.6-.4-.4-3.6z"/></svg>',
    lens: '<svg viewBox="0 0 32 32"><path d="M10 5H7a2 2 0 0 0-2 2v3M22 5h3a2 2 0 0 1 2 2v3M10 27H7a2 2 0 0 1-2-2v-3M22 27h3a2 2 0 0 0 2-2v-3"/><circle cx="16" cy="16" r="6"/><circle cx="16" cy="16" r="1.6" fill="currentColor"/></svg>',
    design: '<svg viewBox="0 0 32 32"><path d="M16 4a12 12 0 1 0 0 24c1.7 0 2.6-1.2 2.6-2.5 0-.7-.3-1.3-.7-1.8-.4-.5-.7-1.1-.7-1.8 0-1.4 1.1-2.5 2.5-2.5h2.6A5.7 5.7 0 0 0 28 13.7C28 8.3 22.6 4 16 4z"/><circle cx="10" cy="14" r="1.6" fill="currentColor"/><circle cx="14" cy="9.5" r="1.6" fill="currentColor"/><circle cx="20" cy="9.5" r="1.6" fill="currentColor"/></svg>',
    learn: '<svg viewBox="0 0 32 32"><path d="M3 12l13-6 13 6-13 6z"/><path d="M9 15v6c0 2 3.1 4 7 4s7-2 7-4v-6"/><path d="M29 12v7"/></svg>',
    voice: '<svg viewBox="0 0 32 32"><path d="M4 13v6M9 9v14M14 5v22M19 10v12M24 7v18M28 13v6"/></svg>',
    promo: '<svg viewBox="0 0 32 32"><path d="M5 13v6h4l11 6V7L9 13z"/><path d="M10 19l2 7h3l-1.6-5.2"/><path d="M24 12.5a5 5 0 0 1 0 7M27 9.5a9.4 9.4 0 0 1 0 13"/></svg>'
  };
  // كل خدمة صف واحد قابل للضغط: يفتح صفحتها إن وُجدت، أو نموذج الطلب
  const goIco = '<span class="svc-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></span>';
  fill("#svcGrid", cfg.services.map(s => {
    const body = `<span class="svc-ico" aria-hidden="true">${svcIcons[s.icon] || ""}</span><span class="svc-t">${esc(s.title)}</span><span class="svc-d">${esc(s.desc)}</span>${goIco}`;
    return s.link || s.page
      ? `<a class="svc" href="${esc(s.link || s.page)}">${body}</a>`
      : `<button class="svc" type="button" aria-haspopup="dialog" data-req="${esc(s.id)}">${body}</button>`;
  }).join(""));

  /* ---------- باقات الترويج ---------- */
  const num = n => Number(n).toLocaleString("en-US");
  const pkgText = p => `${p.name}: ${num(p.views)} مشاهدة مستهدفة، ${num(p.price)} ريال، ${p.days} أيام`;
  const offerOf = s => s.offer && s.offer.enabled ? s.offer : null;
  const gift = '<span aria-hidden="true">🎁</span>';
  if (!cfg.services.some(offerOf)) { fill("#offerPill", ""); fill("#offerBox", ""); }
  cfg.services.filter(offerOf).forEach(s => {
    const o = s.offer;
    fill("#offerPill", `<a class="offer-pill" href="#packages">${gift} ${esc(o.short)} مع كل باقة</a>`);
    fill("#offerBox", `
    <div class="offer reveal">
      <span class="offer-gift" aria-hidden="true">🎁</span>
      <div class="offer-text">
        <h3>${esc(o.title)}</h3>
        <ul>${o.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        ${o.note ? `<p class="offer-note">${esc(o.note)}</p>` : ""}
      </div>
      <button class="btn offer-btn" type="button" data-req="${esc(s.id)}">اطلب واحصل على الهدية</button>
    </div>`);
  });
  cfg.services.filter(s => s.packages).forEach(s => fill("#pkgGrid", s.packages.map(p => `
    <article class="pkg reveal">
      <div class="pkg-top"><h3>${esc(p.name)}</h3>${offerOf(s) ? `<span class="pkg-badge">${gift} ${esc(s.offer.badge)}</span>` : ""}</div>
      <p class="pkg-price"><b>${num(p.price)}</b> ريال</p>
      <p class="pkg-views"><b>${num(p.views)}</b> مشاهدة إعلانية مستهدفة</p>
      ${offerOf(s) ? `<p class="pkg-gift">${gift} ${esc(s.offer.short)}</p>` : ""}
      <ul><li>المدة: ${p.days} أيام</li><li>المعدل المستهدف: ${num(p.views / p.days)} يومياً</li><li>الاستهداف: مدينة عرعر</li></ul>
      <p class="pkg-note">${esc(p.note)}</p>
      <button class="btn btn-main" type="button" data-req="${esc(s.id)}" data-pkg="${esc(pkgText(p))}" aria-label="اطلب الخدمة الآن: ${esc(p.name)}">اطلب الخدمة الآن</button>
    </article>`).join("")));

  /* ---------- نماذج الطلب ---------- */
  const field = (sid, f) => {
    const id = `${sid}-${f.id}`, req = f.required ? " required" : "";
    const lab = `${esc(f.label)}${f.required ? "" : ' <span class="opt">(اختياري)</span>'}`;
    const err = `<p class="err">هذا الحقل مطلوب</p>`;
    if (f.type === "textarea") return `<div class="f"><label for="${id}">${lab}</label><textarea id="${id}" name="${f.id}"${req} placeholder="${esc(f.placeholder || "")}"></textarea>${err}</div>`;
    if (f.type === "select") return `<div class="f"><label for="${id}">${lab}</label><select id="${id}" name="${f.id}"${req}><option value="">اختر…</option>${f.options.map(o => `<option>${esc(o)}</option>`).join("")}</select>${err}</div>`;
    if (f.type === "radio") return `<div class="f"><fieldset><legend>${lab}</legend><div class="radios">${f.options.map((o, i) => `<label><input type="radio" id="${id}-${i}" name="${id}" value="${esc(o)}">${esc(o)}</label>`).join("")}</div></fieldset></div>`;
    return `<div class="f"><label for="${id}">${lab}</label><input type="${f.type || "text"}" id="${id}" name="${f.id}"${req} placeholder="${esc(f.placeholder || "")}" ${f.attrs || ""}>${err}</div>`;
  };
  const common = s => ({
    head: [
      { id: "name", label: s.nameLabel || "الاسم", type: "text", required: true, attrs: 'autocomplete="name"' },
      { id: "phone", label: "رقم الجوال", type: "tel", required: true, placeholder: "05XXXXXXXX", attrs: 'autocomplete="tel" inputmode="tel" dir="ltr"' },
      { id: "email", label: "البريد الإلكتروني", type: "email", attrs: 'autocomplete="email" dir="ltr"' }
    ].filter(f => !(s.noEmail && f.id === "email")),
    desc: { id: "desc", label: s.descLabel || "وصف الطلب", type: "textarea", required: s.descRequired !== false }
  });
  $("#forms").innerHTML = cfg.services.filter(s => !s.link).map(s => {
    const c = common(s);
    return `<form class="req" id="form-${s.id}" data-sid="${s.id}" novalidate>
      ${c.head.map(f => field(s.id, f)).join("")}
      ${s.fields.map(f => field(s.id, f)).join("")}
      ${field(s.id, c.desc)}
      <div class="f"><label for="${s.id}-file">${esc(s.fileLabel || "صورة أو ملف")} <span class="opt">(اختياري)</span></label>
        <input type="file" id="${s.id}-file" accept="image/*,video/*${s.filePreview ? "" : ",.pdf,.zip"}">
        <p class="hint">لا يُرفع الملف إلى الموقع؛ سنذكّرك بإرفاقه داخل محادثة واتساب بعد فتحها.</p>${s.filePreview ? `<div class="f-prev" id="${s.id}-prev" hidden></div>` : ""}</div>
      ${s.packages ? field(s.id, { id: "pkg", label: "الباقة المطلوبة", type: "select", required: true, options: s.packages.map(pkgText) }) : ""}
      ${offerOf(s) ? `<div class="gift-box">
        <p class="gift-h">${gift} هديتك: ${esc(s.offer.short)}</p>
        <p class="gift-p">${esc(s.offer.formText)}</p>
        <div class="f"><label for="${s.id}-logo">شعار النشاط <span class="opt">(اختياري)</span></label>
          <input type="file" id="${s.id}-logo" accept="image/*,.pdf"><div class="f-prev" id="${s.id}-logo-prev" hidden></div></div>
        <div class="f"><label for="${s.id}-photos">صور النشاط أو المنتجات <span class="opt">(اختياري، يمكنك اختيار أكثر من صورة)</span></label>
          <input type="file" id="${s.id}-photos" accept="image/*" multiple><div class="f-prev" id="${s.id}-photos-prev" hidden></div></div>
        ${field(s.id, { id: "giftInfo", label: "معلومات تريد ظهورها في الفيديو", type: "textarea", placeholder: "مثال: اسم النشاط، العرض أو السعر، الموقع، رقم التواصل" })}
        <p class="hint">ترسل الشعار والصور بنفسك داخل محادثة واتساب بعد فتحها، وسنذكّرك بأسمائها.</p>
      </div>` : ""}
      ${s.terms ? `<div class="f"><label class="check"><input type="checkbox" id="${s.id}-terms" required><span>${esc(s.terms.label)}</span></label><p class="err"></p><a class="terms-link" href="${esc(s.terms.link)}" target="_blank" rel="noopener">اقرأ الشروط</a></div>` : ""}
      <button class="btn btn-main" type="submit">${icon("whatsapp")} تجهيز الطلب وإرساله عبر واتساب</button>
      <p class="hint" style="text-align:center;margin:0">لا نطلب أي كلمات مرور أو بيانات دخول.</p>
    </form>`;
  }).join("");

  const dlg = $("#dlg"), done = $("#done");
  let current = null, lastMsg = "";
  const openReq = sid => {
    const s = cfg.services.find(x => x.id === sid); if (!s) return;
    current = s;
    $("#dlgTitle").textContent = s.title;
    $("#dlgIco").innerHTML = svcIcons[s.icon] || "";
    $$(".req[data-sid]").forEach(f => f.classList.toggle("on", f.dataset.sid === sid));
    done.classList.remove("on");
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    dlg.scrollTop = 0;
  };
  const closeDlg = () => dlg.close ? dlg.close() : dlg.removeAttribute("open");
  document.addEventListener("click", e => { const b = e.target.closest("[data-req]"); if (!b) return;
    openReq(b.dataset.req);
    const sel = b.dataset.pkg && $(`#${b.dataset.req}-pkg`);
    if (sel) { sel.value = b.dataset.pkg; sel.closest(".f").classList.remove("bad"); }
  });
  $("#dlgClose").addEventListener("click", closeDlg);
  dlg.addEventListener("click", e => { if (e.target === dlg) closeDlg(); });

  const validPhone = v => { const d = v.replace(/[٠-٩]/g, x => "٠١٢٣٤٥٦٧٨٩".indexOf(x)).replace(/[\s\-()]/g, ""); return /^(\+|00)?\d{9,15}$/.test(d); };

  $$(".req[data-sid]").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    const s = cfg.services.find(x => x.id === form.dataset.sid);
    let firstBad = null;
    $$(".f", form).forEach(box => {
      const el = $("input:not([type=radio]):not([type=file]),select,textarea", box);
      if (!el) return;
      const er = $(".err", box); if (er) er.textContent = "هذا الحقل مطلوب";
      let bad = el.required && !el.value.trim();
      if (el.type === "checkbox") { bad = el.required && !el.checked; if (er) er.textContent = "يلزم الموافقة على الشروط"; }
      if (!bad && el.type === "tel" && el.value.trim() && !validPhone(el.value)) { bad = true; $(".err", box).textContent = "اكتب رقم جوال صحيح"; }
      if (!bad && el.type === "email" && el.value.trim() && !/^\S+@\S+\.\S+$/.test(el.value)) { bad = true; $(".err", box).textContent = "اكتب بريداً صحيحاً"; }
      box.classList.toggle("bad", bad);
      if (bad && !firstBad) firstBad = el;
    });
    if (firstBad) { firstBad.focus(); return; }

    const val = id => {
      const radio = $(`input[name="${s.id}-${id}"]:checked`, form);
      if (radio) return radio.value;
      const el = $(`#${s.id}-${id}`, form);
      return el ? el.value.trim() : "";
    };
    const lines = [
      `السلام عليكم، طلب خدمة جديد من موقع ${B.name}`,
      ``,
      `• الخدمة: ${s.title}`,
      `• الاسم: ${val("name")}`,
      `• الجوال: ${val("phone")}`
    ];
    if (val("email")) lines.push(`• البريد: ${val("email")}`);
    s.fields.forEach(f => { const v = val(f.id); if (v) lines.push(`• ${f.label}: ${v}`); });
    if (val("desc")) lines.push(`• ${s.descLabel || "وصف الطلب"}: ${val("desc")}`);
    if (s.packages) lines.push(`• الباقة المطلوبة: ${val("pkg")}`);
    if (offerOf(s)) {
      lines.push(`• الهدية: فيديو موشن جرافيك إعلاني واحد مجاناً`);
      if (val("giftInfo")) lines.push(`• معلومات الفيديو: ${val("giftInfo")}`);
    }
    if (s.terms) lines.push(`• شروط الخدمة: موافق عليها`);
    const file = $(`#${s.id}-file`, form).files[0];
    if (file) lines.push(`• مرفق: سأرسل الملف (${file.name}) في هذه المحادثة`);
    // ملفات فيديو الهدية (الشعار والصور)
    const picked = id => [...($(`#${s.id}-${id}`, form)?.files || [])].map(x => x.name);
    const logo = picked("logo"), photos = picked("photos");
    if (logo.length) lines.push(`• شعار النشاط: سأرسله في هذه المحادثة (${logo[0]})`);
    if (photos.length) lines.push(`• صور النشاط: سأرسلها في هذه المحادثة (العدد ${photos.length}: ${photos.join("، ")})`);
    const names = [...(file ? [file.name] : []), ...logo, ...photos];
    lastMsg = lines.join("\n");

    $("#waSend").href = waLink(lastMsg);
    const note = $("#fileNote");
    note.hidden = !names.length;
    if (names.length > 1) note.textContent = `بعد فتح واتساب، أرفق هذه الملفات داخل المحادثة: ${names.map(x => `«${x}»`).join("، ")}`;
    else if (names.length) note.textContent = `بعد فتح واتساب، أرفق الملف «${names[0]}» داخل المحادثة.`;
    $("#doneSeal").innerHTML = icon("whatsapp");
    form.classList.remove("on");
    done.classList.add("on");
    dlg.scrollTop = 0;
  }));
  $$(".req input,.req select,.req textarea").forEach(el => el.addEventListener("input", () => el.closest(".f")?.classList.remove("bad")));

  // معاينة الملفات على جهاز العميل فقط (لا يُرفع شيء إلى الموقع)
  const preview = (form, inp, box, kinds, wrongMsg) => {
    if (!inp || !box) return;
    let urls = [];
    const clear = () => { urls.forEach(u => URL.revokeObjectURL(u)); urls = []; box.replaceChildren(); box.hidden = true; };
    const kindOf = f => f.type.startsWith("image/") ? "img" : f.type.startsWith("video/") ? "video" : f.type === "application/pdf" ? "pdf" : "";
    inp.addEventListener("change", () => {
      clear();
      const files = [...inp.files]; if (!files.length) return;
      const cap = document.createElement("p");
      if (files.some(f => !kinds.includes(kindOf(f)))) { inp.value = ""; cap.textContent = wrongMsg; box.append(cap); box.hidden = false; return; }
      box.classList.toggle("many", files.length > 1);
      files.forEach(f => {
        const kind = kindOf(f); if (kind === "pdf") return;
        const el = document.createElement(kind), url = URL.createObjectURL(f);
        urls.push(url);
        if (kind === "video") { el.controls = true; el.playsInline = true; el.muted = true; } else el.alt = `معاينة ${f.name}`;
        el.src = url; box.append(el);
      });
      const mb = (files.reduce((a, f) => a + f.size, 0) / 1048576).toFixed(1);
      cap.textContent = files.length > 1 ? `${files.length} صور (${mb} MB)` : `${files[0].name} (${mb} MB)`;
      box.append(cap); box.hidden = false;
    });
    form.addEventListener("reset", clear);
  };
  cfg.services.filter(s => s.filePreview).forEach(s => {
    const f = $(`#form-${s.id}`), go = (id, box, kinds, msg) => preview(f, $(`#${s.id}-${id}`), $(`#${s.id}-${box}`), kinds, msg);
    go("file", "prev", ["img", "video"], "اختر صورة أو فيديو فقط.");
    go("logo", "logo-prev", ["img", "pdf"], "اختر صورة أو ملف PDF فقط.");
    go("photos", "photos-prev", ["img"], "اختر صوراً فقط.");
  });

  $("#editReq").addEventListener("click", () => { done.classList.remove("on"); $(`#form-${current.id}`).classList.add("on"); });
  $("#waSend").addEventListener("click", () => setTimeout(() => {
    const f = $(`#form-${current.id}`); f.reset(); $$(".f", f).forEach(b => b.classList.remove("bad"));
  }, 400));
  $("#copyMsg").addEventListener("click", async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(lastMsg); b.textContent = "تم النسخ ✓"; }
    catch { b.textContent = "تعذّر النسخ"; }
    setTimeout(() => b.textContent = "نسخ تفاصيل الطلب", 2000);
  });

  if ($("#workGrid")) {
  /* ---------- معرض الأعمال ---------- */
  const cats = { all: "الكل", motion: "موشن جرافيك", explainer: "فيديوهات تعريفية", design: "تصاميم إعلانية", lens: "عدسات سناب", tech: "مشاريع تقنية" };
  const art = {
    motion: '<rect x="70" y="120" width="160" height="110" rx="22" fill="none" stroke="#E8B850" stroke-width="3"/><path d="M135 152v46l40-23z" fill="#E8B850"/>',
    design: '<rect x="80" y="90" width="140" height="180" rx="16" fill="#FBF8F2" opacity=".95"/><rect x="100" y="112" width="100" height="70" rx="10" fill="#E8B850"/><rect x="100" y="198" width="80" height="10" rx="5" fill="#1F1B16"/><rect x="100" y="218" width="56" height="10" rx="5" fill="#1F1B16" opacity=".5"/>',
    lens: '<circle cx="150" cy="180" r="56" fill="none" stroke="#E8B850" stroke-width="3"/><circle cx="150" cy="180" r="14" fill="#E8B850"/><path d="M96 116h-16v16M204 116h16v16M96 244h-16v-16M204 244h16v-16" fill="none" stroke="#FBF8F2" stroke-width="4" stroke-linecap="round"/>',
    explainer: '<rect x="70" y="120" width="160" height="110" rx="22" fill="none" stroke="#E8B850" stroke-width="3"/><path d="M135 152v46l40-23z" fill="#E8B850"/>',
    tech: '<rect x="110" y="96" width="80" height="168" rx="18" fill="none" stroke="#E8B850" stroke-width="3"/><rect x="138" y="108" width="24" height="6" rx="3" fill="#E8B850"/><path d="M134 176l-14 12 14 12M166 176l14 12-14 12" fill="none" stroke="#FBF8F2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  const placeholder = cat => `<svg viewBox="0 0 300 375" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="375" fill="#1F1B16"/><circle cx="260" cy="40" r="120" fill="#2A251D"/><circle cx="20" cy="360" r="90" fill="none" stroke="#E8B850" stroke-opacity=".35"/>${art[cat] || art.design}</svg>`;
  const works = cfg.portfolio;
  const used = ["all", ...Object.keys(cats).filter(k => works.some(w => w.category === k))];
  let filter = "all";
  // العرض المختصر: 8 أعمال على الكمبيوتر و6 على الجوال (نفس الأرقام في style.css)
  const wide = matchMedia("(min-width:900px)"), more = $("#workMore");
  let all = false;
  const syncMore = () => {
    const n = $$("#workGrid .work").length;
    $("#workGrid").classList.toggle("short", !all);
    more.hidden = all || n <= (wide.matches ? 8 : 6);
    more.textContent = `عرض كل الأعمال (${n})`;
  };
  more.addEventListener("click", () => {
    const first = $$("#workGrid .work").find(x => !x.offsetParent);
    all = true; syncMore(); first?.focus({ preventScroll: true });
  });
  wide.addEventListener("change", syncMore);
  const renderWorks = () => {
    $("#filters").innerHTML = used.map(k => `<button type="button" data-f="${k}" aria-pressed="${k === filter}">${cats[k]}</button>`).join("");
    $("#workGrid").innerHTML = works.filter(w => filter === "all" || w.category === filter).map(w => {
      const tag = w.video ? "button" : w.link ? "a" : "div";
      const attr = w.video ? ` type="button" data-video="${esc(w.video)}" data-poster="${esc(w.image || "")}" data-title="${esc(w.title)}" data-type="${esc(cats[w.category] || "")}" data-link="${esc(w.link || "")}" data-link-label="${esc(w.linkLabel || "فتح العمل")}" data-loop="${w.loop ? 1 : ""}" data-wide="${w.wide ? 1 : ""}" aria-label="تشغيل: ${esc(w.title)}"`
        : w.link ? ` href="${esc(w.link)}" target="_blank" rel="noopener"` : "";
      const play = w.video ? '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>' : "";
      return `<${tag} class="work"${attr}>
        <div class="work-media">${w.image ? `<img src="${esc(w.image)}" alt="${esc(w.title)} — من أعمال محمد المطرفي (MHABOSAAD)" loading="lazy">` : placeholder(w.category)}${play}${w.demo ? '<span class="badge">نموذج تجريبي</span>' : ""}</div>
        <div class="work-body"><h3>${esc(w.name || w.title)}</h3><span>${esc(cats[w.category] || "")}</span></div>
      </${tag}>`;
    }).join("");
    syncMore();
  };
  // مشغّل الفيديو داخل الموقع
  const vdlg = $("#vdlg"), vid = $("#vid");
  $("#workGrid").addEventListener("click", e => {
    const b = e.target.closest("[data-video]"); if (!b) return;
    $("#vTitle").textContent = b.dataset.title;
    const type = document.createElement("small"); type.textContent = b.dataset.type; $("#vTitle").append(type);
    vid.poster = b.dataset.poster; vid.src = b.dataset.video; vid.loop = !!b.dataset.loop;
    vdlg.classList.toggle("wide", !!b.dataset.wide);
    const vl = $("#vLink"); vl.hidden = !b.dataset.link;
    if (b.dataset.link) { vl.href = b.dataset.link; vl.lastChild.textContent = " " + b.dataset.linkLabel; }
    if (vdlg.showModal) vdlg.showModal(); else vdlg.setAttribute("open", "");
    vid.play().catch(() => {});
  });
  const closeV = () => { vid.pause(); vdlg.close ? vdlg.close() : vdlg.removeAttribute("open"); };
  $("#vLink").prepend(document.createRange().createContextualFragment(icon("snapchat")));
  $("#vClose").addEventListener("click", closeV);
  vdlg.addEventListener("click", e => { if (e.target === vdlg) closeV(); });
  vdlg.addEventListener("close", () => vid.pause());

  $("#demoNote").hidden = !works.some(w => w.demo);
  $("#filters").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (b) { filter = b.dataset.f; renderWorks(); } });
  renderWorks();

  }

  /* ---------- آراء العملاء ---------- */
  if ($("#reviews")) {
    const T = cfg.testimonials || [];
    const stars = n => `<span class="rev-stars" aria-label="التقييم ${n} من 5">${"★".repeat(n)}<span class="off">${"★".repeat(5 - n)}</span></span>`;
    fill("#revGrid", T.map(t => `
      <figure class="rev reveal">
        ${t.rating ? stars(Math.max(1, Math.min(5, +t.rating))) : ""}
        <blockquote>${esc(t.text)}</blockquote>
        <figcaption><b>${esc(t.name)}</b>${t.business || t.service ? `<small>${esc([t.business, t.service].filter(Boolean).join(" — "))}</small>` : ""}</figcaption>
      </figure>`).join(""));
    $("#revEmpty").hidden = T.length > 0;

    const rdlg = $("#revDlg"), rform = $("#revForm"), rdone = $("#revDone");
    $("#rev-service").insertAdjacentHTML("beforeend",
      cfg.services.filter(x => !x.link).map(x => `<option>${esc(x.title)}</option>`).join("") + "<option>أخرى</option>");
    $("#revSeal").innerHTML = icon("whatsapp");
    const ropen = () => { rform.classList.add("on"); rdone.classList.remove("on"); rdlg.showModal ? rdlg.showModal() : rdlg.setAttribute("open", ""); };
    const rclose = () => rdlg.close ? rdlg.close() : rdlg.removeAttribute("open");
    $("#revOpen").addEventListener("click", ropen);
    $("#revClose").addEventListener("click", rclose);
    rdlg.addEventListener("click", e => { if (e.target === rdlg) rclose(); });
    rform.addEventListener("submit", e => {
      e.preventDefault();
      let first = null;
      $$(".f", rform).forEach(box => {
        const el = $("input[type=text],select,textarea", box);
        let bad = false;
        if (el && el.required && !el.value.trim()) bad = true;
        if (box.querySelector("#revStars") && !$("input[name=rev-rating]:checked", rform)) bad = true;
        box.classList.toggle("bad", bad);
        if (bad && !first) first = el || $("#rev-r5");
      });
      if (first) { first.focus(); return; }
      const v = id => $("#" + id).value.trim();
      const rating = +$("input[name=rev-rating]:checked", rform).value;
      const msg = [
        `السلام عليكم، هذا رأيي في خدمات ${B.name}`,
        ``,
        `• الاسم: ${v("rev-name")}`,
        v("rev-business") ? `• النشاط: ${v("rev-business")}` : "",
        `• الخدمة: ${v("rev-service")}`,
        `• التقييم: ${"★".repeat(rating)} (${rating} من 5)`,
        `• الرأي: ${v("rev-text")}`,
        `• النشر في الموقع: ${$("#rev-consent").checked ? "أوافق على نشر رأيي واسمي" : "لا أرغب في النشر"}`
      ].filter(Boolean).join("\n");
      $("#revSend").href = waLink(msg);
      rform.classList.remove("on"); rdone.classList.add("on"); rdlg.scrollTop = 0;
    });
    $$("input,select,textarea", rform).forEach(el => el.addEventListener("input", () => el.closest(".f")?.classList.remove("bad")));
    $("#revEdit").addEventListener("click", () => { rdone.classList.remove("on"); rform.classList.add("on"); });
    $("#revSend").addEventListener("click", () => setTimeout(() => { rform.reset(); $$(".f", rform).forEach(b => b.classList.remove("bad")); }, 400));
  }

  /* ---------- تكبير صورة الباقات ---------- */
  if ($("#zoomDlg")) {
    const z = $("#zoomDlg"), zb = $("#zoomBox"), zi = $("#zoomImg");
    $("#zoomOpen").addEventListener("click", () => { zb.classList.remove("full"); z.showModal ? z.showModal() : z.setAttribute("open", ""); });
    $("#zoomClose").addEventListener("click", () => z.close ? z.close() : z.removeAttribute("open"));
    zi.addEventListener("click", e => {
      const r = zi.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      if (zb.classList.toggle("full")) {
        const n = zi.getBoundingClientRect(), b = zb.getBoundingClientRect();
        zb.scrollBy(n.left + n.width * fx - (b.left + b.width / 2), n.top + n.height * fy - (b.top + b.height / 2));
      }
    });
  }

  /* ---------- رسالة الترحيب ---------- */
  const W = cfg.welcome, wb = $("#welcome");
  if (W && W.enabled && C.snapchat && wb) {
    const KEY = "mhabosaad-welcome-hidden-until";
    let until = 0;
    try { until = +localStorage.getItem(KEY) || 0; } catch {}
    const dismiss = () => {
      try { localStorage.setItem(KEY, Date.now() + (W.hideDays || 0) * 864e5); } catch {}
      wb.classList.remove("show");
      setTimeout(() => wb.hidden = true, 450);
    };
    if (Date.now() > until) {
      $("#welcomeText").textContent = W.text;
      const btn = $("#welcomeBtn");
      btn.href = C.snapchat;
      btn.textContent = W.button;
      $("#welcomeIco").innerHTML = icon("snapchat");
      btn.addEventListener("click", dismiss);
      $("#welcomeX").addEventListener("click", dismiss);
      addEventListener("keydown", e => { if (e.key === "Escape" && !wb.hidden) dismiss(); });
      setTimeout(() => { wb.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => wb.classList.add("show"))); }, (W.delaySeconds || 0) * 1000);
      // عند نزول الزائر في الصفحة تختفي الرسالة حتى لا تغطي الأزرار (تظهر في الزيارة القادمة ما لم يغلقها)
      const hideOnScroll = () => {
        if (scrollY < 300 || wb.hidden) return;
        removeEventListener("scroll", hideOnScroll);
        wb.classList.remove("show");
        setTimeout(() => wb.hidden = true, 450);
      };
      addEventListener("scroll", hideOnScroll, { passive: true });
    }
  }

  /* ---------- ظهور ناعم عند التمرير ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 }) : null;
  $$(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));
}
