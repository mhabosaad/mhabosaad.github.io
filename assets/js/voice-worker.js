/* MHABOSAAD AI Voice Studio — يشغّل نموذج Supertonic 3 داخل المتصفح (Web Worker).
   النص لا يغادر الجهاز: يُحمَّل النموذج من الموقع نفسه، وتتم المعالجة هنا بالكامل.
   لا يستخدم هذا الملف LocalStorage ولا IndexedDB ولا Cookies. */
const ORT_VER = "1.31.1";
const ORT_CDN = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ORT_VER}/dist/`;
const BASE = new URL("../tts/", self.location.href).href;
const FILES = [
  ["dp", "onnx/duration_predictor.onnx"],
  ["te", "onnx/text_encoder.onnx"],
  ["ve", "onnx/vector_estimator.onnx"],
  ["voc", "onnx/vocoder.onnx"]
];
const SIZES = { dp: 3700147, te: 9805115, ve: 65360834, voc: 50810684 }; // للعرض فقط إن غاب Content-Length

// تحميل مكتبة ONNX Runtime عند بدء العامل
let ortError = "";
try { importScripts(ORT_CDN + "ort.wasm.min.js"); } catch (e) { ortError = String(e && e.message || e); }
let S = {}, cfg = null, indexer = null, ready = false, loading = null;
const voices = {};
let cancelFlag = false;

const post = (type, data = {}) => self.postMessage({ type, ...data });
const tick = () => new Promise(r => setTimeout(r, 0)); // يسمح باستقبال رسالة الإيقاف بين الخطوات

async function fetchWithProgress(url, onBytes) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  if (!res.body || !res.body.getReader) { const b = await res.arrayBuffer(); onBytes(b.byteLength); return b; }
  const reader = res.body.getReader(), parts = []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length; onBytes(value.length);
  }
  const out = new Uint8Array(got); let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out.buffer;
}

async function load() {
  if (ready) return;
  if (loading) return loading;
  loading = (async () => {
    if (typeof WebAssembly !== "object") throw Object.assign(new Error("no-wasm"), { code: "unsupported" });
    if (!self.ort) throw Object.assign(new Error("ort-load: " + ortError), { code: "runtime" });
    ort.env.wasm.wasmPaths = ORT_CDN;
    ort.env.wasm.numThreads = 1; // GitHub Pages لا يتيح عزل الأصل اللازم لتعدد الخيوط
    ort.env.logLevel = "error";

    const [c, idx] = await Promise.all([
      fetch(BASE + "onnx/tts.json").then(r => r.json()),
      fetch(BASE + "onnx/unicode_indexer.json").then(r => r.json())
    ]);
    cfg = c; indexer = idx;

    const total = Object.values(SIZES).reduce((a, b) => a + b, 0);
    let done = 0;
    const opts = { executionProviders: ["wasm"], graphOptimizationLevel: "all" };
    for (const [key, path] of FILES) {
      const buf = await fetchWithProgress(BASE + path, n => {
        done += n; post("progress", { loaded: done, total });
      });
      post("stage", { stage: "compile", key });
      S[key] = await ort.InferenceSession.create(new Uint8Array(buf), opts);
    }
    ready = true;
  })();
  try { await loading; } catch (e) { loading = null; throw e; }
}

async function getVoice(id) {
  if (voices[id]) return voices[id];
  const j = await fetch(BASE + `voices/${id}.json`).then(r => { if (!r.ok) throw Object.assign(new Error("voice"), { code: "voices" }); return r.json(); });
  const t = (k) => new ort.Tensor("float32", Float32Array.from(j[k].data), j[k].dims);
  return (voices[id] = { ttl: t("style_ttl"), dp: t("style_dp") });
}

/* ---- تجهيز النص (منقول من حزمة supertonic الرسمية) ---- */
const SYM = { "\u2013": "-", "\u2011": "-", "\u2014": "-", "\u00af": " ", "_": " ", "\u201c": '"', "\u201d": '"', "\u2018": "'", "\u2019": "'", "\u00b4": "'", "`": "'", "[": " ", "]": " ", "|": " ", "/": " ", "#": " ", "→": " ", "←": " " };
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}]+/gu;
function preprocess(text, lang) {
  let t = text.normalize("NFKD").replace(EMOJI, "");
  for (const [a, b] of Object.entries(SYM)) t = t.split(a).join(b);
  t = t.replace(/[♥☆♡©\\]/g, "").replace(/@/g, " at ");
  t = t.replace(/ ,/g, ",").replace(/ \./g, ".").replace(/ !/g, "!").replace(/ \?/g, "?").replace(/ ;/g, ";").replace(/ :/g, ":").replace(/ '/g, "'");
  t = t.replace(/(["'`])\1+/g, "$1").replace(/\s+/g, " ").trim();
  // حذف أي حرف لا يعرفه النموذج بدل إيقاف التوليد
  t = Array.from(t).filter(ch => { const c = ch.codePointAt(0); return c < indexer.length && indexer[c] !== -1; }).join("").replace(/\s+/g, " ").trim();
  if (!/[.!?;:,'"')\]}…。」』】〉》›»؟،؛]$/.test(t)) t += ".";
  return `<${lang}>${t}</${lang}>`;
}
function chunkText(text, maxLen = 300) {
  const out = [];
  for (const para of text.trim().split(/\n\s*\n+/).map(p => p.trim()).filter(Boolean)) {
    const sents = para.replace(/\n+/g, " ").split(/(?<=[.!?؟])\s+/);
    let cur = "";
    for (let s of sents) {
      s = s.trim(); if (!s) continue;
      while (s.length > maxLen) { // جملة طويلة جداً بلا نقاط: قطعها عند أقرب فاصلة أو مسافة
        let cut = Math.max(s.lastIndexOf("،", maxLen), s.lastIndexOf(",", maxLen), s.lastIndexOf(" ", maxLen));
        if (cut < maxLen * 0.4) cut = maxLen;
        if (cur) { out.push(cur); cur = ""; }
        out.push(s.slice(0, cut).trim()); s = s.slice(cut).trim();
      }
      if (cur.length + s.length + 1 <= maxLen) cur += (cur ? " " : "") + s;
      else { if (cur) out.push(cur); cur = s; }
    }
    if (cur) out.push(cur);
  }
  return out;
}

function randn(n) {
  const a = new Float32Array(n);
  for (let i = 0; i < n; i += 2) {
    const u = 1 - Math.random(), v = Math.random(), r = Math.sqrt(-2 * Math.log(u));
    a[i] = r * Math.cos(2 * Math.PI * v); if (i + 1 < n) a[i + 1] = r * Math.sin(2 * Math.PI * v);
  }
  return a;
}

async function synthChunk(text, voice, lang, steps, speed, onStep) {
  const pre = preprocess(text, lang);
  const ids = Array.from(pre).map(ch => indexer[ch.codePointAt(0)]);
  const L = ids.length;
  const textIds = new ort.Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, L]);
  const textMask = new ort.Tensor("float32", new Float32Array(L).fill(1), [1, 1, L]);

  const { duration } = await S.dp.run({ text_ids: textIds, style_dp: voice.dp, text_mask: textMask });
  const dur = duration.data[0] / speed;
  const { text_emb } = await S.te.run({ text_ids: textIds, style_ttl: voice.ttl, text_mask: textMask });

  const sr = cfg.ae.sample_rate, base = cfg.ae.base_chunk_size, ccf = cfg.ttl.chunk_compress_factor;
  const wavLen = Math.floor(dur * sr), chunk = base * ccf;
  const latLen = Math.max(1, Math.ceil(wavLen / chunk));
  const dim = cfg.ttl.latent_dim * ccf;
  let xt = new ort.Tensor("float32", randn(dim * latLen), [1, dim, latLen]);
  const latentMask = new ort.Tensor("float32", new Float32Array(latLen).fill(1), [1, 1, latLen]);
  const totalStep = new ort.Tensor("float32", Float32Array.of(steps), [1]);
  for (let s = 0; s < steps; s++) {
    if (cancelFlag) throw Object.assign(new Error("cancelled"), { code: "cancelled" });
    const r = await S.ve.run({
      noisy_latent: xt, text_emb, style_ttl: voice.ttl, latent_mask: latentMask, text_mask: textMask,
      current_step: new ort.Tensor("float32", Float32Array.of(s), [1]), total_step: totalStep
    });
    xt = r.denoised_latent; onStep(); await tick();
  }
  if (cancelFlag) throw Object.assign(new Error("cancelled"), { code: "cancelled" });
  const { wav_tts } = await S.voc.run({ latent: xt });
  return wav_tts.data.slice(0, Math.min(wavLen, wav_tts.data.length));
}

