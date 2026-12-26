/* صفحة MHABOSAAD AI Voice Studio: الواجهة فقط — التوليد يتم في voice-worker.js على جهاز الزائر.
   لا يُحفظ النص ولا الصوت في LocalStorage أو IndexedDB أو Cookies، ولا يُرسل النص لأي خادم. */
{
  const $ = s => document.querySelector(s);
  const MAX = 1000;
  // الأصوات العشرة الموجودة فعلاً في نموذج Supertonic 3. الوصف مبني على قياس طبقة كل صوت.
  const VOICES = {
    male: [
      ["M1", "صوت رجالي 1 — طبقة أعلى"], ["M2", "صوت رجالي 2 — عميق"], ["M3", "صوت رجالي 3 — متوسط"],
      ["M4", "صوت رجالي 4 — متوسط"], ["M5", "صوت رجالي 5 — عميق"]
    ],
    female: [
      ["F1", "صوت نسائي 1 — متوسط"], ["F2", "صوت نسائي 2 — طبقة أعلى"], ["F3", "صوت نسائي 3 — دافئ"],
      ["F4", "صوت نسائي 4 — متوسط"], ["F5", "صوت نسائي 5 — دافئ"]
    ]
  };
  // قوالب الإلقاء: النموذج لا يتحكم بالمشاعر، فهذه القوالب تضبط السرعة والدرجة فقط
  const STYLES = { natural: [1.05, 0], formal: [0.95, -1], news: [1.12, 0], energetic: [1.22, 1.5], calm: [0.88, -1.5] };

  const text = $("#vsText"), count = $("#vsCount"), voiceSel = $("#vsVoice"), speed = $("#vsSpeed"), pitch = $("#vsPitch");
  const genBtn = $("#vsGen"), stopBtn = $("#vsStop"), status = $("#vsStatus"), msg = $("#vsMsg"), bar = $("#vsBar"), retry = $("#vsRetry");
  const result = $("#vsResult"), audio = $("#vsAudio"), sample = new Audio();
  let worker = null, busy = false, modelReady = false, last = null, wavUrl = null, mp3Url = null, killTimer = null, lastReq = null;

  const supported = typeof WebAssembly === "object" && typeof Worker === "function" && typeof fetch === "function";

  /* ---------- عناصر التحكم ---------- */
  const gender = () => document.querySelector("input[name=vsGender]:checked").value;
  const lang = () => document.querySelector("input[name=vsLang]:checked").value;
  function fillVoices() {
    voiceSel.innerHTML = VOICES[gender()].map(([id, label]) => `<option value="${id}">${label}</option>`).join("");
  }
  document.querySelectorAll("input[name=vsGender]").forEach(r => r.addEventListener("change", fillVoices));
  fillVoices();

  const showSpeed = () => $("#vsSpeedVal").textContent = "×" + Number(speed.value).toFixed(2);
  const showPitch = () => { const v = Number(pitch.value); $("#vsPitchVal").textContent = v === 0 ? "بدون تغيير" : (v > 0 ? "+" : "−") + Math.abs(v); };
  speed.addEventListener("input", () => { showSpeed(); markStyle(null); });
  pitch.addEventListener("input", () => { showPitch(); markStyle(null); });
  function markStyle(k) { document.querySelectorAll("[data-style]").forEach(b => b.setAttribute("aria-pressed", b.dataset.style === k)); }
  document.querySelectorAll("[data-style]").forEach(b => b.addEventListener("click", () => {
    const [sp, pt] = STYLES[b.dataset.style]; speed.value = sp; pitch.value = pt; showSpeed(); showPitch(); markStyle(b.dataset.style);
  }));
  showSpeed(); showPitch(); markStyle("natural");

  const updateCount = () => {
    const n = [...text.value].length;
    count.textContent = `${n} / ${MAX}`;
    count.classList.toggle("over", n > MAX);
  };
  text.addEventListener("input", updateCount); updateCount();

  $("#vsSample").addEventListener("click", () => {
    sample.pause(); sample.src = `assets/tts/samples/${voiceSel.value}.mp3`;
    sample.play().catch(() => setState("error", "تعذر تشغيل العيّنة. تأكد أن صوت الجهاز يعمل."));
  });

  /* ---------- الحالات ---------- */
  function setState(kind, text, pct) {
    status.dataset.state = kind;
    msg.textContent = text;
    status.hidden = false;
    bar.hidden = pct == null;
    if (pct != null) bar.style.setProperty("--p", Math.max(2, Math.min(100, pct)) + "%");
    retry.hidden = !(kind === "error" && lastReq);
  }
  function setBusy(b) {
    busy = b; genBtn.disabled = b; stopBtn.hidden = !b;
    genBtn.querySelector("span").textContent = b ? "جاري التوليد…" : "توليد الصوت";
  }

  if (!supported) {
    setState("unsupported", "جهازك أو متصفحك لا يدعم تشغيل النموذج محلياً (يحتاج WebAssembly وWeb Workers). جرّب أحدث نسخة من Safari أو Chrome.");
    genBtn.disabled = true;
  }

  /* ---------- العامل (Worker) ---------- */
  function newWorker() {
    const w = new Worker("assets/js/voice-worker.js");
    w.onmessage = onMsg;
    w.onerror = () => fail("runtime");
    return w;
  }
  const mb = n => (n / 1048576).toFixed(0);
  function onMsg(e) {
    const m = e.data;
    if (m.type === "progress") setState("loading", `جاري تحميل النموذج لأول مرة… ${mb(m.loaded)} من ${mb(m.total)} ميجابايت`, m.loaded / m.total * 100);
    else if (m.type === "stage") setState("loading", "جاري تهيئة النموذج على جهازك…", 100);
    else if (m.type === "ready") modelReady = true;
    else if (m.type === "gen-progress") setState("working", `جاري توليد الصوت… ${Math.round(m.done / m.total * 100)}%`, m.done / m.total * 100);
    else if (m.type === "done") finish(m.wav, m.sampleRate);
    else if (m.type === "error") fail(m.code, m.message);
  }
  function fail(code, detail) {
    clearTimeout(killTimer); setBusy(false);
    if (detail) console.warn("[voice-studio]", code, detail);
    const map = {
      cancelled: ["idle", "تم إيقاف التوليد. يمكنك تعديل النص والمحاولة من جديد."],
      unsupported: ["unsupported", "جهازك أو متصفحك لا يدعم تشغيل النموذج محلياً. جرّب أحدث نسخة من Safari أو Chrome."],
      runtime: ["error", "تعذر تشغيل النموذج على هذا الجهاز. قد تكون الذاكرة غير كافية؛ أغلق التبويبات الأخرى ثم أعد المحاولة، أو جرّب جهازاً آخر."],
      voices: ["error", "تعذر تحميل ملفات الأصوات العربية. تحقق من اتصالك ثم أعد المحاولة."],
      empty: ["error", "لم نجد في النص حروفاً يمكن نطقها. اكتب نصاً عربياً أو إنجليزياً."],
      load: ["error", "تعذر تحميل النموذج. تحقق من اتصال الإنترنت ثم أعد المحاولة."]
    };
    const [k, t] = map[code] || ["error", "حدث خطأ أثناء توليد الصوت. أعد المحاولة."];
    if (code === "runtime" || code === "load") { worker && worker.terminate(); worker = null; modelReady = false; }
    setState(k, t);
  }

  /* ---------- التوليد ---------- */
  function generate(req) {
    if (!supported || busy) return;
    const value = text.value.trim();
    if (!req) {
      if (!value) { setState("error", "اكتب النص الذي تريد تحويله إلى صوت أولاً."); text.focus(); return; }
      if ([...value].length > MAX) { setState("error", `النص أطول من الحد المسموح (${MAX} حرف). اختصره أو قسّمه على أكثر من مقطع.`); text.focus(); return; }
      const steps = Number($("#vsQuality").value);
      req = { type: "generate", text: value, voice: voiceSel.value, lang: lang(), speed: Number(speed.value), pitch: Number(pitch.value), steps };
    }
    lastReq = req;
    if (!worker) worker = newWorker();
    setBusy(true);
    setState(modelReady ? "working" : "loading", modelReady ? "جاري توليد الصوت…" : "جاري تجهيز النموذج…", modelReady ? 2 : null);
    worker.postMessage(req);
  }
  genBtn.addEventListener("click", () => generate());
  retry.addEventListener("click", () => generate(lastReq));
  stopBtn.addEventListener("click", () => {
    if (!busy || !worker) return;
    if (!modelReady) { // أثناء التحميل: نوقف كل شيء فوراً
      worker.terminate(); worker = null; fail("cancelled"); return;
    }
    worker.postMessage({ type: "cancel" });
    setState("working", "جاري الإيقاف…");
    // إن لم يتوقف خلال ثوانٍ (خطوة ثقيلة على جهاز بطيء) نوقف العامل بالقوة
    killTimer = setTimeout(() => { if (busy) { worker.terminate(); worker = null; modelReady = false; fail("cancelled"); } }, 6000);
  });

  /* ---------- النتيجة: ملف حقيقي في Blob ---------- */
  function toWav(f32, sr) {
    const n = f32.length, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    w(36, "data"); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { const s = Math.max(-1, Math.min(1, f32[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
    return new Blob([buf], { type: "audio/wav" });
  }
  function revoke() { [wavUrl, mp3Url].forEach(u => u && URL.revokeObjectURL(u)); wavUrl = mp3Url = null; }
  function fileName(ext) {
    const d = new Date(), p = x => String(x).padStart(2, "0");
    return `MHABOSAAD-voice-${last.voice}-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.${ext}`;
  }
  function finish(wav, sr) {
    clearTimeout(killTimer); setBusy(false);
    revoke();
    last = { wav, sr, voice: lastReq.voice };
    wavUrl = URL.createObjectURL(toWav(wav, sr));
    audio.src = wavUrl;
    const secs = wav.length / sr;
    $("#vsMeta").textContent = `${voiceSel.querySelector(`option[value=${lastReq.voice}]`)?.textContent || lastReq.voice} · ${secs.toFixed(1)} ثانية`;
    const dlW = $("#vsDlWav"); dlW.href = wavUrl; dlW.download = fileName("wav");
    $("#vsDlMp3").textContent = "تحميل MP3";
    result.hidden = false;
    setState("done", "اكتمل توليد الصوت ✓ استمع له أو حمّله.");
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    audio.play().catch(() => {});
  }
  $("#vsReplay").addEventListener("click", () => { audio.currentTime = 0; audio.play().catch(() => {}); });

  // MP3: يُرمَّز على جهازك بمكتبة lamejs مفتوحة المصدر عند الطلب فقط
  let lameP = null;
  const loadLame = () => lameP || (lameP = new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js";
    s.onload = () => res(window.lamejs); s.onerror = () => { lameP = null; rej(new Error("lame")); };
    document.head.appendChild(s);
  }));
  $("#vsDlMp3").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    if (!last) return;
    if (mp3Url) { save(mp3Url, fileName("mp3")); return; }
    btn.textContent = "جاري تجهيز MP3…"; btn.disabled = true;
    try {
      const lame = await loadLame();
      const enc = new lame.Mp3Encoder(1, last.sr, 128), block = 1152, out = [];
      const pcm = new Int16Array(last.wav.length);
      for (let i = 0; i < pcm.length; i++) { const s = Math.max(-1, Math.min(1, last.wav[i])); pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff; }
      for (let i = 0; i < pcm.length; i += block) { const b = enc.encodeBuffer(pcm.subarray(i, i + block)); if (b.length) out.push(new Uint8Array(b)); }
      const end = enc.flush(); if (end.length) out.push(new Uint8Array(end));
      mp3Url = URL.createObjectURL(new Blob(out, { type: "audio/mpeg" }));
      btn.textContent = "تحميل MP3";
      save(mp3Url, fileName("mp3"));
    } catch {
      btn.textContent = "تعذر تجهيز MP3 — استخدم WAV";
    }
    btn.disabled = false;
  });
  function save(url, name) { const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); }

  // التخلص من الملفات المؤقتة عند مغادرة الصفحة
  addEventListener("pagehide", () => { revoke(); last = null; worker && worker.terminate(); });
}