/* ---- تغيير درجة الصوت مع الحفاظ على المدة: WSOLA ثم إعادة تشكيل العينات ---- */
function timeStretch(x, rate) { // rate>1: أطول
  const N = 2048, Hs = 1024, Ha = Hs / rate, tol = 512;
  const win = new Float32Array(N); for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
  const outLen = Math.ceil(x.length * rate) + N;
  const y = new Float32Array(outLen), w = new Float32Array(outLen);
  let prevEnd = 0, k = 0;
  for (let pos = 0; ; k++) {
    const target = Math.round(k * Ha);
    if (target + N + tol >= x.length) break;
    let best = target;
    if (k > 0) { // ابحث عن أفضل تطابق مع امتداد المقطع السابق (على عينات متباعدة لتسريع البحث)
      let bestC = -Infinity;
      for (let d = -tol; d <= tol; d += 4) {
        const st = target + d; if (st < 0) continue;
        let c = 0; for (let i = 0; i < N / 2; i += 8) c += x[st + i] * x[prevEnd + i];
        if (c > bestC) { bestC = c; best = st; }
      }
    }
    const o = k * Hs;
    for (let i = 0; i < N; i++) { y[o + i] += x[best + i] * win[i]; w[o + i] += win[i]; }
    prevEnd = best + Hs; pos = o;
  }
  for (let i = 0; i < y.length; i++) if (w[i] > 1e-3) y[i] /= w[i];
  return y.subarray(0, Math.ceil(x.length * rate));
}
function pitchShift(x, semis) {
  if (!semis) return x;
  const r = Math.pow(2, semis / 12);
  const st = timeStretch(x, r), out = new Float32Array(x.length);
  for (let i = 0; i < out.length; i++) {
    const p = i * r, j = Math.floor(p), f = p - j;
    out[i] = j + 1 < st.length ? st[j] * (1 - f) + st[j + 1] * f : 0;
  }
  return out;
}

self.onmessage = async (e) => {
  const m = e.data;
  if (m.type === "cancel") { cancelFlag = true; return; }
  if (m.type === "load") {
    try { await load(); post("ready"); }
    catch (err) { post("error", { code: err.code || "load", message: String(err && err.message || err) }); }
    return;
  }
  if (m.type === "generate") {
    cancelFlag = false;
    try {
      await load(); post("ready");
      const voice = await getVoice(m.voice);
      const chunks = chunkText(m.text, 300);
      if (!chunks.length) throw Object.assign(new Error("empty"), { code: "empty" });
      const totalSteps = chunks.length * m.steps; let doneSteps = 0;
      post("gen-progress", { done: 0, total: totalSteps });
      const sr = cfg.ae.sample_rate, gap = new Float32Array(Math.floor(0.3 * sr)), parts = [];
      for (let i = 0; i < chunks.length; i++) {
        const w = await synthChunk(chunks[i], voice, m.lang, m.steps, m.speed, () => post("gen-progress", { done: ++doneSteps, total: totalSteps }));
        parts.push(w); if (i < chunks.length - 1) parts.push(gap);
      }
      let n = parts.reduce((a, p) => a + p.length, 0), wav = new Float32Array(n), o = 0;
      for (const p of parts) { wav.set(p, o); o += p.length; }
      wav = pitchShift(wav, m.pitch);
      let peak = 0; for (let i = 0; i < wav.length; i++) peak = Math.max(peak, Math.abs(wav[i]));
      if (peak > 0.99) for (let i = 0; i < wav.length; i++) wav[i] *= 0.99 / peak;
      self.postMessage({ type: "done", wav, sampleRate: sr }, [wav.buffer]);
    } catch (err) {
      post("error", { code: err.code || "generate", message: String(err && err.message || err) });
    }
  }
};
