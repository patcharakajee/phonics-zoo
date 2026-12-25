{
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0], wait = ms => new Promise(r => setTimeout(r, ms)), uniq = a => [...new Set(a)];
const WEB = !!window.ZOO_WEB; // เวอร์ชันบนเว็บของตัวเอง เล่น YouTube ในหน้าได้

/* ตัวหนังสือไทย: กลุ่มพยัญชนะพร้อมสระและวรรณยุกต์ที่อยู่บนล่าง */
const MK = 'ัิีึืุู็่้๊๋์ํ', cl = s => s.match(new RegExp(`.[${MK}ำ]*`, 'gs')) || [], width = s => cl(s).length;
const SPC = '<i class="sp"></i> ', line = t => t.trim().replace(/ ?_ ?/g, '\u0001').split(' ').join('<wbr>').replaceAll('\u0001', SPC); // ประโยคที่เว้นวรรคระหว่างคำไว้ แสดงติดกันแบบภาษาไทย

/* ภาพ */
const pic = (n, st = '') => `<svg class="pic" viewBox="0 0 32 32" ${st && `style="${st}"`} aria-hidden="true">${OWN[n] || PIC[n] || (n[0] === '#' ? `<rect x="2" y="2" width="28" height="28" rx="6" fill="#0B7E8A"/><text x="16" y="${n.length > 2 ? 21.500 : 23}" font-size="${n.length > 2 ? 17 : 22}" font-weight="700" fill="#fff" text-anchor="middle" font-family="Sarabun,sans-serif">${n.slice(1)}</text>` : '')}</svg>`;
const wpic = w => pic(W[w][0]);
const ic = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  home: ic('<path d="M3 11l9-7 9 7M6 10v10h12V10M10 20v-5h4v5"/>'), snd: ic('<path d="M4 5c0-1 1-2 2-2h13v18H6a2 2 0 010-4h13"/><path d="M9 13V9c0-3 6-3 6 0v4"/>'),
  listen: ic('<path d="M7 10a5 5 0 0110 0c0 4-4 4-4 8a3 3 0 01-5 2M10 10a2 2 0 014 0c0 2-2 2-2 4"/>'), speak: ic('<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12.500h5"/>'),
  read: ic('<path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v13"/>'), write: ic('<path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/>'),
  song: ic('<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.600"/><circle cx="16.500" cy="16" r="2.600"/>'),
  spk: ic('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 010 6M19 6a8 8 0 010 12"/>'), x: ic('<path d="M6 6l12 12M18 6L6 18"/>'), mic: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>'),
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>', ok: ic('<path d="M5 13l5 5L19 7"/>'), next: ic('<path d="M5 12h14M13 6l6 6-6 6"/>'), undo: ic('<path d="M8 5L4 9l4 4M4 9h10a5 5 0 010 10h-3"/>'), re: ic('<path d="M20 12a8 8 0 11-3-6M20 3v4h-4"/>'),
  heart: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21C5 15 2 12 2 8a5 5 0 0110-1 5 5 0 0110 1c0 4-3 7-10 13z"/></svg>'
};
const star = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.600 7 .8-5.200 4.900 1.400 7.100L12 17.900 5.800 21.400l1.400-7.100L2 9.400l7-.8z" fill="${on ? '#FFB800' : '#D8E0DC'}" stroke="${on ? '#C98300' : '#B9C6C0'}" stroke-width="1.200" stroke-linejoin="round"/></svg>`;
const stars = n => `<span class="stars" role="img" aria-label="${n} จาก 3 ดาว">${[1, 2, 3].map(i => star(i <= n)).join('')}</span>`;
const SK = { listen: ['ฟัง', 'var(--listen)'], speak: ['พูด', 'var(--speak)'], read: ['อ่าน', 'var(--read)'], write: ['เขียน', 'var(--write)'], song: ['เพลง', 'var(--song)'] };
const FOUR = ['listen', 'speak', 'read', 'write'];

/* ความจำ: เก็บในเครื่อง และซิงก์กับบัญชีเมื่อใช้ได้ */
const LS = 'latte-thai-1', FIRST = 'a1', dstr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, today = () => dstr(new Date());
const blank = () => ({ cur: FIRST, curs: {}, tests: {}, stars: {}, err: {}, days: {}, fav: [], seen: {}, mine: [], names: ['ลาเต้'], pol: '', voice: 'app', goal: 15, music: true, upd: 0, reset: 0 });
let st = blank(), doc = null, saveT = 0;
try { st = Object.assign(blank(), JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { /* ใช้ค่าเริ่มต้น */ }
const merge = (a, b) => {
  if ((a.reset || 0) !== (b.reset || 0)) return (a.reset || 0) > (b.reset || 0) ? a : b;
  const [n, o] = a.upd >= b.upd ? [a, b] : [b, a], r = { ...blank(), ...o, ...n }, mx = k => { r[k] = { ...o[k] }; for (const i in n[k]) r[k][i] = Math.max(r[k][i] || 0, n[k][i]); };
  mx('stars'); mx('seen'); r.tests = { ...o.tests, ...n.tests }; r.curs = { ...o.curs, ...n.curs }; r.days = { ...o.days };
  for (const d in n.days) { const p = r.days[d], q = n.days[d]; r.days[d] = p ? { min: Math.max(p.min, q.min), n: Math.max(p.n, q.n), done: uniq([...p.done, ...q.done]) } : q; }
  return r;
};
const day = () => st.days[today()] ||= { min: 0, n: 0, done: [] };
const save = () => { st.upd = Date.now(); try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) { /* เครื่องไม่ให้เก็บ */ } clearTimeout(saveT); saveT = setTimeout(push, 2500); };
let busy = false;
const push = async () => { if (!doc || busy) return; busy = true; try { await doc.set(JSON.parse(JSON.stringify(st))); } catch (e) { /* ลองใหม่ครั้งหน้า */ } busy = false; };
(async () => {
  try {
    const c = window.claude; if (!c?.use) return; const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return; const d = db.doc('data/users/' + id + '/main'), s = await d.get();
    if (s.metadata?.fromCache && !s.exists) return;
    if (s.exists) { st = merge(st, JSON.parse(JSON.stringify(s.data()))); try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) { /* - */ } if ($('#stage').hidden) route(); }
    doc = d; if (st.upd) push();
  } catch (e) { /* ใช้เฉพาะในเครื่อง */ }
})();
const un = id => S[SI[id]], got = id => FOUR.filter(k => st.stars[id + '.' + k]).length, full = id => got(id) === 4;
if (SI[st.cur] === undefined) st.cur = FIRST;
const lvOf = id => un(id).lv, lv = () => lvOf(st.cur), unitsOf = l => S.filter(s => s.lv === l), U = () => unitsOf(lv());
const nextOf = id => { const L = unitsOf(lvOf(id)), i = L.findIndex(s => s.id === id); for (let j = 1; j < L.length; j++) { const s = L[(i + j) % L.length]; if (!full(s.id)) return s.id; } return id; };
const setLv = l => { st.curs = { ...st.curs, [lv()]: st.cur }; st.cur = SI[st.curs[l]] !== undefined && lvOf(st.curs[l]) === l ? st.curs[l] : LV[l].first; if (full(st.cur)) st.cur = nextOf(st.cur); save(); };
const nm = id => { const s = un(id); return s.t === 'c' ? `${s.sp} ${s.zt}` : s.snd; };
const isC = id => un(id).t === 'c', uw = l => l === 1 ? 'ตัว' : 'บท';
const fz = sp => { const n = width(sp), z = n < 2 ? 1 : n === 2 ? .8 : n === 3 ? .66 : .5; return z === 1 ? sp : `<span style="font-size:${z}em;line-height:1.200;text-align:center">${sp}</span>`; };
if (full(st.cur) && !st.days[today()]) st.cur = nextOf(st.cur);
let singing = false, act = Date.now(); addEventListener('pointerdown', () => { act = Date.now(); }, true);
setInterval(() => { if (!document.hidden && (singing || Date.now() - act < 90000)) { day().min += .5; save(); } }, 30000);

const H = $('#home'), SG = $('#stage');
/* เสียง: รายการที่เล่นคือข้อความไทย หรือจำนวนมิลลิวินาทีที่เว้น */
const IDX = new Map(); for (const sp in AUDIO) for (const k in AUDIO[sp]) IDX.set(k, [sp, ...AUDIO[sp][k]]);
const AU = { ctx: null, load: {}, tok: 0, src: null };
const actx = () => { if (!AU.ctx) { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* - */ } AU.ctx = new (window.AudioContext || window.webkitAudioContext)(); } if (AU.ctx.state !== 'running') AU.ctx.resume(); return AU.ctx; };
const buf = sp => AU.load[sp] ||= fetch('a/' + sp + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(async b => {
  try { return await new OfflineAudioContext(1, 1, 24000).decodeAudioData(b.slice(0)); } catch (e) { return new Promise((a, z) => actx().decodeAudioData(b, a, z)); }
}).catch(e => { delete AU.load[sp]; throw e; });
const thVoice = () => { try { const v = speechSynthesis.getVoices().filter(v => /^th/i.test(v.lang)); return v.find(v => /enhanced|premium|narisa/i.test(v.name)) || v[0]; } catch (e) { return null; } };
const hush = () => { AU.tok++; BG.duck(false); try { AU.src?.stop(); } catch (e) { /* - */ } AU.src = null; try { speechSynthesis.cancel(); } catch (e) { /* - */ } };
const tts = t => new Promise(r => { try { const u = new SpeechSynthesisUtterance(t), v = thVoice(); if (v) u.voice = v; u.lang = 'th-TH'; u.rate = .82; u.onend = u.onerror = r; speechSynthesis.speak(u); setTimeout(r, 1500 + t.length * 160); } catch (e) { r(); } });
const play = async (...list) => {
  hush(); const me = AU.tok, c = actx(); BG.duck(true); $$('.spk').forEach(b => b.classList.add('on'));
  for (const it of list) {
    if (me !== AU.tok) return false;
    if (typeof it === 'number') { await wait(it); continue; }
    const k = it.replace(/[\s_]+/g, ''), p = IDX.get(k);
    if (st.voice === 'dev' && thVoice()) { await tts(k); continue; }
    try {
      if (!p) throw 0; const b = await buf(p[0]); if (me !== AU.tok) return false;
      await new Promise(r => { const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.onended = r; s.start(0, Math.max(0, p[1] - .02), p[2] + .07); AU.src = s; setTimeout(r, p[2] * 1000 + 600); });
    } catch (e) { await tts(k); }
  }
  if (me === AU.tok) { $$('.spk').forEach(b => b.classList.remove('on')); BG.duck(false); }
  return me === AU.tok;
};
/* เพลงหน้าแรก: เล่นเฉพาะหน้าสวน หยุดเมื่อเข้าบทเรียน เปิดหน้าอื่น หรือสลับแอป */
const BG = {
  buf: null, src: null, gain: null, at: 0, t0: 0, LOOP: BGM_LOOP, VOL: .32, low: false, seen: false,
  want() { return st.music !== false && !H.hidden && SG.hidden && !document.hidden && BG.seen; },
  async sync() {
    if (!BG.want()) return BG.stop(); if (BG.src) return; const c = actx();
    try { BG.buf ||= await fetch('a/bgm.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(async b => { try { return await new OfflineAudioContext(2, 1, 32000).decodeAudioData(b.slice(0)); } catch (e) { return new Promise((a, z) => c.decodeAudioData(b, a, z)); } }); } catch (e) { return; }
    if (!BG.want() || BG.src) return; const s = c.createBufferSource(), g = c.createGain(), [a, len] = BG.LOOP; s.buffer = BG.buf; s.loop = true; s.loopStart = a; s.loopEnd = a + len;
    g.gain.setValueAtTime(.0001, c.currentTime); g.gain.linearRampToValueAtTime(BG.low ? BG.VOL * .2 : BG.VOL, c.currentTime + 1.200); s.connect(g).connect(c.destination); s.start(0, a + BG.at); BG.src = s; BG.gain = g; BG.t0 = c.currentTime - BG.at; BG.icon();
  },
  stop() { const { src: s, gain: g } = BG; if (!s) return BG.icon(); const c = AU.ctx, n = c.currentTime; BG.at = Math.max(0, (n - BG.t0) % BG.LOOP[1]); BG.src = BG.gain = null; try { g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(.0001, n + .35); s.stop(n + .4); } catch (e) { /* - */ } BG.icon(); },
  duck(on) { BG.low = on; if (!BG.gain) return; const n = AU.ctx.currentTime, g = BG.gain.gain; g.cancelScheduledValues(n); g.setValueAtTime(g.value, n); g.linearRampToValueAtTime(on ? BG.VOL * .2 : BG.VOL, n + (on ? .15 : .7)); },
  icon() { const b = $('#bgm'); if (!b) return; const on = st.music !== false; b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'ปิดเพลงหน้าแรก' : 'เปิดเพลงหน้าแรก'); b.innerHTML = on ? I.song : ic('<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.600"/><circle cx="16.500" cy="16" r="2.600"/><path d="M3 3l18 18"/>'); }
};
const ui = k => UI[k], full1 = id => { const s = un(id); return s.t === 'c' ? s.snd + ' ' + s.zt : s.t === 'v' ? s.sp : s.snd; }; // เสียงประจำบท
const beep = (fs, t = .11, v = .12, type = 'triangle') => { const c = actx(); fs.forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(), s = c.currentTime + i * t; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + t * 1.700); o.connect(g).connect(c.destination); o.start(s); o.stop(s + t * 1.800); }); };
const ding = () => beep([784, 1047]), buzz = () => beep([220, 196], .12, .09, 'sine'), tada = () => beep([523, 659, 784, 1047, 1319], .1);
const confetti = () => { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; for (let i = 0; i < 44; i++) { const d = document.createElement('i'); d.className = 'conf'; d.style.cssText = `left:${Math.random() * 100}vw;background:${pick(['#FF5A47', '#FFC91F', '#1F7FD6', '#7A45BD', '#3FA34D'])};--dx:${Math.random() * 200 - 100}px;--r:${Math.random() * 900}deg;--t:${2 + Math.random() * 1.800}s`; document.body.append(d); setTimeout(() => d.remove(), 4000); } };
const praise = () => ui(pick(['great', 'yes', 'wow']));

/* เวทีเล่น */
// o: {skill, title, n, key, step(i, box, api)}  api: next(), miss(บท), ask(ข้อความ, เสียงที่เล่นซ้ำ)
const stage = o => {
  hush(); const c = SK[o.skill][1]; BG.stop(); let i = -1, bad = 0, missed = false, alive = true; const bads = new Set();
  SG.style.setProperty('--c', c); SG.hidden = false; $('#app').inert = true;
  SG.innerHTML = `<div class="top"><button class="round" id="sx" aria-label="ออก">${I.x}</button><div class="prog"><i style="width:0"></i></div><button class="round" id="sk" aria-label="ข้ามข้อนี้">${I.next}</button></div><div class="ask"></div><div class="box" id="box"></div>`;
  const box = $('#box');
  const api = {
    get alive() { return alive; },
    ask(t, ...snd) { $('.ask', SG).innerHTML = `${snd.length ? `<button class="spk" id="srep" aria-label="ฟังอีกครั้ง">${I.spk}</button>` : ''}<span>${esc(t)}</span>`; if (snd.length) $('#srep').onclick = () => play(...snd); },
    miss(s) { if (!missed) { missed = true; bad++; bads.add(i); } if (s) st.err[s] = (st.err[s] || 0) + 1; },
    good(s) { if (s && st.err[s]) st.err[s] = Math.max(0, st.err[s] - .5); },
    next() { if (!alive) return; missed = false; i++; $('.prog i', SG).style.width = Math.min(100, i / o.n * 100) + '%'; if (i >= o.n) return end(); box.innerHTML = ''; box.className = 'box'; hush(); o.step(i, box, api); }
  };
  const quit = () => { alive = false; hush(); stopMic(); SG.hidden = true; SG.innerHTML = ''; $('#app').inert = false; route(); };
  const end = () => {
    alive = false; stopMic(); const n = o.score ? o.score(bad) : bad === 0 ? 3 : bad / o.n <= .4 ? 2 : 1, was = o.snd && full(o.snd);
    st.stars[o.key] = Math.max(st.stars[o.key] || 0, n); const d = day(); d.n++; if (!d.done.includes(o.skill)) d.done.push(o.skill); save();
    const born = o.snd && !was && full(o.snd), z = born && un(o.snd), nx = o.snd && FOUR.find(k => !st.stars[o.snd + '.' + k]);
    $('.ask', SG).innerHTML = ''; $('#sk').remove(); tada(); confetti();
    box.innerHTML = `<div class="fin pop">${o.sum ? o.sum(bads) : born ? pic(z.zi) + `<h2>ได้${esc(z.zt)} ${['', 'เข้าสวนแล้ว', 'เข้าฟาร์มแล้ว', 'มาอยู่บนเกาะแล้ว'][z.lv]}!</h2><p class="say s">${esc(nm(z.id))}</p>` : `<h2>เก่งมาก ${esc(st.names[0])}!</h2>`}${stars(n)}<div class="row"><button class="btn alt" id="fa">${I.re} เล่นอีกครั้ง</button>${nx ? `<button class="btn" id="fn" style="--c:${SK[nx][1]}">ไปต่อ: ${SK[nx][0]} ${I.next}</button>` : `<button class="btn" id="fn" style="--c:var(--jungle)">${I.ok} เสร็จแล้ว</button>`}</div></div>`;
    $('#fa').onclick = () => o.re ? o.re() : stage(o.again ? o.again() : o); $('#fn').onclick = () => { if (nx) { quit(); GO[nx](o.snd); } else quit(); };
    play(300, ...(born ? [ui('animal'), z.zt] : [ui(st.names[0] === 'ลาเต้' ? pick(['great', 'well', 'wow', 'done']) : pick(['great', 'wow', 'done']))]));
  };
  $('#sx').onclick = quit; $('#sk').onclick = () => { api.miss(); api.next(); }; api.quit = quit; api.next(); return api;
};
addEventListener('keydown', e => { if (e.key === 'Escape' && !SG.hidden) $('#sx')?.click(); });
// ข้อเลือกตอบ
const choose = (box, api, { opts, ok, html, cls = '', label, good, sound, after, done: onOk, fail }) => {
  const n = opts.length, d = document.createElement('div'); d.className = `opts ${cls} ${n === 3 ? 'k3' : ''} ${n > 4 ? 'many' : ''}`; d.style.setProperty('--n', n > 4 ? 3 : n); d.style.setProperty('--m', Math.max(3, ...opts.map(o => width(String(o)))));
  d.innerHTML = opts.map((o, i) => `<button data-i="${i}" class="${cls.startsWith('pics') ? '' : 'let'}" aria-label="${esc(label ? label(o) : o)}">${html(o)}</button>`).join(''); box.append(d); let done = false;
  d.onclick = async e => {
    const b = e.target.closest('button'); if (!b || done || b.disabled) return;
    if (opts[b.dataset.i] === ok) { done = true; b.classList.add('yes', 'pop'); onOk?.(); ding(); api.good(sound); await wait(250); await play(...(after || []), 120, praise()); if (api.alive) { await wait(150); if (d.isConnected) api.next(); } }
    else { b.classList.add('no', 'shake'); b.disabled = true; buzz(); api.miss(sound); fail?.(); await wait(260); play(ui('again'), 150, ...(good || [])); }
  };
};
const txt = o => `<span class="abc">${esc(o)}</span>`;

/* เลือกตัวลวง: ไม่เอาเสียงซ้ำ ภาพซ้ำ หรือภาพที่ชวนสับสน */
const PH = {}; 'ข ฃ ค ฅ ฆ|ฉ ช ฌ|ซ ศ ษ ส|ญ ย|ฎ ด|ฏ ต|ฐ ถ ฑ ฒ ท ธ|ณ น|ผ พ ภ|ฝ ฟ|ล ฬ|ห ฮ'.split('|').forEach((g, i) => g.split(' ').forEach(c => { PH[c] = i + 1; }));
const same = (a, b) => a === b || (PH[a] && PH[a] === PH[b]); // พยัญชนะเสียงเดียวกัน
const FC = {}; 'ง|น ณ ญ ร ล ฬ|ม|ย|ว|ก ข ค ฆ|ด จ ช ซ ฎ ฏ ฐ ฑ ฒ ต ถ ท ธ ศ ษ ส|บ ป พ ฟ ภ'.split('|').forEach((g, i) => g.split(' ').forEach(c => { FC[c] = i + 1; }));
const KIN = {}; 'ขวด นม แก้ว ถ้วย ชา กา|ต้นไม้ เฌอ ป่า สวน ปลูก|ซุป ก๋วยเตี๋ยว โจ๊ก กระทะ|หญิง แม่ คุณแม่ น้องสาว ผม บัณฑิต ครู คุณครู ศิลปิน|คน พ่อ คุณพ่อ เด็ก พี่ชาย หนวด|ผู้เฒ่า คุณตา ฤๅษี|ยาย คุณยาย|เงิน เหรียญ|รถ รถยนต์ รถบัส รถไฟ|เรือ สำเภา แพ|ภูเขา เขา|เมฆ ฝน ฝนตก มีเมฆ ลม ลมแรง ควัน|ทะเล คลื่น น้ำ ก๊อกน้ำ อ่าง|ดาว กลางคืน พระจันทร์|ดวงอาทิตย์ แดดออก กลางวัน ร้อน|ว่าว จุฬา|กระทะ ไข่ดาว ไข่|ยิ้ม ดีใจ สุข หัวเราะ|เสียใจ ร้องไห้ โมโห|นอน หลับ เตียง|เดิน วิ่ง ยืน|ไฟ ไฟฉาย โคมไฟ เทียน|กลอง ฆ้อง|ไก่ ลูกเจี๊ยบ|นก เป็ด ไก่|วัว ควาย|แกะ แพะ|เสือ แมว สิงโต|ปลา ฉลาม โลมา วาฬ|ปู กุ้ง|หมึก ปลาหมึก|มด ผึ้ง ยุง แมงมุม เล็ก|ถุง กระเป๋า ตะกร้า|เสื้อ ผ้า กางเกง กระโปรง|ปาก เลีย|มือ แขน|ขา เท้า รองเท้า|ขนมปัง ขนม เค้ก|ส้ม มะม่วง มะนาว|แดง ส้ม|หนังสือ อ่าน สมุด|เขียน ดินสอ|หีบ กล่อง|ผัก หญ้า ใบไม้ ปลูก|ยักษ์ ผี|ขึ้น ซ้าย ขวา ลง|โรงเรียน บ้าน อยู่ ตึก|บัว ดอกไม้|ฐาน พาน|ชฎา มณโฑ ยักษ์|เณร คน เด็ก ทหาร|เก้าอี้ โต๊ะ เบาะ|ช้าง ใหญ่|หมา หมู หมี|หนู กระต่าย|ภาพ ศิลปิน สี|ช้า หอย|หมวก|โซ่ เชือก|ฟ้า สีฟ้า น้ำ|หิน ภูเขา อิฐ|นาฬิกา ปฏิทิน|พระจันทร์ กล้วย'.split('|').forEach((g, i) => g.split(' ').forEach(w => (KIN[w] ||= []).push(i)));
const kin = (a, b) => KIN[a]?.some(i => KIN[b]?.includes(i));
const NOPIC = new Set('เฌอ ฉีดยา ให้ อยู่ อยาก อย่า ใหญ่ ใจ เบา ตรวจ เลข เกลือ เล็ก สุข ควัน สวน ใน'.split(' '));
const learned = () => { const L = U(); return L.slice(0, Math.max(12, L.findIndex(s => s.id === st.cur) + 1, ...L.map((s, i) => got(s.id) ? i + 1 : 0))); };
const exOf = id => { const e = un(id).ex.filter(w => !NOPIC.has(w)); return shuf(e.length ? e : un(id).ex); };
const exPool = () => uniq(learned().flatMap(s => s.ex)).filter(w => !NOPIC.has(w));
const distract = (w, n, pool, bad = () => false) => { const u = new Set([W[w][0]]), out = []; for (const x of shuf(pool)) { if (out.length === n) break; if (W[x] && x !== w && !u.has(W[x][0]) && !kin(x, w) && !out.some(o => kin(o, x)) && !bad(x)) { u.add(W[x][0]); out.push(x); } } return out; };
const others = (id, n, bad = () => false) => { const me = un(id), out = [], P = shuf((me.lv === 1 && learned().filter(s => s.t === me.t).length > 5 ? learned() : unitsOf(me.lv)).filter(s => s.t === me.t)); for (const s of P) { if (out.length === n) break; if (s.id === id || s.snd === me.snd && s.t !== 'c' || bad(s) || (id + s.id).match(/^(2ai2ay|2ay2ai)$/)) continue; out.push(s.id); } if (out.length < n) for (const s of shuf(unitsOf(me.lv).filter(s => s.t === me.t))) { if (out.length === n) break; if (s.id !== id && !out.includes(s.id) && !bad(s)) out.push(s.id); } return out; };
const twins = (c, n) => { const t = shuf(TWIN[c] || []), r = shuf(S.filter(s => s.t === 'c' && s.sp !== c && !t.includes(s.sp)).map(s => s.sp)); return [...t, ...r].slice(0, n); };
const lead = w => w.replace(/^[เแโใไ]/, '')[0]; // พยัญชนะต้นของคำ
const starts = id => exOf(id).filter(w => lead(w) === un(id).sp);
const allTok = id => new Set(un(id).say.split(' ')), said = (id, w) => [...allTok(id)].some(x => x === w || (W[x] && (W[x][0] === W[w][0] || kin(x, w))));
const sentPics = id => { const s = un(id), p = distract(s.key, 2, exPool().concat(unitsOf(s.lv).map(u => u.key)), w => said(id, w) || NOPIC.has(w)); return shuf([s.key, ...p]); };
const place = (a, z) => { const p = { ใน: 24, บน: 6, ใต้: 52 }[z], an = `<svg x="29" y="${p}" width="42" height="42" viewBox="0 0 32 32">${PIC[W[a][0]]}</svg>`, bx = z === 'ใต้' ? '<path d="M14 18h72v30H14z" fill="#C98848"/><path d="M14 18h72v8H14z" fill="#E0A766"/><path d="M18 48h8v44h-8zM74 48h8v44h-8z" fill="#A0672F"/>' : '<path d="M16 52h68v40H16z" fill="#C98848"/>', top = z === 'ใน' ? '<path d="M16 52l-10 12M84 52l10 12" stroke="#A0672F" stroke-width="5" stroke-linecap="round"/>' : z === 'บน' ? '<path d="M12 46h76v9H12z" fill="#E0A766"/>' : ''; return `<svg viewBox="0 0 100 96">${z === 'ใน' ? '<path d="M20 44h60v10H20z" fill="#7F4E1F"/>' + an + bx + top : z === 'บน' ? bx + top + an : bx + an}</svg>`; };
const picsOf = p => { const m = p.match(/^(\d):(.+)/), q = p.match(/^@(.+)-(.+)/); return q ? place(q[2], q[1]) : wpic(m[2]).repeat(+m[1]); };

/* ส่วนของคำที่กำลังเรียน: ระบายสี หรือเว้นช่องให้เติม */
const hot = (w, id) => {
  const s = id && un(id), x = s && EX[id]?.[w]; if (!s) return esc(w);
  if (x?.hl) return esc(x.hl[0]) + `<mark>${esc(x.hl[1])}</mark>` + esc(x.hl[2]);
  const re = s.t === 'c' ? new RegExp(`${s.sp}[${MK}ำ]*`) : s.t === 'n' ? new RegExp(`.[${MK}]*${s.sp[1]}ำ?`) : null, m = re && w.match(re);
  return m ? esc(w.slice(0, m.index)) + `<mark>${esc(m[0])}</mark>` + esc(w.slice(m.index + m[0].length)) : esc(w);
};
const FIN = ['ง', 'น', 'ม', 'ย', 'ว', 'ก', 'ด', 'บ'], CLU = ['กร', 'กล', 'ขว', 'คว', 'ปล', 'ปร', 'พล', 'ตร'], HO = ['หม', 'หน', 'หล', 'หว'];
const strip = t => t.replace(new RegExp(`[${MK}ำ]`, 'g'), '');
// คืน {ok, opts, mask} หรือ null ถ้าบทนี้ไม่มีช่องให้เติม
const gapOf = (id, w) => {
  const s = un(id), x = EX[id]?.[w];
  if (s.t === 'c') { const m = w.match(new RegExp(`${s.sp}[${MK}ำ]*`)); if (!m) return null; return { ok: s.sp, opts: [s.sp, ...others(id, 2, o => same(o.sp, s.sp)).map(o => un(o).sp)], mask: w.slice(0, m.index) + '_' + w.slice(m.index + m[0].length) }; }
  if (s.t === 'v' && x?.mask) return { ok: s.sp, opts: [s.sp, ...others(id, 2).map(o => un(o).sp)], mask: x.mask };
  if (s.t === 'n' && w.includes(s.sp[1])) return { ok: s.sp, opts: ['อ่', 'อ้', 'อ๊', 'อ๋'], mask: w.replace(s.sp[1], ''), tone: true };
  if (!x?.hl || id === '3kar' || id === '3oy') return null; const t = strip(x.hl[1]);
  if (s.t === 'f') return { ok: t, opts: [t, ...shuf(FIN.filter(f => FC[f] !== FC[t])).slice(0, 2)], mask: x.mask };
  if (s.t === 'k') return { ok: t, opts: [t, ...shuf(CLU.filter(c => c[0] !== t[0])).slice(0, 2)], mask: x.mask };
  return { ok: t, opts: [t, ...shuf(HO.filter(c => c !== t)).slice(0, 2)], mask: x.mask };
};
const maskHtml = m => m.split('_').map((p, i) => esc(i ? p.replace(new RegExp(`^[${MK}]+`), '') : p)).join('<i class="gap"></i>');
const toks = (t, cls = '') => `<div class="say s line ${cls}">${t.split(' ').map(w => w === '_' ? SPC : `<button>${esc(w)}</button>`).join('<wbr>')}</div>`;
const tapLine = box => { const l = $('.line', box); if (l) l.onclick = async e => { const b = e.target.closest('button'); if (!b) return; b.classList.add('hot'); await play(b.textContent); b.classList.remove('hot'); }; };

const Q = {
  // ฟังเสียง แล้วเลือกตัวอักษร
  snd: (id, box, api) => { const s = un(id), p = full1(id); if ('xkh'.includes(s.t)) return Q.hw(id, exOf(id)[0], box, api); api.ask(s.t === 'c' ? 'เสียงนี้คือตัวไหน' : s.t === 'v' ? 'เสียงนี้คือสระไหน' : s.t === 'n' ? 'วรรณยุกต์นี้คือตัวไหน' : 'มาตรานี้คือตัวไหน', p); play(ui('which'), 200, p, 400, p); const L = s.t === 'c' ? [s.sp, ...uniq([...twins(s.sp, 2), ...others(id, 3).map(o => un(o).sp)]).filter(c => c !== s.sp).slice(0, 3)] : [s.sp, ...others(id, 3).map(o => un(o).sp)]; choose(box, api, { opts: shuf(L), ok: s.sp, sound: id, html: o => `<span class="abc">${fz(o)}</span>`, good: [p], after: [p] }); },
  // ฟังคำ แล้วแตะภาพ
  pic: (id, w, box, api) => { api.ask('ฟังแล้วแตะภาพให้ถูก', w); play(ui('pic'), 200, w, 400, w); choose(box, api, { cls: 'pics', opts: shuf([w, ...distract(w, 3, exPool())]), ok: w, sound: id, html: wpic, label: () => 'ภาพ', good: [w], after: [w] }); },
  // คำขึ้นต้นด้วยตัวไหน
  inw: (id, w, box, api) => { const s = un(id); if (s.t !== 'c' || lead(w) !== s.sp) return Q.gap(id, w, box, api); api.ask('คำนี้ขึ้นต้นด้วยตัวไหน', w); play(ui('first'), 200, w, 400, w); box.innerHTML = `<div class="hint">${wpic(w)}</div>`; choose(box, api, { opts: shuf([s.sp, ...others(id, 2, o => same(o.sp, s.sp)).map(o => un(o).sp)]), ok: s.sp, sound: id, html: txt, good: [w, 200, s.snd], after: [s.snd, 200, w] }); },
  // เติมตัวที่หายไป
  gap: (id, w, box, api) => {
    const g = gapOf(id, w); if (!g) return Q.hw(id, w, box, api); api.ask(g.tone ? 'คำนี้ใช้วรรณยุกต์อะไร' : 'เติมตัวที่หายไป', w); play(ui(g.tone ? 'tone' : 'gap'), 200, w, 400, w);
    box.innerHTML = `<div class="hint sm">${wpic(w)}</div><div class="say" id="gw">${maskHtml(g.mask)}</div>`;
    choose(box, api, { opts: g.tone ? g.opts : shuf(g.opts), ok: g.ok, sound: id, html: o => `<span class="abc">${fz(o)}</span>`, good: [w], after: [w], done: () => { $('#gw').innerHTML = hot(w, id); $('#gw').classList.add('pop'); } });
  },
  // ฟังคำ แล้วเลือกคำที่เขียนถูก
  hw: (id, w, box, api) => { api.ask('แตะคำที่ได้ยิน', w); play(ui('word'), 200, w, 400, w); const P = uniq(unitsOf(lvOf(id)).flatMap(s => s.ex)).filter(x => x !== w), near = shuf(P.filter(x => lead(x) === lead(w) || Math.abs(width(x) - width(w)) < 2)); choose(box, api, { cls: 'tx', opts: shuf([w, ...uniq([...near, ...shuf(P)]).slice(0, 2)]), ok: w, sound: id, html: txt, good: [w], after: [w] }); },
  // อ่านคำเอง แล้วเลือกภาพ
  rw: (id, w, box, api) => { api.ask('อ่านคำนี้ แล้วแตะภาพ'); box.innerHTML = `<div class="say">${hot(w, id)}</div>`; const l = lead(w); choose(box, api, { cls: 'pics', opts: shuf([w, ...distract(w, 2, exPool(), x => lvOf(id) === 1 && lead(x) === l)]), ok: w, sound: id, html: wpic, label: () => 'ภาพ', good: [], after: [w] }); },
  // ตัวนี้คือตัวอะไร
  name: (id, box, api) => { const s = un(id); api.ask('ตัวนี้คือตัวอะไร'); play(ui('name')); box.innerHTML = `<div class="say big1">${s.sp}</div>`; choose(box, api, { cls: 'pics cap', opts: shuf([s.zt, ...distract(s.zt, 2, S.filter(x => x.t === 'c' && x.snd !== s.snd).map(x => x.zt))]), ok: s.zt, sound: id, html: o => wpic(o), label: () => 'ภาพ', good: [s.snd], after: [full1(id)] }); },
  // ภาพไหนขึ้นต้นด้วยตัวนี้
  start: (id, w, box, api) => { const s = un(id); if (lead(w) !== s.sp) return Q.name(id, box, api); api.ask('ภาพไหนขึ้นต้นด้วยตัวนี้', s.snd); play(ui('start'), 200, s.snd); box.innerHTML = `<div class="say big1">${s.sp}</div>`; choose(box, api, { cls: 'pics', opts: shuf([w, ...distract(w, 2, uniq(S.filter(x => x.t === 'c').flatMap(x => x.ex)).filter(x => !NOPIC.has(x)), x => same(lead(x), s.sp))]), ok: w, sound: id, html: wpic, label: () => 'ภาพ', good: [s.snd], after: [s.snd, 200, w] }); },
  // หาตัวที่เหมือนกันท่ามกลางตัวที่หน้าตาคล้าย
  find: (id, box, api) => { const s = un(id); api.ask('หาตัวนี้ให้เจอ', full1(id)); play(ui('find'), 200, full1(id)); box.innerHTML = `<div class="say big1 tgt">${s.sp}</div>`; choose(box, api, { opts: shuf([s.sp, ...twins(s.sp, 5)]), ok: s.sp, sound: id, html: txt, good: [], after: [full1(id)] }); },
  // อ่านประโยค แล้วเลือกภาพ
  sent: (id, box, api) => { const s = un(id); api.ask('อ่านประโยค แล้วแตะภาพที่อยู่ในประโยค'); play(ui('sent')); box.innerHTML = toks(s.say, s.lv < 3 ? 'sp' : ''); tapLine(box); choose(box, api, { cls: 'pics', opts: sentPics(id), ok: s.key, sound: id, html: wpic, label: () => 'ภาพ', good: [s.say], after: [s.say] }); },
  // ฟังประโยค แล้วเลือกภาพ
  hs: (id, box, api) => { const s = un(id); api.ask('ฟังประโยค แล้วแตะภาพที่ได้ยิน', s.say); play(ui('pic'), 200, s.say, 600, s.say); choose(box, api, { cls: 'pics', opts: sentPics(id), ok: s.key, sound: id, html: wpic, label: () => 'ภาพ', good: [s.say], after: [s.key] }); },
  rid: (r, box, api) => { api.ask('อะไรเอ่ย ฟังคำใบ้แล้วทาย', r.t); play(ui('riddle'), 200, r.t); box.innerHTML = `<p class="say s" id="rt" hidden>${line(esc(r.t))}</p>`; choose(box, api, { cls: 'pics', opts: shuf([r.a, ...r.o]), ok: r.a, html: wpic, label: () => 'ภาพ', good: [r.t], after: [r.a], fail: () => { $('#rt').hidden = false; } }); },
  fil: (g, box, api) => { const [a, b] = g.t.split('___'), all = g.t.replace('___', g.a); api.ask('คำไหนหายไป'); play(ui('fill')); box.innerHTML = `<div class="gp">${picsOf(g.p)}</div><div class="say s">${line(esc(a.trim()))} <i class="gap w" id="gx"></i> ${line(esc(b.trim()))}</div>`; choose(box, api, { cls: 'tx', opts: shuf([g.a, ...g.o]), ok: g.a, html: txt, good: [], after: [all], done: () => { const x = $('#gx'); x.textContent = g.a; x.classList.add('in'); }, fail: () => { if (!$('.tip', box)) box.insertAdjacentHTML('beforeend', `<p class="note tip">${esc(GTIP[g.h] || g.h)}</p>`); } }); },
  op: ([a, b], box, api) => { api.ask('คำตรงข้ามคือคำไหน', a); play(ui('opp'), 200, a); const P = OPP.flat().filter(w => w !== a && w !== b); box.innerHTML = `<div class="hint sm">${wpic(a)}</div><div class="say s">${esc(a)}</div>`; choose(box, api, { cls: 'pics cap', opts: shuf([b, ...distract(b, 2, P.filter(w => !kin(w, a) && W[w][0] !== W[a][0]))]), ok: b, html: o => wpic(o) + `<span>${esc(o)}</span>`, good: [a], after: [a, 150, b] }); },
  rhy: (g, box, api) => { const [a, b] = shuf(g); api.ask('คำไหนคล้องจองกัน', a); play(ui('rhyme'), 200, a, 400, a); box.innerHTML = `<div class="hint sm">${wpic(a)}</div><div class="say s">${esc(a)}</div>`; choose(box, api, { cls: 'pics cap', opts: shuf([b, ...distract(b, 2, RHYME.filter(x => x !== g).flat().filter(w => W[w][0] !== W[a][0]))]), ok: b, html: o => wpic(o) + `<span>${esc(o)}</span>`, good: [a], after: [a, 100, b] }); },
  tri: (w, L, box, api) => { api.ask('แตะคำที่ได้ยิน', w); play(ui('word'), 200, w, 400, w); choose(box, api, { cls: 'tx', opts: shuf([w, ...shuf(L.filter(x => x !== w)).slice(0, 3)]), ok: w, html: txt, good: [w], after: [w] }); },
  col: (a, z, box, api) => { const s = plTxt(z, a); api.ask('ฟัง แล้วแตะภาพ', s); play(s, 700, s); choose(box, api, { cls: 'pics', opts: shuf(['ใน', 'บน', 'ใต้']), ok: z, html: o => place(a, o), label: () => 'ภาพ', good: [s], after: [] }); }
};
const weakest = (n, not) => { const L = learned().filter(s => s.id !== not); return shuf(shuf(L).sort((a, b) => (st.err[b.id] || 0) - (st.err[a.id] || 0)).slice(0, n * 2)).slice(0, n).map(s => s.id); };
const run = (skill, key, L, more = {}) => stage({ skill, key, n: L.length, step: (i, b, api) => typeof L[i] === 'function' ? L[i](b, api) : Q[L[i][0]](...L[i].slice(1), b, api), ...more });

const GO = {
  listen(id) {
    const mk = () => {
      const s = un(id), e = exOf(id), a = i => e[i % e.length], st1 = starts(id), w = i => (st1.length ? st1 : e)[i % (st1.length || e.length)], r = weakest(2, id);
      const L = s.t === 'c' ? [['snd', id], ['pic', id, a(0)], ['inw', id, w(1)], ['snd', r[0]], ['pic', id, a(2)], ['gap', id, a(0)], ['snd', r[1]], ['snd', id]]
        : s.t === 'n' ? [['snd', id], ['gap', id, a(0)], ['pic', id, a(1)], ['gap', id, a(1)], ['hw', id, a(2)], ['hs', id], ['gap', id, a(2)], ['hs', r[0]]]
          : [['snd', id], ['pic', id, a(0)], ['gap', id, a(1)], ['hw', id, a(2)], ['pic', id, a(1)], ['hs', id], ['gap', id, a(0)], ['hs', r[0]]];
      return { skill: 'listen', snd: id, key: id + '.listen', n: L.length, step: (i, b, api) => Q[L[i][0]](...L[i].slice(1), b, api), again: mk };
    };
    return stage(mk());
  },
  speak(id) {
    const s = un(id), L = [{ pn: s.zi, t: s.sp, th: nm(id), snd: s.t === 'v' ? [s.snd, 250, s.sp] : [full1(id)] }, ...s.ex.slice(0, 4).map(w => ({ p: w, t: w, th: spell(w), snd: [w], hot: id })), { pn: W[s.key][0], t: s.say, th: '', snd: [s.say], long: 1 }];
    sayStage(id + '.speak', L, id);
  },
  read(id) {
    const s = un(id); let J;
    if (s.t === 'c') { const w = starts(id), r = weakest(2, id).filter(isC); J = [['name', id], ['find', id], w.length ? ['start', id, w[0]] : ['name', id], r[0] ? ['name', r[0]] : ['find', id], w.length > 1 ? ['start', id, w[1]] : ['find', id], ['rw', id, w[0] || exOf(id)[0]]]; }
    else { const G = S.filter(x => x.lv === s.lv && x.g === s.g), L = uniq([...s.read, ...shuf(G.flatMap(x => x.read))]).slice(0, 4); J = [...L.map((r, i) => (b, api) => blendStep(r, !i, id, b, api)), ['sent', id]]; if (s.lv > 1) J.push(['sent', pick(G.filter(x => x !== s)).id]); }
    run('read', id + '.read', J, { snd: id });
  },
  write(id) {
    const s = un(id), t = (x, g, snd) => (b, api) => trace(x, g, b, api, snd), bd = r => (b, api) => build(r, b, api); let J;
    if (s.t === 'c') { const e = exOf(id); J = [t(s.sp, 1, [full1(id)]), t(s.sp, 1, [full1(id)]), t(s.sp, 0, [full1(id)]), ['gap', id, e[0]], ['gap', id, e[e.length - 1]]]; }
    else {
      const B = shuf(s.read).slice(0, 3), w = [...s.read.map(r => seg2(r).w), ...s.ex].filter(x => width(x) < 5).sort((a, b) => width(a) - width(b));
      J = [...('vn'.includes(s.t) ? [t(s.sp, 1, [full1(id)])] : []), t(w[0] || s.key, 1, [w[0] || s.key]), ...B.map(bd)]; if (s.lv > 1) J.push((b, api) => order(id, b, api));
    }
    run('write', id + '.write', J, { snd: id });
  }
};

/* พูด: ฟังต้นแบบ อัดเสียง ฟังเทียบ */
let mic = null, micBad = false;
const stopMic = () => { mic?.getTracks().forEach(t => t.stop()); mic = null; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* - */ } };
const record = async (ms, on) => {
  if (micBad || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return null;
  try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch (e) { /* - */ }
  try { mic ||= await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { micBad = true; stopMic(); return null; }
  const r = new MediaRecorder(mic), ch = []; r.ondataavailable = e => ch.push(e.data); on(() => r.state !== 'inactive' && r.stop());
  return new Promise(z => { r.onstop = () => z(new Blob(ch, { type: r.mimeType })); r.start(); setTimeout(() => r.state !== 'inactive' && r.stop(), ms); });
};
const RD = {}; S.forEach(s => s.read.forEach(r => { const g = seg2(r); RD[g.w] ||= g; }));
// คำอ่านสะกด เช่น ปอ อู ปู
const seqOf = g => { const b = baseOf(g), core = g.parts.filter(p => p.s && p.k !== 'n').map(p => p.s), t = g.parts.find(p => p.k === 'n'); return t ? [...core, b, t.s, g.w] : [...core, g.w]; };
const spell = w => RD[w] ? seqOf(RD[w]).join(' - ') : '';
const sayStage = (k, L, snd) => {
  let tried = 0;
  stage({
    skill: 'speak', snd, key: k, n: L.length, score: () => tried >= L.length ? 3 : tried >= L.length / 2 ? 2 : 1, step(i, box, api) {
      const c = L[i]; let url = null, did = false; api.ask(c.q ? 'ฟังคำถาม แล้วตอบ' : 'ฟังแล้วพูดตาม', ...c.snd);
      box.innerHTML = `${c.q ? `<div class="bub"><button aria-label="ฟังคำถาม" id="sq">${I.spk}</button><span>${line(esc(c.q))}</span></div>` : ''}<div class="hint">${pic(c.pn || W[c.p][0])}</div><div class="say ${c.long ? 's' : ''}">${c.hot ? hot(c.t, c.hot) : line(esc(c.t))}</div>${c.th ? `<p class="th">${esc(c.th)}</p>` : ''}
       <div class="row"><button class="btn rec" id="sr">${I.mic}<span>${micBad ? 'ตาหนูพูด' : 'อัดเสียงหนู'}</span></button><button class="btn alt" id="sp" hidden>${I.play} ฟังเสียงหนู</button><button class="btn" id="sn" style="--c:var(--read)" hidden>${I.ok} พูดได้แล้ว</button></div><p class="note" id="sm" hidden></p>`;
      if (c.q) { $('#sq').onclick = () => play(c.q); play(c.q, 500, ...c.snd); } else play(...(i ? [] : [ui('say'), 200]), ...c.snd, 500, ...c.snd);
      const R = $('#sr'); let stop = null, on = false;
      R.onclick = async () => {
        if (stop) return stop(); if (on) return; on = true; hush(); const lab = $('span', R); let b = null; R.classList.add('live'); lab.textContent = 'พูดเลย...';
        b = await record(c.long ? 7000 : 3500, f => { stop = f; beep([880], .1); lab.textContent = 'แตะเมื่อพูดจบ'; });
        if (!R.isConnected) return; if (!b) { await play(ui('turn')); await wait(c.long ? 3500 : 2200); }
        stop = null; on = false; R.classList.remove('live'); lab.textContent = 'พูดอีกที'; if (!did) { did = true; tried++; } $('#sn').hidden = false;
        if (b) { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); $('#sp').hidden = false; if (await play(...c.snd)) $('#sp').click(); }
        else { const m = $('#sm'); m.hidden = false; m.textContent = WEB ? 'ยังใช้ไมโครโฟนไม่ได้ ให้กดอนุญาตไมโครโฟนของเว็บนี้ในเบราว์เซอร์ แล้วเปิดหน้านี้ใหม่ ระหว่างนี้ให้ผู้ใหญ่ช่วยฟังแล้วกด “พูดได้แล้ว”' : 'เครื่องนี้อัดเสียงไม่ได้ ให้ผู้ใหญ่ช่วยฟังแล้วกด “พูดได้แล้ว” ถ้าอยากอัดเสียง ลองเปิดหน้านี้ใน Safari หรือ Chrome แล้วอนุญาตไมโครโฟน'; }
      };
      $('#sp').onclick = () => { hush(); const a = new Audio(url); a.play().catch(() => { }); }; $('#sn').onclick = async () => { ding(); await play(praise()); if (R.isConnected) api.next(); };
    }
  });
};

/* อ่าน: แตะทีละเสียง ต่อเป็นคำ แล้วเลือกภาพ */
const tileH = (p, j) => `<button class="tile ${p.k}" data-j="${j}" aria-label="${p.s === null ? 'ไม่ออกเสียง' : 'เสียง ' + p.s}">${esc(p.g)}</button>`;
const blendStep = (r, intro, id, box, api) => {
  const g = seg2(r), ps = g.parts, hit = new Set(), seq = seqOf(g), snd = seq.slice(0, -1).flatMap(x => [x, 90]); api.ask('แตะทีละเสียง แล้วอ่านรวมเป็นคำ', ...snd);
  box.innerHTML = `<div class="tiles">${ps.map(tileH).join('')}</div><div id="bx"><button class="btn" id="bg" style="--c:var(--read)">${I.play} ฟังสะกดคำ</button></div>`;
  if (intro) play(ui('blend')); let shown = false;
  const show = () => {
    if (shown || !$('#bx')) return; shown = true; const P = W[g.w] && !NOPIC.has(g.w) ? distract(g.w, 2, exPool().concat(learned().flatMap(s => s.read.map(x => seg2(x).w)))) : [];
    if (P.length === 2) { $('#bx').innerHTML = `<div class="say pop">${esc(g.w)}</div>`; api.ask('คำนี้คือภาพไหน', ...snd); choose(box, api, { cls: 'pics', opts: shuf([g.w, ...P]), ok: g.w, sound: id, html: wpic, label: () => 'ภาพ', good: snd, after: [g.w] }); }
    else { $('#bx').remove(); api.ask('รวมกันแล้วเป็นคำไหน', ...snd); const O = uniq(shuf([...un(id).read, ...unitsOf(lvOf(id)).filter(s => s.t === un(id).t).flatMap(s => s.read)]).map(x => seg2(x)).filter(x => x.w !== g.w).sort((a, b) => (b.parts[0].g === ps[0].g) - (a.parts[0].g === ps[0].g)).map(x => x.w)).slice(0, 2); choose(box, api, { cls: 'tx', opts: shuf([g.w, ...O]), ok: g.w, sound: id, html: txt, good: snd, after: [g.w] }); }
  };
  $('.tiles', box).onclick = async e => { const t = e.target.closest('.tile'); if (!t) return; t.classList.add('lit'); setTimeout(() => t.classList.remove('lit'), 600); hit.add(t.dataset.j); const p = ps[t.dataset.j], ok = await play(...(p.s ? [p.s] : [200])); if (ok && hit.size === ps.length && t.isConnected) { await wait(250); show(); } };
  $('#bg').onclick = async () => { const T = $$('.tile', box); for (const [j, p] of ps.entries()) { if (p.k === 'n') continue; if (!T[j]?.isConnected) return; T[j].classList.add('lit'); const ok = await play(...(p.s ? [p.s] : [250]), 60); T[j].classList.remove('lit'); if (!ok) return; } const n = ps.findIndex(p => p.k === 'n'); if (n >= 0) { if (!await play(baseOf(g), 80)) return; T[n].classList.add('lit'); const ok = await play(ps[n].s, 80); T[n].classList.remove('lit'); if (!ok) return; } if (box.isConnected) show(); };
};

/* เขียน: ลากตามลำดับเส้น เริ่มจากหัว */
const NS = 'http://www.w3.org/2000/svg', TALL = 'ปฝฟฬ';
// จัดวางตัวอักษร สระบนล่าง และวรรณยุกต์: คืนรายการเส้น [เส้น, ตำแหน่ง x, ตำแหน่ง y] และความกว้าง
const layout = t => {
  const out = []; let x = 0, base = '', up = false; t = t.replace(/([่้๊๋])ำ/g, 'ํ$1า').replace(/ำ/g, 'ํา');
  for (const c of t) {
    if (c === ' ') { x += 42; continue; } const g = STROKE[c]; if (!g) continue;
    if (MK.includes(c)) { const low = 'ุู'.includes(c), hi = !low && up && '่้๊๋์'.includes(c), dx = !low && TALL.includes(base) && base !== 'ฬ' ? -17 : 0; if (low && 'ญฐ'.includes(base)) out.splice(out.findLastIndex(o => o[3] === base), 1); g.slice(1).forEach(d => out.push([d, x + dx, hi ? -41 : low && 'ฎฏ'.includes(base) ? 24 : 0, c])); if ('ิีึืัํ็'.includes(c)) up = true; }
    else { g.slice(1).forEach(d => out.push([d, x, 0, c])); x += g[0]; base = c; up = false; }
  }
  return { L: out, w: x };
};
const canWrite = c => c === ' ' || STROKE[c] || c === 'ำ';
const trace = (txt0, guide, box, api, snd, head = '') => {
  const lay = txt0.d ? { L: [[txt0.d, 0, 0]], w: 130 } : layout(txt0), name = txt0.t || txt0; api.ask(guide ? 'ลากตามเส้น เริ่มที่จุดสีแดง' : 'ลองเขียนเอง เริ่มที่จุดสีแดง', ...snd); if (guide) play(ui(width(name) > 2 && !txt0.d ? 'tw' : 'trace'), 150, ...snd); else play(ui('free'), 150, ...snd);
  let x0 = 0, x1 = lay.w, y0 = 52, y1 = 158; lay.L.forEach(([d, ox, oy]) => { const n = d.match(/-?[\d.]+/g).map(Number); for (let i = 0; i + 1 < n.length; i += 2) { x0 = Math.min(x0, n[i] + ox); x1 = Math.max(x1, n[i] + ox); y0 = Math.min(y0, n[i + 1] + oy); y1 = Math.max(y1, n[i + 1] + oy); } });
  x0 -= 16; x1 += 16; y0 -= 14; y1 += 14; const L0 = x0 - 400, L1 = x1 + 400;
  box.innerHTML = `${head}<svg id="trace" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" role="img" aria-label="ลากเส้น ${esc(name)}"><g stroke-width="1.300">${txt0.d ? '' : `<path d="M${L0} 60H${L1}" stroke="#9BC7F2" stroke-dasharray="5 5"/><path d="M${L0} 105H${L1}" stroke="#DDE5E2" stroke-dasharray="3 6"/><path d="M${L0} 150H${L1}" stroke="#F09A8E" stroke-width="1.800"/>`}</g><g id="gs"></g></svg>`;
  const sv = $('#trace'), G = $('#gs'), el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
  const base = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, SS = lay.L.map(([d, ox, oy]) => ({ d, ox, oy, g: el('g', { transform: `translate(${ox} ${oy})` }, G) }));
  SS.forEach(s => { if (s.d[0] === '.') { const [x, y] = s.d.slice(1).split(' '); s.dot = [+x, +y]; el('circle', { cx: x, cy: y, r: 7, fill: guide ? '#DCCDF0' : '#EFE8F7' }, s.g); } else { s.bg = el('path', { d: s.d, ...base, stroke: guide ? '#D9C8F0' : '#EFE8F7', 'stroke-width': guide ? 11 : 7 }, s.g); s.len = s.bg.getTotalLength(); s.pts = Array.from({ length: Math.ceil(s.len / 3) + 1 }, (_, i) => { const p = s.bg.getPointAtLength(Math.min(s.len, i * 3)); return [p.x, p.y]; }); } });
  const sc = () => 1 / Math.max(.2, sv.getScreenCTM().a); // หน่วยภาพต่อพิกเซล: คำยาวบนจอเล็กต้องเผื่อปลายนิ้ว
  let k = 0, at = 0, down = false, off = 0, slips = 0; const top = el('g', {}, G);
  const cue = () => {
    top.innerHTML = ''; const s = SS[k]; if (!s) return; const p = s.dot || s.pts[at], t = el('g', { transform: `translate(${s.ox} ${s.oy})` }, top);
    if (!s.dot) { if (guide) el('path', { d: s.d, ...base, stroke: '#fff', 'stroke-width': 1.600, 'stroke-dasharray': '1 6' }, t); const q = s.pts[Math.min(at + 4, s.pts.length - 1)], a = Math.atan2(q[1] - p[1], q[0] - p[0]); el('path', { d: 'M10 -4L16 0L10 4', ...base, stroke: '#E2452F', 'stroke-width': 3, transform: `translate(${p[0]} ${p[1]}) rotate(${a * 57.300})` }, t); }
    el('circle', { cx: p[0], cy: p[1], r: 6, fill: '#FF5A47', stroke: '#fff', 'stroke-width': 1.800 }, t);
  };
  const fill = s => { s.ink ||= el('path', { d: s.d, ...base, stroke: '#7A45BD', 'stroke-width': 8, 'stroke-dasharray': `${s.len} ${s.len}` }, s.g); s.ink.setAttribute('stroke-dashoffset', s.len - Math.min(s.len, at * 3)); };
  const fin = async () => { top.innerHTML = ''; ding(); G.classList.add('pop'); await play(...snd, 150, ui(pick(['great', 'wow']))); if (sv.isConnected) { if (slips > 6) api.miss(); api.next(); } };
  const nextS = () => { k++; at = 0; down = false; if (k >= SS.length) fin(); else { beep([660], .07, .07); cue(); } };
  const pos = e => { const m = sv.getScreenCTM().inverse(), X = e.clientX, Y = e.clientY; return { x: m.a * X + m.c * Y + m.e, y: m.b * X + m.d * Y + m.f }; };
  const move = e => {
    const s = SS[k]; if (!s || s.dot || !down) return; e.preventDefault(); const z = sc(), T = Math.max(11, 13 * z), F = Math.max(28, 30 * z), A = Math.max(6, Math.ceil(9 * z));
    for (const v of (e.getCoalescedEvents?.() || []).concat(e)) { const p = pos(v), x = p.x - s.ox, y = p.y - s.oy; let best = -1; for (let j = at; j <= Math.min(at + A, s.pts.length - 1); j++) if (Math.hypot(s.pts[j][0] - x, s.pts[j][1] - y) < T) best = j; if (best > at) { at = best; off = 0; } else if (Math.hypot(s.pts[at][0] - x, s.pts[at][1] - y) > F) off++; if (at >= s.pts.length - 2) { at = s.pts.length + 1; fill(s); nextS(); return; } }
    fill(s); if (off > 12) { off = 0; slips++; down = false; buzz(); cue(); }
  };
  sv.onpointerdown = e => { const s = SS[k]; if (!s) return; e.preventDefault(); try { sv.setPointerCapture(e.pointerId); } catch (x) { /* - */ } const p = pos(e), q = s.dot || s.pts[at]; if (Math.hypot(q[0] - (p.x - s.ox), q[1] - (p.y - s.oy)) > Math.max(20, 24 * sc())) { cue(); top.firstChild?.classList.add('pop'); return; } if (s.dot) { el('circle', { cx: s.dot[0], cy: s.dot[1], r: 7, fill: '#7A45BD' }, s.g); nextS(); return; } down = true; off = 0; top.innerHTML = ''; fill(s); };
  sv.onpointermove = move; sv.onpointerup = sv.onpointercancel = () => { if (down) { down = false; cue(); } }; cue();
};
// เขียนตามคำบอก: เรียงพยัญชนะ สระ ตัวสะกด วรรณยุกต์
const build = (r, box, api) => {
  const g = seg2(r), ps = g.parts; let at = 0; const set = new Set(ps.map(p => p.g)), ex = [pick(['ก', 'น', 'ม', 'ต', 'ป', 'ล', 'ด', 'ส'].filter(x => !set.has(x))), pick((lv() === 1 ? ['อะ', 'อา', 'อิ', 'อี'] : ['อา', 'อี', 'อู', 'เอ', 'แอ', 'โอ', 'ออ']).filter(x => !set.has(x)))], T = shuf([...ps, ...ex.map(x => ({ g: x, k: x.length > 1 ? 'v' : 'c' }))]);
  const snd = [g.w]; api.ask('ฟังแล้วเรียงให้เป็นคำ', ...snd); play(ui('build'), 200, g.w, 400, g.w);
  box.innerHTML = `${W[g.w] && !NOPIC.has(g.w) ? `<div class="hint sm">${wpic(g.w)}</div>` : ''}<div class="tiles" id="sl">${ps.map(p => `<span class="slot ${p.k}"></span>`).join('')}</div><div class="tiles" id="tl">${T.map(tileH).join('')}</div><div class="say" id="bw" hidden>${esc(g.w)}</div>`;
  $('#tl').onclick = async e => {
    const b = e.target.closest('.tile'); if (!b || b.classList.contains('used') || at >= ps.length) return;
    if (b.textContent === ps[at].g) { const s = $$('.slot', box)[at], p = ps[at]; s.textContent = p.g; s.classList.add('in', 'pop'); b.classList.add('used'); at++; if (at < ps.length) play(...(p.s ? [p.s] : [])); else { $('#tl').remove(); const w = $('#bw'); w.hidden = false; w.classList.add('pop'); ding(); await play(...(p.s ? [p.s] : []), 200, g.w, 150, praise()); if (s.isConnected) api.next(); } }
    else { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); buzz(); api.miss(); play(150, ...(ps[at].s ? [ps[at].s] : [g.w])); }
  };
};
// เรียงคำเป็นประโยค
const order = (id, box, api) => {
  const s = un(id), K = s.say.split(' '); let at = 0, T = shuf(K); if (T.join() === K.join()) T.reverse(); api.ask('ฟัง แล้วเรียงคำให้เป็นประโยค', s.say); play(ui('order'), 200, s.say);
  box.innerHTML = `<div class="hint sm">${wpic(s.key)}</div><div class="sline" aria-live="polite">${K.map(() => '<span></span>').join('')}</div><div class="tiles" id="tl">${T.map(t => `<button class="wt">${esc(t)}</button>`).join('')}</div>`;
  $('#tl').onclick = async e => {
    const b = e.target.closest('.wt'); if (!b || b.classList.contains('used') || at >= K.length) return;
    if (b.textContent === K[at]) { const q = $$('.sline span', box)[at]; q.textContent = K[at]; q.classList.add('in', 'pop'); b.classList.add('used'); at++; if (at < K.length) play(b.textContent); else { ding(); await play(s.say, 200, praise()); if (q.isConnected) api.next(); } }
    else { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); buzz(); api.miss(id); if (at) $$('.sline span', box)[at - 1].classList.add('pop'); }
  };
};
// เขียนชื่อ: ลากทีละตัวพร้อมสระและวรรณยุกต์
const writeWord = (name, k) => { const C = cl(name), L = C.filter(c => c.trim() && layout(c).L.length); if (!L.length) return; stage({ skill: 'write', key: k, n: L.length, step(i, box, api) { let n = -1; const head = `<div class="name">${C.map(c => { const w = L.includes(c) && c.trim(); if (w) n++; return `<span class="${n < i ? 'd' : n === i && w ? 'c' : ''}">${esc(c)}</span>`; }).join('')}</div>`; trace(L[i], 1, box, api, [], head); } }); };
const board = () => {
  let p = '#12323A', lines = [], cur = null;
  stage({
    skill: 'write', key: 'z.board', n: 1, score: () => 3, step(_, box, api) {
      api.ask('กระดานฝึกเขียน'); box.innerHTML = `<canvas id="ink"></canvas><div class="pens">${['#12323A', '#E2452F', '#1F7FD6', '#0B7A5C', '#7A45BD'].map((c, i) => `<button style="--p:${c}" data-c="${c}" aria-label="สี ${i + 1}" aria-pressed="${!i}"></button>`).join('')}<button class="btn alt" id="bu" style="width:auto;border-radius:99px">${I.undo} ย้อน</button><button class="btn alt" id="bc" style="width:auto;border-radius:99px">ลบหมด</button><button class="btn" id="bd" style="width:auto;border-radius:99px;background:var(--read)">${I.ok} เสร็จ</button></div>`;
      const cv = $('#ink'), x = cv.getContext('2d'); const draw = () => {
        const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; if (!r.height) return; if (cv.width !== Math.round(r.width * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); } x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, r.width, r.height);
        const row = Math.min(210, r.height / Math.max(1, Math.round(r.height / 190))); for (let y = 0; y + row <= r.height + 2; y += row) { [[.34, '#9BC7F2', [8, 8]], [.78, '#F09A8E', []]].forEach(([k, c, q]) => { x.beginPath(); x.setLineDash(q); x.lineWidth = 2; x.strokeStyle = c; x.moveTo(0, y + row * k); x.lineTo(r.width, y + row * k); x.stroke(); }); }
        x.setLineDash([]); x.lineCap = x.lineJoin = 'round'; x.lineWidth = 8; for (const l of lines) { x.strokeStyle = l.c; x.beginPath(); l.p.forEach(([a, b], i) => i ? x.lineTo(a * r.width, b * r.height) : x.moveTo(a * r.width, b * r.height)); if (l.p.length === 1) x.lineTo(l.p[0][0] * r.width + .1, l.p[0][1] * r.height); x.stroke(); }
      };
      const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
      cv.onpointerdown = e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = { c: p, p: [at(e)] }; lines.push(cur); draw(); }; cv.onpointermove = e => { if (cur) { cur.p.push(at(e)); draw(); } }; cv.onpointerup = cv.onpointercancel = () => { cur = null; };
      $$('.pens [data-c]').forEach(b => b.onclick = () => { p = b.dataset.c; $$('.pens [data-c]').forEach(o => o.setAttribute('aria-pressed', o === b)); }); $('#bu').onclick = () => { lines.pop(); draw(); }; $('#bc').onclick = () => { lines = []; draw(); }; $('#bd').onclick = () => api.next(); draw(); const ro = new ResizeObserver(draw); ro.observe(cv);
    }
  });
};

/* ฟังคำสั่ง: ระบายสี และเจ้าของสวนสั่ง */
const ART = {
  fish: '<path class="f" d="M16 50C30 24 66 26 78 48L96 32V70L78 54C66 76 30 78 16 50Z"/><circle cx="34" cy="46" r="4" fill="#12323A"/><path d="M52 36c6 8 6 20 0 28" fill="none"/>', ball: '<circle class="f" cx="50" cy="50" r="38"/><path d="M12 50h76M50 12c-22 20-22 56 0 76M50 12c22 20 22 56 0 76" fill="none"/>',
  hat: '<path class="f" d="M26 66c0-44 48-44 48 0z"/><path class="f" d="M8 66c20-8 64-8 84 0 4 10-88 10-84 0z"/>', kite: '<path class="f" d="M50 6L80 40 50 78 20 40Z"/><path d="M50 6v72M20 40h60M50 78c-10 8 10 10 0 18" fill="none"/>',
  star: '<path class="f" d="M50 8l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 39l30-3z"/>', house: '<path class="f" d="M20 46h60v44H20z"/><path class="f" d="M10 48L50 12l40 36z"/><path d="M42 90V64h16v26M28 56h10v10H28zM62 56h10v10H62z" fill="#fff"/>',
  flower: '<path d="M50 56v38M50 80c10-10 18-8 20-6-2 8-12 10-20 6z" fill="#4DB067"/><g class="f"><circle cx="50" cy="20" r="14"/><circle cx="50" cy="56" r="14"/><circle cx="32" cy="38" r="14"/><circle cx="68" cy="38" r="14"/></g><circle cx="50" cy="38" r="10" fill="#fff"/>', balloon: '<path class="f" d="M50 6c40 0 34 52 0 62C16 58 10 6 50 6z"/><path d="M50 68l-6 8h12zM50 76c-8 8 8 12 0 20" fill="none"/>',
  car: '<path class="f" d="M6 66c0-12 8-16 18-16 6-14 12-20 26-20s24 8 28 20c10 0 16 6 16 16v8H6z"/><path d="M34 50c4-10 8-12 16-12v12zM56 38c8 0 12 4 14 12H56z" fill="#fff"/><circle cx="28" cy="76" r="10" fill="#12323A"/><circle cx="72" cy="76" r="10" fill="#12323A"/>', cup: '<path class="f" d="M18 26h52l-6 56H24z"/><path d="M68 36c20-4 22 30-2 28" fill="none"/>'
};
const art = (o, c = '#fff') => `<svg viewBox="0 0 100 100" stroke="#12323A" stroke-width="3.600" stroke-linejoin="round" stroke-linecap="round" style="color:${c}"><style>.f{fill:currentColor}</style>${ART[o]}</svg>`;
const paint = () => { const O = shuf(Object.keys(PAINT)), C = shuf(Object.keys(COLORS)); stage({
  skill: 'listen', key: 'z.paint', n: 6, step(i, box, api) {
    const o = O[i], c = C[i], z = O[(i + 1 + (Math.random() * 3 | 0)) % O.length]; let pen = null; const snd = pTxt(o, c); api.ask('ฟังแล้วระบายสีให้ถูก', snd); play(...(i ? [] : [ui('paint'), 200]), snd, 700, snd);
    box.innerHTML = `<div class="pair">${shuf([o, z]).map(a => `<button data-o="${a}" aria-label="${PAINT[a]}">${art(a)}</button>`).join('')}</div><div class="pens">${Object.entries(COLORS).map(([n, h]) => `<button style="--p:${h}" data-c="${n}" aria-label="สี${n}" aria-pressed="false"></button>`).join('')}</div><p class="th">เลือกสี แล้วแตะภาพ</p>`;
    $('.pens', box).onclick = e => { const b = e.target.closest('button'); if (!b) return; pen = b.dataset.c; $$('.pens button', box).forEach(q => q.setAttribute('aria-pressed', q === b)); beep([660], .06, .06); };
    $('.pair', box).onclick = async e => { const b = e.target.closest('button'); if (!b || b.dataset.ok) return; if (!pen) { $('.pens', box).classList.add('shake'); setTimeout(() => $('.pens', box)?.classList.remove('shake'), 500); return; } const s = $('svg', b); if (b.dataset.o === o && pen === c) { $$('.pair button', box).forEach(q => q.dataset.ok = 1); s.style.color = COLORS[c]; b.classList.add('pop'); ding(); await wait(500); await play(praise()); if (b.isConnected) api.next(); } else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 500); buzz(); api.miss(); play(ui('again'), 150, snd); } };
  } }); };
const boss = () => { const L = shuf([...shuf(SIZE.flatMap(a => [['z', 'ใหญ่', a], ['z', 'เล็ก', a]])).slice(0, 4), ...shuf(PLACE.flatMap(a => ['ใน', 'บน', 'ใต้'].map(z => ['p', z, a]))).slice(0, 4)]); stage({
  skill: 'listen', key: 'z.boss', n: L.length, step(i, box, api) {
    const [t, z, a] = L[i]; if (t === 'p') return Q.col(a, z, box, api); const snd = zTxt(z, a); api.ask('ฟังคำสั่ง แล้วแตะภาพ', snd); play(...(i ? [] : [ui('keeper'), 200]), snd, 700, snd);
    const b = pick(SIZE.filter(x => x !== a)), O = shuf([a, b].flatMap(x => ['ใหญ่', 'เล็ก'].map(s => s + ' ' + x))); choose(box, api, { cls: 'pics', opts: O, ok: `${z} ${a}`, html: o => { const [s, x] = o.split(' '); return pic(W[x][0], s === 'เล็ก' ? 'width:44%;height:44%' : ''); }, label: () => 'ภาพ', good: [snd], after: [] });
  } }); };
const zk = k => lv() === 1 ? k : k + lv();
const mixed = () => { const L = weakest(8).map((id, i) => i % 4 === 3 && lv() > 1 ? ['hs', id] : i % 3 === 1 ? ['pic', id, exOf(id)[0]] : i % 3 === 2 ? ['inw', id, exOf(id)[0]] : ['snd', id]); run('listen', zk('z.mix'), L); };
const twin = () => run('read', 'z.twin', shuf(learned().filter(s => s.t === 'c')).slice(0, 8).map(s => ['find', s.id]));
const tricky = () => { const T = lv() === 2 ? MAIMUAN : SIGHT; run('read', zk('z.tricky'), shuf(T).slice(0, 8).map(w => ['tri', w, T])); };
const put = ([n, x, y, w]) => n === '_mud' ? pic(n, `left:${x}%;bottom:${100 - y}%;width:${w}%;height:30%`).replace('0 0 32 32"', '0 7 32 21" preserveAspectRatio="none"') : pic(n, `left:${x}%;bottom:${100 - y}%;width:${w}%`);
// hear = ฟังอย่างเดียว ไม่เห็นตัวหนังสือ
const story = (id, hear) => { const s = STORY.find(x => x.id === id); stage({
  skill: hear ? 'listen' : 'read', key: (hear ? 'hear.' : 'story.') + id, n: s.p.length + s.q.length, step(i, box, api) {
    if (i >= s.p.length) { const [q, ok, o] = s.q[i - s.p.length]; api.ask(q.replace(/ _ /g, '\u0001').replace(/ /g, '').replace(/\u0001/g, ' '), q); play(q); return choose(box, api, { cls: 'pics', opts: shuf(o), ok, html: wpic, label: () => 'ภาพ', good: [q], after: [ok] }); }
    const [t, it] = s.p[i]; api.ask(hear ? 'ฟังนิทานให้ดี เดี๋ยวมีคำถาม' : i ? 'อ่านเอง หรือแตะคำเพื่อฟัง' : s.t, t);
    box.innerHTML = `<div class="page ${s.sky}">${it.map(put).join('')}</div>${hear ? '' : toks(t, s.lv < 3 ? 'sp' : '')}<div class="row"><button class="btn alt" id="ra">${I.spk} ${hear ? 'ฟังอีกครั้ง' : 'ฟังทั้งประโยค'}</button><button class="btn" id="rn" style="--c:var(--${hear ? 'listen' : 'read'})">${hear ? 'หน้าต่อไป' : 'อ่านแล้ว'} ${I.next}</button></div>`;
    if (hear) play(...(i ? [] : [ui('hear'), 250]), t); else if (!i) play(s.t, 300, ...(s.lv === 1 ? [t] : [])); else if (s.lv === 1) play(t);
    if (!hear) tapLine(box); $('#ra').onclick = () => play(t); $('#rn').onclick = () => { if (!hear) ding(); api.next(); };
  } }); };
const hear = () => { const L = STORY.filter(s => s.lv === lv()); story((L.find(s => !st.stars['hear.' + s.id]) || pick(L)).id, true); };
// เลือกคำลงท้าย ครับ หรือ ค่ะ ครั้งแรกที่ฝึกสนทนา เปลี่ยนได้ในหน้าผู้ปกครอง
const askPol = then => {
  BG.stop(); SG.style.setProperty('--c', 'var(--speak)'); SG.hidden = false; $('#app').inert = true;
  SG.innerHTML = `<div class="top"><button class="round" id="sx" aria-label="ออก">${I.x}</button></div><div class="ask"><span>หนูพูดลงท้ายว่าอะไร</span></div><div class="box"><div class="opts tx" style="--n:2;--m:4">${['ครับ', 'ค่ะ'].map(p => `<button class="let" data-p="${p}">${txt(p)}</button>`).join('')}</div><p class="th">เปลี่ยนได้ในหน้าผู้ปกครอง</p></div>`; play(ui('pol'));
  const close = () => { hush(); SG.hidden = true; SG.innerHTML = ''; $('#app').inert = false; }; $('#sx').onclick = () => { close(); route(); };
  $('.opts', SG).onclick = async e => { const b = e.target.closest('button'); if (!b) return; st.pol = b.dataset.p; save(); b.classList.add('yes'); await play(st.pol); close(); then(); };
};
const talk = id => { if (!st.pol) return askPol(() => talk(id)); const t = TALK.find(x => x.id === id), p = s => s.replace(/\{p\}/g, st.pol); sayStage('talk.' + id, t.q.map(q => ({ q: q[0], t: p(q[1]), pn: q[2], long: 1, snd: [p(q[1])] }))); };
const riddle = () => run('listen', zk('z.riddle'), shuf(RIDDLE.filter(r => r.lv === lv())).slice(0, 6).map(r => ['rid', r]));
const fill = () => run('read', zk('z.fill'), shuf(GRAM.filter(g => g.lv === lv())).slice(0, 8).map(g => ['fil', g]));
const opp = () => run('listen', zk('z.opp'), shuf(OPP).slice(0, 7).map(p => ['op', Math.random() < .5 ? p : [p[1], p[0]]]));
const rhyme = () => run('listen', zk('z.rhyme'), shuf(RHYME).slice(0, 7).map(g => ['rhy', g]));
const sents = a => run('read', 'sent.' + a, shuf(grp(a)).slice(0, 6).map(s => ['sent', s.id]));
const orders = a => run('write', 'ord.' + a, shuf(grp(a)).slice(0, 4).map(s => (b, api) => order(s.id, b, api)));
// คำศัพท์ตามหมวด: แตะฟังให้ครบ แล้วทาย
const theme = id => { const t = THEME.find(x => x.id === id), w = shuf(t.w), rd = lv() > 1, L = [null, ...w.slice(0, 4).map(x => ['l', x]), ...w.slice(4).concat(w).slice(0, 4).map(x => [rd ? 'r' : 'l', x])]; stage({
  skill: 'listen', key: 'th.' + id, n: L.length, step(i, box, api) {
    if (!i) { api.ask(`${t.th}: แตะฟังทีละคำ แล้วพูดตาม`); play(ui('learn')); box.innerHTML = `<div class="thg">${t.w.map(x => `<button data-w="${x}">${wpic(x)}<span class="abc">${esc(x)}</span></button>`).join('')}</div><button class="btn" id="tn" style="--c:var(--read)">ไปทายกัน ${I.next}</button>`; $('.thg', box).onclick = e => { const b = e.target.closest('button'); if (b) { b.classList.add('on'); play(b.dataset.w); } }; $('#tn').onclick = () => api.next(); return; }
    const [m, x] = L[i], O = [x]; for (const y of shuf(t.w)) if (O.length < 4 && !O.includes(y) && !O.some(o => W[o][0] === W[y][0])) O.push(y); const o = shuf(O);
    if (m === 'l') { api.ask('ฟังแล้วแตะภาพให้ถูก', x); play(ui('pic'), 200, x, 400, x); choose(box, api, { cls: 'pics', opts: o, ok: x, html: wpic, label: () => 'ภาพ', good: [x], after: [x] }); }
    else { api.ask('ภาพนี้คือคำไหน'); play(ui('word')); box.innerHTML = `<div class="hint">${wpic(x)}</div>`; choose(box, api, { cls: 'tx', opts: o, ok: x, html: txt, good: [], after: [x] }); }
  } }); };
// แบบทดสอบท้ายระดับ 20 ข้อ
const CAT = { snd: 'ฟังเสียง', name: 'รู้จักตัวอักษร', find: 'รู้จักตัวอักษร', start: 'พยัญชนะต้น', pic: 'ฟังคำ', hs: 'ฟังประโยค', rid: 'ฟังประโยค', gap: 'สะกดคำ', hw: 'อ่านคำ', rw: 'อ่านคำ', sent: 'อ่านประโยค', fil: 'ใช้คำในประโยค' };
const test = () => {
  const l = lv(), T = shuf(unitsOf(l)); let at = 0; const nx = (f = () => true) => { for (let j = 0; j < T.length; j++) { const s = T[at++ % T.length]; if (f(s)) return s; } return T[0]; }, X = s => exOf(s.id)[0], rd = s => s.read.map(r => seg2(r).w).filter(w => W[w] && !NOPIC.has(w));
  const mk = { snd: () => ['snd', nx(s => 'cvn'.includes(s.t)).id], name: () => ['name', nx(s => s.t === 'c').id], find: () => ['find', nx(s => s.t === 'c').id], start: () => { const s = nx(s => s.t === 'c' && starts(s.id).length); return ['start', s.id, starts(s.id)[0]]; }, pic: () => { const s = nx(); return ['pic', s.id, X(s)]; }, gap: () => { for (let k = 0; k < 40; k++) { const s = nx(), w = X(s); if (gapOf(s.id, w)) return ['gap', s.id, w]; } return mk.pic(); }, hw: () => { const s = nx(); return ['hw', s.id, X(s)]; }, rw: () => { const s = nx(q => rd(q).length); return ['rw', s.id, pick(rd(s))]; }, hs: () => ['hs', nx().id], sent: () => ['sent', nx().id] };
  const A = (k, n) => Array.from({ length: n }, () => mk[k]()), Gm = n => shuf(GRAM.filter(g => g.lv === l)).slice(0, n).map(g => ['fil', g]), Rd = n => shuf(RIDDLE.filter(r => r.lv === l)).slice(0, n).map(r => ['rid', r]);
  const L = l === 1 ? [...A('snd', 5), ...A('name', 4), ...A('start', 4), ...A('pic', 3), ...A('gap', 3), ...A('find', 1)] : l === 2 ? [...A('snd', 2), ...A('gap', 5), ...A('hw', 2), ...A('rw', 4), ...A('sent', 3), ...Gm(3), ...Rd(1)] : [...A('gap', 4), ...A('hw', 2), ...A('rw', 4), ...A('sent', 4), ...Gm(4), ...Rd(2)];
  const by = b => { const r = {}; L.forEach((q, i) => { const c = CAT[q[0]]; r[c] ||= [0, 0]; r[c][1]++; if (!b.has(i)) r[c][0]++; }); return r; };
  run('read', 'test.' + l, L, { re: test, score: b => b <= 3 ? 3 : b <= 8 ? 2 : 1,
    sum: b => { const r = by(b), n = L.length - b.size; st.tests = { ...st.tests, [l]: { d: today(), n, of: L.length, by: r } }; save(); return `<h2>${LV[l].th}: ถูก ${n} จาก ${L.length} ข้อ</h2><div class="res">${Object.entries(r).map(([k, [a, z]]) => `<span class="${a === z ? 'ok' : ''}">${k} ${a}/${z}</span>`).join('')}</div>${n >= 16 && l < 3 ? `<p>พร้อมขึ้น${LV[l + 1].th}แล้ว</p>` : n < 16 ? '<p>ทวนหมวดที่ยังไม่เต็ม แล้วค่อยทำใหม่ได้</p>' : ''}`; } });
};
/* เครื่องเล่น YouTube ในหน้า: เล่นเฉพาะเพลงที่เลือก จบแล้วหยุด */
let ytP = null;
const ytApi = () => ytP ||= new Promise((ok, no) => { if (window.YT?.Player) return ok(window.YT); window.onYouTubeIframeAPIReady = () => ok(window.YT); const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = no; document.head.append(s); setTimeout(no, 12000); }).catch(e => { ytP = null; throw e; });
const player = async (L, i) => {
  if (!L.length) return; hush(); BG.stop(); let P = null, live = true, marked = false; const Y = s => 'https://www.youtube.com/watch?v=' + encodeURIComponent(s.id);
  SG.style.setProperty('--c', 'var(--song)'); SG.hidden = false; $('#app').inert = true;
  SG.innerHTML = `<div class="top"><button class="round" id="sx" aria-label="ปิดเพลง">${I.x}</button><div class="now" id="pt"></div></div><div class="box yt" style="grid-row:2/4"><div id="ph"></div><p class="th" id="pw"></p><div class="row" id="pb"></div></div>`;
  const kill = () => { singing = false; try { P?.destroy(); } catch (e) { /* - */ } P = null; };
  $('#sx').onclick = () => { live = false; kill(); SG.hidden = true; SG.innerHTML = ''; $('#app').inert = false; route(); };
  const head = () => { const s = L[i]; $('#pt').innerHTML = `<b>${esc(s.t)}</b><span>${esc(s.ch)}${L.length > 1 ? ` เพลงที่ ${i + 1} จาก ${L.length}` : ''}</span>`; $('#pw').textContent = s.why; $('#pb').innerHTML = `${L.length > 1 ? `<button class="btn alt" id="pp" ${i ? '' : 'disabled'}>เพลงก่อนหน้า</button><button class="btn" id="pn" style="--c:var(--read)" ${i < L.length - 1 ? '' : 'disabled'}>เพลงต่อไป ${I.next}</button>` : ''}<a class="btn alt" href="${Y(s)}" target="_blank" rel="noopener">เปิดใน YouTube</a>`; if (L.length > 1) { $('#pp').onclick = () => jump(i - 1); $('#pn').onclick = () => jump(i + 1); } };
  const msg = t => { kill(); $('#ph').innerHTML = `<div class="frame msgbox"><p>${t}</p></div>`; };
  const fin = () => { kill(); const s = S[SI[st.cur]], nx = FOUR.find(k => !day().done.includes(k)); $('#ph').innerHTML = `<div class="frame fin">${pic(s.zi)}<h2>ร้องเพลงเก่งมาก!</h2><div class="row"><button class="btn alt" id="fa">${I.re} ฟังอีกรอบ</button>${nx ? `<button class="btn" id="fn" style="--c:${SK[nx][1]}">ฝึก${SK[nx][0]} ${nm(s.id)} ${I.next}</button>` : ''}</div></div>`; $('#fa').onclick = () => jump(0); if (nx) $('#fn').onclick = () => { $('#sx').click(); GO[nx](s.id); }; tada(); confetti(); };
  const jump = n => { i = n; marked = false; head(); if (P?.loadVideoById) P.loadVideoById(L[i].id); else make(); };
  const make = async () => {
    $('#ph').innerHTML = '<div class="frame"><div id="ytf"></div></div>'; let YT; try { YT = await ytApi(); } catch (e) { if (live) msg('ต่อ YouTube ไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่'); return; } if (!live || !$('#ytf')) return;
    P = new YT.Player('ytf', { host: 'https://www.youtube-nocookie.com', videoId: L[i].id, width: '100%', height: '100%', playerVars: { autoplay: 1, playsinline: 1, rel: 0, origin: location.origin }, events: {
      onStateChange: e => { singing = e.data === 1; if (e.data === 1 && !marked) { marked = true; st.seen[L[i].id] = (st.seen[L[i].id] || 0) + 1; const q = day(); if (!q.done.includes('song')) q.done.push('song'); save(); } if (e.data === 0 && live) { if (i < L.length - 1) jump(i + 1); else fin(); } },
      onError: () => { if (!live) return; if (i < L.length - 1) jump(i + 1); else msg('คลิปนี้เล่นในหน้านี้ไม่ได้ ลองกด “เปิดใน YouTube”'); } } });
  };
  head(); make();
};
/* หน้าต่างๆ */
const V = $('#view');
const card = o => `<button class="card" data-go="${o.go}" style="--c:${o.c || 'var(--ink)'}">${o.big ? `<div class="big">${o.big}</div>` : pic(o.pic)}<b>${o.t}</b><span>${o.s}</span>${stars(st.stars[o.k] || 0)}</button>`;
const sec = (t, p = '', x = '') => `<div class="sec"><h3>${t}</h3>${p ? `<p>${p}</p>` : ''}${x}</div>`;
// กลุ่มบท: '3' คืออนุบาล 1 กลุ่ม 3 ส่วน '2g3' คืออนุบาล 2 กลุ่ม 3
const grp = a => { const [l, g] = String(a).includes('g') ? String(a).split('g').map(Number) : [1, +a]; return S.filter(s => s.lv === l && s.g === g); }, gid = g => lv() === 1 ? '' + g : lv() + 'g' + g, gs = () => LV[lv()].gr.slice(1).map((t, i) => [i + 1, t]);
const lvTabs = () => `<div class="lvs" role="group" aria-label="ระดับชั้น">${[1, 2, 3].map(l => `<button data-lv="${l}" aria-pressed="${l === lv()}">${LV[l].th}</button>`).join('')}</div>`;
const hero = (k, t) => { const s = un(st.cur); return `<div class="hero" style="--c:${SK[k][1]}"><div><div class="big">${fz(s.sp)}</div><div><h2>${SK[k][0]}: ${s.t === 'c' ? 'ตัววันนี้' : 'บทวันนี้'} ${nm(s.id)}</h2><p>${t}</p>${stars(st.stars[s.id + '.' + k] || 0)}</div><button class="btn" data-go="${k}:${s.id}">${I.play} เริ่ม${SK[k][0]}</button></div></div>`; };
const SPOT = [[448, 402, 100], [520, 500, 116], [704, 400, 104], [688, 520, 118], [826, 470, 116], [880, 366, 92]], SPOT8 = [[440, 388, 84], [548, 366, 80], [652, 384, 84], [756, 366, 80], [862, 388, 84], [470, 512, 100], [606, 524, 102], [744, 508, 100]];
const seen = c => SONGS.concat(st.mine.map(m => ({ c: 'mine', id: m.id, t: m.t, ch: 'เพิ่มเอง', len: '', why: '', s: [] }))).filter(s => !c || s.c === c);
const song = s => { const c = SONG_CAT.find(x => x.id === s.c) || { c: '#0B6E79', pic: 'musical-note' }; return `<article class="song" style="--c:${c.c}">${WEB ? `<button class="go" data-yt="${esc(s.id)}">` : `<a href="https://www.youtube.com/watch?v=${encodeURIComponent(s.id)}" target="_blank" rel="noopener" data-song="${esc(s.id)}">`}<div class="cov">${pic(s.s.length === 1 ? un(s.s[0]).zi : c.pic)}<div class="play">${I.play}</div>${s.len ? `<em>${s.len} นาที</em>` : ''}</div><div class="txt"><b>${esc(s.t)}</b><span>${esc(s.ch)}</span><span>${esc(s.why)}</span></div>${WEB ? '</button>' : '</a>'}<button class="fav" data-fav="${esc(s.id)}" aria-pressed="${st.fav.includes(s.id)}" aria-label="เพลงโปรด">${I.heart}</button>${s.c === 'mine' ? `<button class="del" data-del="${esc(s.id)}">ลบ</button>` : ''}</article>`; };
const allBtn = (L, id) => WEB ? `<button class="btn" style="--c:var(--ink)" data-ytall="${id}">${I.play} เล่นต่อเนื่อง ${L.length} เพลง</button>` : `<a class="btn" style="--c:var(--ink)" target="_blank" rel="noopener" data-song="" href="https://www.youtube.com/watch_videos?video_ids=${L.map(s => s.id).join(',')}">${I.play} เล่นต่อเนื่อง ${L.length} เพลง</a>`;
let cat = '', gate = false, songAll = false;
const letters = L => `<div class="snds">${L.map(([id, t]) => `<button data-go="let:${id}" class="lt"><span class="abc">${t}</span>${stars(st.stars['let.' + id] || 0)}</button>`).join('')}</div>`;
const PG = {
  home() {
    const s = un(st.cur), l = s.lv, d = day(), A = U(), G = A.filter(x => x.g === s.g), n = A.filter(x => full(x.id)).length, SP = G.length > 6 ? SPOT8 : SPOT;
    scene(l);
    $('#spots').innerHTML = G.map((x, i) => { const [a, b, z] = SP[i], t = x.sp, w = width(t), bw = Math.max(56, 20 + w * 17); return `<g class="spot ${full(x.id) ? '' : 'lock'}" data-go="snd:${x.id}" role="button" tabindex="0" aria-label="${nm(x.id)} ${x.zt}"><ellipse cx="${a + z / 2}" cy="${b + z - 2}" rx="${z * .42}" ry="${z * .09}" fill="${l === 3 ? '#A9783A' : '#1D6B3A'}" opacity=".45"/>${full(x.id) ? `<circle cx="${a + z / 2}" cy="${b + z / 2}" r="${z * .54}" fill="#fff" opacity=".6"/>` : ''}<svg class="an" x="${a}" y="${b}" width="${z}" height="${z}" viewBox="0 0 32 32">${OWN[x.zi] || PIC[x.zi]}</svg><path d="M${a + z - 6} ${b + z * .5 + 26}v${z * .5 - 26}" stroke="#6E3C18" stroke-width="7"/><rect x="${a + z - 6 - bw / 2}" y="${b + z * .5 - 18}" width="${bw}" height="48" rx="10" fill="${x.id === s.id ? '#FF5A47' : '#FFF3C9'}" stroke="#6E3C18" stroke-width="4"/><text x="${a + z - 6}" y="${b + z * .5 + 18}" text-anchor="middle" font-family="Sarabun,sans-serif" font-weight="700" font-size="${w > 3 ? 23 : w > 1 ? 27 : 34}" fill="${x.id === s.id ? '#fff' : '#12323A'}">${t}</text></g>`; }).join('');
    $('#count').innerHTML = `${pic(['', 'chicken', 'cow', 'dolphin'][l])} ${n}/${A.length} ตัว`; const st5 = [...FOUR, 'song'], nx = st5.find(k => !d.done.includes(k)), all = !nx, end = n === A.length, w = s.t === 'c' ? 'ตัว' : 'บท';
    $('#today').innerHTML = `<div class="lvw">${lvTabs()}</div><div><button class="big" data-go="snd:${s.id}" aria-label="${w}วันนี้ ${nm(s.id)}">${fz(s.sp)}</button><div><h2>${end ? `จบ${LV[l].th}แล้ว เก่งมาก!` : all ? 'วันนี้ครบแล้ว เก่งมาก!' : full(s.id) ? w + 'นี้เก็บเพื่อนได้แล้ว' : `วันนี้ฝึก ${nm(s.id)}`}</h2><p>${end ? `<button class="btn" style="--c:var(--coral);min-height:44px;font-size:16px;margin-top:6px" ${l < 3 && st.stars['test.' + l] > 1 ? `data-lv="${l + 1}">ขึ้น${LV[l + 1].th}` : `data-go="fn:test">ทำแบบทดสอบท้ายระดับ`} ${I.next}</button>` : full(s.id) ? `<button class="btn" style="--c:var(--coral);min-height:44px;font-size:16px;margin-top:6px" data-go="cur:${nextOf(s.id)}">ไป${w}ต่อไป ${nm(nextOf(s.id))} ${I.next}</button>` : `ฝึกครบ 4 ทักษะ แล้ว${s.zt}จะมาอยู่${['', 'ในสวน', 'ในฟาร์ม', 'บนเกาะ'][l]}`}</p></div><div id="steps" style="grid-column:1/-1">${st5.map(k => `<button style="--c:${SK[k][1]}" class="${d.done.includes(k) ? 'ok' : k === nx ? 'on' : ''}" data-go="${k === 'song' ? '#songs' : k + ':' + s.id}">${I[k]}${SK[k][0]}</button>`).join('')}</div></div>`;
  },
  sounds() {
    const l = lv(), T = st.tests[l];
    return `<div class="wrap">${lvTabs()}${sec(`${LV[l].th}: ${LV[l].what}`, `แตะ${uw(l)}ไหนก็ฝึกได้เลย ครบ 4 ทักษะแล้วเพื่อนใหม่จะปรากฏตัว`)}${gs().map(([g, t]) => sec(t) + `<div class="snds">${grp(gid(g)).map(s => `<button data-go="snd:${s.id}" class="${full(s.id) ? 'got' : s.t === 'c' ? '' : 'lock'} ${s.id === st.cur ? 'now' : ''}"><span class="abc">${fz(s.sp)}</span>${pic(s.zi)}<small>${s.id === st.cur ? 'กำลังเรียน' : s.t === 'c' ? s.zt : s.snd.replace(/^ควบกล้ำ .*/, 'ควบกล้ำ')}</small><span class="dots">${FOUR.map(k => `<i ${st.stars[s.id + '.' + k] ? `class="${k[0]}"` : ''}></i>`).join('')}</span></button>`).join('')}</div>`).join('')}${sec('แบบทดสอบท้ายระดับ', 'ทำเมื่อเรียนใกล้จบ ใช้ดูว่าควรทวนเรื่องไหน')}<div class="grid">${card({ go: 'fn:test', k: 'test.' + l, big: 20, c: 'var(--ink)', t: 'ทดสอบ' + LV[l].th, s: T ? `ล่าสุดถูก ${T.n} จาก ${T.of} ข้อ` : '20 ข้อ ฟังและอ่าน' })}</div></div>`; },
  snd(id) {
    const s = un(id), m = SONGS.filter(x => x.s.includes(id)); return `<div class="wrap"><div class="one"><div class="lead"><div class="abc">${fz(s.sp)}</div>${full(id) || s.t === 'c' ? pic(s.zi) : pic(s.zi, 'filter:brightness(0);opacity:.16')}<h2>${nm(id)}</h2><button class="btn" data-play="ph:${id}" style="--c:var(--coral)">${I.spk} ฟังเสียง</button><p><b>หลักจำ:</b> ${s.act}</p>${id === st.cur ? '' : `<button class="btn alt" data-go="cur:${id}" style="font-size:15px;min-height:44px">ตั้งเป็น${s.t === 'c' ? 'ตัว' : 'บท'}วันนี้</button>`}</div>
     <div><div class="words">${s.ex.map(w => `<button data-play="w:${w}">${wpic(w)}<span class="abc">${hot(w, id)}</span>${spell(w) ? `<small>${esc(spell(w))}</small>` : ''}</button>`).join('')}</div><button class="sayb" data-play="w:${s.say}">${I.spk}<span class="abc">${line(esc(s.say))}</span></button><div class="four">${FOUR.map(k => `<button data-go="${k}:${id}" style="--c:${SK[k][1]}">${I[k]}${SK[k][0]}${stars(st.stars[id + '.' + k] || 0)}</button>`).join('')}</div></div></div>${m.length ? sec('เพลงของบทนี้') + `<div class="sgrid">${m.map(song).join('')}</div>` : ''}</div>`;
  },
  listen() {
    const l = lv(), H1 = STORY.filter(s => s.lv === l), C = { mixed: { go: 'fn:mixed', k: zk('z.mix'), pic: 'headphone', t: 'ทวนที่เรียนแล้ว', s: 'สุ่มมา 8 ข้อ เน้นข้อที่ยังพลาด' }, rhyme: { go: 'fn:rhyme', k: zk('z.rhyme'), pic: 'musical-notes', t: 'คำคล้องจอง', s: 'ตา คู่กับ ปลา, ปู คู่กับ งู' }, paint: { go: 'fn:paint', k: 'z.paint', pic: 'artist-palette', t: 'ฟังแล้วระบายสี', s: 'ระบายปลาสีฟ้า' }, boss: { go: 'fn:boss', k: 'z.boss', pic: 'package', t: 'ฟังคำสั่ง', s: 'ใหญ่ เล็ก ใน บน ใต้' }, riddle: { go: 'fn:riddle', k: zk('z.riddle'), pic: 'thinking-face', t: 'อะไรเอ่ย', s: 'ฟังคำใบ้ แล้วทาย' }, hear: { go: 'fn:hear', k: 'hear.' + (H1.find(s => !st.stars['hear.' + s.id]) || {}).id, pic: 'open-book', t: 'ฟังนิทาน ตอบคำถาม', s: `ฟังแล้ว ${H1.filter(s => st.stars['hear.' + s.id]).length} จาก ${H1.length} เรื่อง` }, opp: { go: 'fn:opp', k: zk('z.opp'), pic: 'up-arrow', t: 'คำตรงข้าม', s: 'ร้อน กับ หนาว, ใหญ่ กับ เล็ก' } };
    return hero('listen', l === 1 ? 'ฟังเสียง ฟังคำ แล้วแตะตัวอักษรหรือภาพให้ถูก' : 'ฟังเสียง คำ และประโยค แล้วเลือกให้ถูก') + `<div class="wrap">${sec('เกมฟังเพิ่มเติม')}<div class="grid">${[['mixed', 'rhyme', 'riddle', 'hear', 'paint', 'boss'], ['mixed', 'rhyme', 'riddle', 'hear', 'boss', 'paint'], ['mixed', 'riddle', 'hear', 'opp']][l - 1].map(k => card(C[k])).join('')}</div>${sec('คำศัพท์ตามหมวด', 'แตะฟัง พูดตาม แล้วทาย')}<div class="grid">${THEME.filter(t => t.lv === l).map(t => card({ go: 'theme:' + t.id, k: 'th.' + t.id, pic: W[t.w['numthn'.includes(t.id) ? 4 : 0]][0], t: t.th, s: `${t.w.length} คำ` })).join('')}</div></div>`; },
  speak() { return hero('speak', 'ฟังต้นแบบ อัดเสียงตัวเอง แล้วฟังเทียบกัน') + `<div class="wrap">${sec('ฝึกสนทนา', `ฟังคำถาม แล้วตอบเป็นประโยค${st.pol ? ` ลงท้ายว่า “${st.pol}”` : ''}`)}<div class="grid">${TALK.filter(t => t.lv === lv()).map(t => card({ go: 'talk:' + t.id, k: 'talk.' + t.id, pic: t.pic, t: t.th, s: `${t.q.length} ประโยค` })).join('')}</div></div>`; },
  read() {
    const l = lv(), bl = g => grp(gid(g)).some(s => s.read.length), B = sec(l === 1 ? 'แยกตัวที่คล้ายกัน และประสมคำ' : 'ประสมคำ', l === 1 ? '' : 'แตะทีละเสียง แล้วอ่านรวม') + `<div class="grid">${l === 1 ? card({ go: 'fn:twin', k: 'z.twin', big: 'ถภ', c: 'var(--read)', t: 'ตัวที่หน้าตาคล้ายกัน', s: 'ก ถ ภ, ด ต ค, ผ ฝ พ ฟ' }) : ''}${gs().filter(([g]) => bl(g)).map(([g, t]) => card({ go: 'blend:' + gid(g), k: 'blend.' + gid(g), big: fz(grp(gid(g))[0].sp), c: 'var(--read)', t: 'ประสมคำ', s: t })).join('')}${l > 1 ? card({ go: 'fn:tricky', k: zk('z.tricky'), big: l === 2 ? 'ใ' : 'ก็', c: 'var(--song)', t: l === 2 ? 'คำที่ใช้ ใ ไม้ม้วน' : 'คำที่เห็นบ่อย', s: l === 2 ? 'ใจ ใบ ใหม่ ให้ ใหญ่' : 'ฉัน เธอ และ กับ แล้ว' }) : ''}</div>`;
    return hero('read', l === 1 ? 'จำตัวอักษรให้แม่น แล้วเลือกภาพที่ขึ้นต้นด้วยตัวนั้น' : 'อ่านคำ แล้วอ่านเป็นประโยค เลือกภาพให้ตรง') + `<div class="wrap">${l === 1 ? B : ''}${sec(l === 1 ? 'นิทานอ่านไปด้วยกัน' : 'นิทานอ่านเอง', 'แตะคำไหนก็ฟังได้ อ่านจบแล้วมีคำถาม')}<div class="grid">${STORY.filter(s => s.lv === l).map(s => card({ go: 'story:' + s.id, k: 'story.' + s.id, pic: s.p[0][1].find(x => x[0][0] !== '_')[0], t: s.t, s: `${s.p.length} หน้า` })).join('')}</div>${l > 1 ? sec('ประโยคและการใช้คำ') + `<div class="grid">${card({ go: 'fn:fill', k: zk('z.fill'), pic: 'puzzle-piece', t: 'เติมคำในประโยค', s: l === 2 ? 'ใน บน ใต้, ตัว คน คัน ลูก' : 'ใคร อะไร ที่ไหน, และ แต่ เพราะ' })}${gs().map(([g, t]) => card({ go: 'sent:' + gid(g), k: 'sent.' + gid(g), big: fz(grp(gid(g))[0].sp), c: 'var(--write)', t: 'อ่านประโยค', s: t })).join('')}</div>${B}` : ''}</div>`; },
  write() {
    const l = lv(), dict = sec('เขียนตามคำบอก') + `<div class="grid">${gs().filter(([g]) => grp(gid(g)).some(s => s.read.length)).map(([g, t]) => card({ go: 'dict:' + gid(g), k: 'dict.' + gid(g), big: fz(grp(gid(g))[0].sp), c: 'var(--write)', t: 'ฟังแล้วเรียงเป็นคำ', s: t })).join('')}</div>`, CC = S.filter(s => s.t === 'c').map(s => [s.id, s.sp]), VV = 'อะ อา อิ อี อึ อือ อุ อู เอะ เอ แอะ แอ โอะ โอ เอาะ ออ เออ เอีย เอือ อัว อำ ไอ ใอ เอา'.split(' ').map((v, i) => ['v' + i, v]);
    const lineS = sec('เส้นพื้นฐาน 13 เส้น', 'ฝึกมือก่อนเขียนตัวอักษร') + `<div class="snds">${LINES.map(([t, d], i) => `<button data-go="let:l${i}" class="lt"><svg viewBox="-8 24 146 142" class="ln" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/></svg><small>${t}</small>${stars(st.stars['let.l' + i] || 0)}</button>`).join('')}</div>`;
    const con = sec('พยัญชนะ ก–ฮ', 'เริ่มลากจากหัวเสมอ') + letters(CC), vow = sec('สระ') + letters(VV), ton = sec('วรรณยุกต์') + letters([['t0', 'อ่'], ['t1', 'อ้'], ['t2', 'อ๊'], ['t3', 'อ๋']]), num = sec('เลขไทย') + letters([...'๑๒๓๔๕๖๗๘๙'].concat('๑๐').map((c, i) => ['n' + (i + 1), c]));
    return hero('write', l === 1 ? 'ลากตามเส้นโดยเริ่มจากหัว แล้วเติมตัวที่หายไป' : 'ลากเขียนทั้งคำ เรียงตามเสียง แล้วเรียงเป็นประโยค') + `<div class="wrap">${l > 1 ? sec('เรียงคำเป็นประโยค', 'ฟังประโยค แล้วแตะคำตามลำดับ') + `<div class="grid">${gs().map(([g, t]) => card({ go: 'ord:' + gid(g), k: 'ord.' + gid(g), big: fz(grp(gid(g))[0].sp), c: 'var(--read)', t: 'เรียงประโยค', s: t })).join('')}</div>${dict}` : ''}${sec('เขียนชื่อ', 'แก้หรือเพิ่มชื่อจริง นามสกุล ได้ในหน้าผู้ปกครอง')}<div class="grid">${st.names.map((n, i) => card({ go: 'name:' + i, k: 'name.' + i, pic: ['lion', 'elephant', 'giraffe', 'panda'][i % 4], t: `<span class="abc" style="font-size:26px">${esc(n)}</span>`, s: 'ลากตามทีละตัว' })).join('')}${card({ go: 'name:k', k: 'name.k' + l, big: 'อ.' + l, c: 'var(--write)', t: 'ชั้นเรียน อ.' + l, s: 'เขียนชั้นของตัวเอง' })}${card({ go: 'fn:board', k: 'z.board', pic: 'paintbrush', t: 'กระดานฝึกเขียน', s: 'มีเส้นบรรทัด เขียนอะไรก็ได้' })}</div>${l === 1 ? con + dict + num + lineS + vow : l === 2 ? vow + ton + num + con : num + con + vow + ton}</div>`;
  },
  songs() {
    const F = seen().filter(s => st.fav.includes(s.id)), N = SONGS.filter(s => s.s.includes(st.cur)), C = [...(N.length ? [{ id: 'now', th: 'เพลงของบทวันนี้ ' + nm(st.cur), why: '', L: N }] : []), ...(F.length ? [{ id: 'fav', th: 'เพลงโปรด', why: '', L: F }] : []), ...(st.mine.length ? [{ id: 'mine', th: 'เพลงที่เพิ่มเอง', why: '', L: seen('mine') }] : []), ...SONG_CAT.filter(c => songAll || c.lv.includes(lv())).map(c => ({ ...c, L: seen(c.id) }))]; if (cat && !C.some(c => c.id === cat)) cat = '';
    const now = SONGS.filter(s => C.some(c => c.id === s.c)).length; return `<div class="wrap">${sec(songAll ? 'เพลงทุกระดับชั้น' : 'เพลงของ' + LV[lv()].th, `${now} เพลงจาก YouTube ${WEB ? 'แตะแล้วเล่นในหน้านี้ได้เลย' : 'แตะแล้วจะเปิดใน YouTube'}`, `<button class="btn alt" data-songall>${songAll ? 'ดูเฉพาะ' + LV[lv()].th : `ดูทุกระดับ ${SONGS.length} เพลง`}</button>`)}<div class="chips" role="group" aria-label="เลือกแนวเพลง"><button data-cat="" aria-pressed="${!cat}">ทั้งหมด</button>${C.map(c => `<button data-cat="${c.id}" aria-pressed="${cat === c.id}">${c.th}</button>`).join('')}</div>${C.filter(c => !cat || c.id === cat).map(c => sec(c.th, c.why, c.L.length > 1 ? allBtn(c.L, c.id) : '') + `<div class="sgrid">${c.L.map(song).join('')}</div>`).join('')}</div>`;
  },
  parent() {
    if (!gate) { const a = 6 + (Math.random() * 4 | 0), b = 3 + (Math.random() * 6 | 0), r = a * b; return `<div class="wrap"><div class="panel gate"><h2>สำหรับผู้ปกครอง</h2><p>${a} × ${b} เท่ากับเท่าไร</p><div class="row">${shuf(uniq([r, r + a, r - b, r + 1])).map(n => `<button data-gate="${n === r}">${n}</button>`).join('')}</div></div></div>`; }
    const D = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [dstr(d), 'อา จ อ พ พฤ ศ ส'.split(' ')[d.getDay()]]; }), M = D.map(([k]) => Math.round(st.days[k]?.min || 0)), mx = Math.max(st.goal, ...M), wk = Object.entries(st.err).filter(e => e[1] >= 1 && SI[e[0]] !== undefined).sort((a, b) => b[1] - a[1]).slice(0, 8);
    return `<div class="wrap"><div class="duo"><div class="panel"><h3>เวลาฝึก 7 วันล่าสุด (นาที)</h3><div class="bars">${D.map(([k, t], i) => `<div class="${M[i] >= st.goal ? 'hit' : ''}">${M[i]}<i style="height:${M[i] / mx * 110}px"></i>${t}</div>`).join('')}</div><p>เป้าหมายวันละ ${st.goal} นาที แท่งสีเขียวคือวันที่ถึงเป้า</p></div>
     <div class="panel"><h3>ความก้าวหน้า${LV[lv()].th}</h3>${FOUR.map(k => { const A = U(), n = A.filter(s => st.stars[s.id + '.' + k]).length; return `<div class="skill" style="--c:${SK[k][1]}">${SK[k][0]}<i><b style="width:${n / A.length * 100}%"></b></i>${n}/${A.length}</div>`; }).join('')}<p>${[1, 2, 3].map(l => `${LV[l].th} เก็บเพื่อนได้ ${unitsOf(l).filter(s => full(s.id)).length}/${unitsOf(l).length}`).join('<br>')}</p>${Object.keys(st.tests).length ? `<h3>ผลแบบทดสอบล่าสุด</h3>${Object.entries(st.tests).map(([l, t]) => `<p><b>${LV[l].th}</b> ถูก ${t.n} จาก ${t.of} ข้อ (${t.d})<br>${Object.entries(t.by).map(([k, [a, z]]) => `${k} ${a}/${z}`).join(', ')}</p>`).join('')}` : ''}<h3>เรื่องที่ควรทวน</h3>${wk.length ? `<div class="weak">${wk.map(e => `<button data-go="listen:${e[0]}">${un(e[0]).sp}</button>`).join('')}</div>` : '<p>ยังไม่มีข้อที่พลาดบ่อย</p>'}</div>
     <div class="panel"><h3>ตั้งค่าการเรียน</h3><label>ระดับชั้น<select id="plv">${[1, 2, 3].map(l => `<option value="${l}" ${l === lv() ? 'selected' : ''}>${LV[l].th}: ${LV[l].what}</option>`).join('')}</select></label><label>${lv() === 1 ? 'ตอนนี้ที่โรงเรียนเรียนถึง' : 'บทที่กำลังเรียน'}<select id="pcur">${gs().map(([g, t]) => `<optgroup label="${t}">${grp(gid(g)).map(s => `<option value="${s.id}" ${s.id === st.cur ? 'selected' : ''}>${nm(s.id)}</option>`).join('')}</optgroup>`).join('')}</select></label><label>เป้าหมายต่อวัน<select id="pgoal">${[10, 15, 20, 30].map(n => `<option ${n === st.goal ? 'selected' : ''} value="${n}">${n} นาที</option>`).join('')}</select></label><label>คำลงท้ายเวลาฝึกพูด<select id="ppol"><option value="" ${st.pol ? '' : 'selected'}>ให้หนูเลือกเอง</option>${['ครับ', 'ค่ะ'].map(p => `<option ${p === st.pol ? 'selected' : ''}>${p}</option>`).join('')}</select></label><label>เสียงอ่าน<select id="pvoice"><option value="app" ${st.voice !== 'dev' ? 'selected' : ''}>เสียงในโปรแกรม</option><option value="dev" ${st.voice === 'dev' ? 'selected' : ''}>เสียงภาษาไทยของเครื่อง${thVoice() ? ` (${esc(thVoice().name)})` : ''}</option></select></label>${[0, 1, 2].map(i => `<label>${['ชื่อเล่น', 'ชื่อจริง', 'นามสกุล'][i]}ภาษาไทย<input id="pn${i}" maxlength="24" autocomplete="off" value="${esc(st.names[i] || '')}" placeholder="${['ลาเต้', 'เช่น สมชาย', 'เช่น ใจดี'][i]}"></label>`).join('')}<p class="msg" id="pm1" role="status"></p></div>
     <div class="panel"><h3>เพิ่มเพลงจาก YouTube</h3><label>ลิงก์คลิป<input id="yurl" inputmode="url" autocomplete="off" placeholder="https://www.youtube.com/watch?v=..."></label><label>ชื่อเพลง<input id="yname" maxlength="60" autocomplete="off"></label><button class="btn" id="yadd" style="--c:var(--song)">เพิ่มเพลง</button><p class="msg" id="pm2" role="status"></p><p>${WEB ? 'เพลงเล่นในหน้านี้ พอจบแล้วจะหยุด ไม่เล่นคลิปอื่นต่อเอง' : 'เพลงเปิดใน YouTube จึงควรนั่งดูด้วยกัน และปิดปุ่มเล่นอัตโนมัติไว้'}</p></div>
     <div class="panel"><h3>เลื่อนชั้นเมื่อไรดี</h3><ul><li><b>ขึ้นอนุบาล 2</b> เมื่อจำพยัญชนะครบ 44 ตัว บอกได้ว่าคำขึ้นต้นด้วยตัวไหน และประสมสระอะ อา อิ อี ได้</li><li><b>ขึ้นอนุบาล 3</b> เมื่ออ่านคำที่ไม่มีตัวสะกดอย่าง ปู เสือ เต่า ได้เอง และรู้จักไม้เอก ไม้โท</li><li>ความก้าวหน้าแต่ละชั้นแยกกัน สลับไปมาได้ ของเดิมไม่หาย</li><li>แบบทดสอบท้ายระดับทำขึ้นเพื่อดูจุดที่ควรทวน ไม่ใช่ข้อสอบของโรงเรียน</li></ul></div>
     <div class="panel"><h3>ฝึกให้ได้ผล</h3><ul><li>เรียกพยัญชนะด้วยเสียงสั้นๆ ก่อน เช่น กอ แล้วค่อยต่อด้วย ไก่</li><li>เวลาสะกดคำ ให้พูดเรียงว่า พยัญชนะ สระ ตัวสะกด แล้วรวม เช่น จอ อา นอ จาน ถ้ามีวรรณยุกต์ค่อยเติมทีหลัง</li><li>เขียนให้เริ่มจากหัวเสมอ ใช้นิ้วหรือปากกาลากเอง ไม่จับมือเขียน</li><li>ฝึกวันละ 10–15 นาที ดีกว่าฝึกยาววันเดียว</li><li>เสียงอ่านสร้างจากคอมพิวเตอร์ ถ้าคำไหนฟังไม่ชัด ลองเปลี่ยนเป็นเสียงของเครื่องในช่องเสียงอ่าน หรืออ่านให้ลูกฟังเอง</li></ul></div>
     <div class="panel"><h3>${WEB ? 'ย้ายความก้าวหน้าไปอีกเครื่อง' : 'แชร์และเริ่มใหม่'}</h3>${WEB ? `<p>ความก้าวหน้าเก็บไว้ในเครื่องนี้ ถ้าจะใช้อีกเครื่อง ให้คัดลอกรหัสไปวางในหน้าเดียวกันของเครื่องนั้น</p><button class="btn" id="bcp" style="--c:var(--read)">คัดลอกรหัส</button><label>วางรหัสจากอีกเครื่อง<input id="bin" autocomplete="off"></label><button class="btn alt" id="bgo">รวมความก้าวหน้า</button><p class="msg" id="pm4" role="status"></p><p>เสียงที่อัดไม่ถูกเก็บหรือส่งไปที่ไหน ปิดหน้าฝึกแล้วหายทันที</p>` : '<claude-share></claude-share><p>ความก้าวหน้าเก็บไว้ในบัญชีที่เปิดใช้ ถ้าใช้บัญชีเดียวกันจะเห็นตรงกันทุกเครื่อง</p>'}<div class="row" style="justify-content:start"><button class="btn alt" id="prs">ล้างความก้าวหน้า</button></div><p class="msg" id="pm3" role="status"></p><p style="font-size:13px">ภาพประกอบ Fluent Emoji โดย Microsoft (MIT) ภาพของไทยวาดขึ้นใหม่ เสียงอ่าน MakhamTTS Paradee (PyThaiTTS, Apache 2.0) เพลงเป็นของเจ้าของช่อง YouTube แต่ละช่อง</p></div></div></div>`;
  }
};
const NAV = [['home', 'สวน', I.home, 'var(--jungle)'], ['sounds', 'ก–ฮ', I.snd, 'var(--coral)'], ...FOUR.map(k => [k, SK[k][0], I[k], SK[k][1]]), ['songs', 'เพลง', I.song, SK.song[1]]];
$('#nav').innerHTML = NAV.map(n => `<button data-go="#${n[0]}" id="n-${n[0]}" style="--c:${n[3]}">${n[2]}${n[1]}</button>`).join('');
$('#trees').innerHTML = [[60, 300, 170], [180, 262, 130], [1000, 262, 150], [1090, 296, 170], [300, 268, 96], [846, 262, 84], [-110, 280, 150], [-300, 250, 190], [1290, 270, 130], [1440, 250, 180]].map(([x, y, w]) => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 32 32">${PIC[x % 200 === 0 || x === 180 ? 'palm-tree' : 'deciduous-tree']}</svg>`).join('');
// ปรับกรอบภาพให้พอดีจอทุกสัดส่วน โดยไม่ตัดแม่ไก่หรือป้าย
const TREES = $('#trees').innerHTML, deco = { 1: `<svg x="1010" y="212" width="170" height="170" viewBox="0 0 32 32">${OWN._sala}</svg>`, 2: `<path d="M-500 352C-300 330-100 372 60 356M-500 336C-300 312-100 350 60 336M860 330C1000 300 1300 330 1700 306M880 346C1000 318 1300 348 1700 326" stroke="#E9C24F" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="3 13"/><g transform="translate(196 176)"><path d="M0 64L22 18 70 0l48 18 22 46v92H0z" fill="#D8432F"/><path d="M-8 70L16 14 70-7l54 21 24 56-10 4-22-52-46-17-46 17L2 74z" fill="#fff"/><path d="M42 156V92h56v64z" fill="#A92F20" stroke="#fff" stroke-width="5"/><path d="M42 92l56 64M98 92l-56 64" stroke="#fff" stroke-width="5"/><path d="M56 34h28v26H56z" fill="#7A2015" stroke="#fff" stroke-width="5"/></g><svg x="1000" y="236" width="150" height="150" viewBox="0 0 32 32">${PIC.tractor}</svg>`, 3: `<path d="M-500 286H1700V420H-500z" fill="#2F9FD8"/><path d="M-500 286H1700V312H-500z" fill="#5CBBE8"/><path d="M-470 332h60M-300 350h80M-120 330h70M60 344h90M210 326h60M880 340h80M1040 326h70M1200 346h90M1400 330h70M1560 348h60" stroke="#BFE6F7" stroke-width="7" stroke-linecap="round"/><svg x="546" y="250" width="100" height="100" viewBox="0 0 32 32">${OWN._sampao}</svg><svg x="960" y="262" width="84" height="84" viewBox="0 0 32 32">${PIC['spouting-whale']}</svg>` };
const PALM = [[40, 246, 170], [-130, 262, 150], [-320, 250, 180], [1062, 246, 180], [1240, 262, 150], [1420, 250, 180]].map(([x, y, w]) => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 32 32">${PIC['palm-tree']}</svg>`).join('');
const cut = (h, X) => h.replace(new RegExp(`<svg x="(${X})"[\\s\\S]*?</svg>(?=<svg|$)`, 'g'), '');
let scn = 0; const scene = l => { if (scn === l) return; scn = l; $('#zoo').setAttribute('class', 'lv' + l); $('#zoo').setAttribute('aria-label', LV[l].en); $('#deco').innerHTML = deco[l]; $('#trees').innerHTML = l === 3 ? PALM : l === 2 ? cut(TREES, '180|1000|1090|300') : cut(TREES, '1000|1090'); $('#sign').textContent = LV[l].en; };
const fit = () => { const b = $('#scene'), w = b.clientWidth, h = b.clientHeight; if (!w || !h) return; const W = Math.min(2000, Math.max(850, 640 * w / h > 1200 ? Math.max(1200, 548 * w / h) : 640 * w / h)), T = W * h / w; $('#zoo').setAttribute('viewBox', `${W > 1200 ? 600 - W / 2 : 160 * (1200 - W) / 370} ${640 - T} ${W} ${T}`); };
const sceneRO = new ResizeObserver(fit); sceneRO.observe($('#scene'));
let last = '';
const route = () => {
  const h = location.hash.slice(1) || 'home', [p, a] = h.split('-'), isS = p === 'snd' && SI[a] !== undefined, n = isS ? 'snd' : PG[p] && p !== 'snd' ? p : 'home', top = last !== h; last = h; if (n !== 'parent') gate = false;
  H.hidden = n !== 'home'; H.style.display = n === 'home' ? '' : 'none'; V.hidden = n === 'home'; if (n === 'home') PG.home(); else V.innerHTML = PG[n](a);
  const cur = n === 'snd' ? 'sounds' : n; $('#n-sounds').lastChild.textContent = lv() === 1 ? 'ก–ฮ' : 'บทเรียน'; $('#n-home').lastChild.textContent = ['', 'สวน', 'ฟาร์ม', 'เกาะ'][lv()]; $$('#nav button').forEach(b => b.id === 'n-' + cur ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); if (top) $('#main').scrollTop = 0; if (n === 'parent' && gate) wireParent(); BG.sync();
};
const nav = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
addEventListener('hashchange', route);
const FN = { mixed, paint, boss, tricky, twin, board, riddle, fill, opp, rhyme, hear, test };
const readPool = a => shuf(uniq(grp(a).flatMap(s => s.read)));
// หน้าเขียนทีละตัว: l = เส้นพื้นฐาน, v = สระ, t = วรรณยุกต์, n = เลขไทย, c = พยัญชนะ
const VOW = 'อะ อา อิ อี อึ อือ อุ อู เอะ เอ แอะ แอ โอะ โอ เอาะ ออ เออ เอีย เอือ อัว อำ ไอ ใอ เอา'.split(' '), TONE = ['อ่', 'อ้', 'อ๊', 'อ๋'], NUMW = ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า', 'สิบ'], NUMT = ['', ...'๑๒๓๔๕๖๗๘๙', '๑๐'];
const letItem = a => { const i = +a.slice(1); return a[0] === 'l' ? [{ d: LINES[i][1], t: LINES[i][0] }, []] : a[0] === 'v' ? [VOW[i], [VOW[i]]] : a[0] === 't' ? [TONE[i], [TN[TONE[i][1]]]] : a[0] === 'n' ? [NUMT[i], [NUMW[i]]] : [un(a).sp, [full1(a)]]; };
const go = v => {
  if (v[0] === '#') return nav(v.slice(1)); const [k, a] = v.split(':'); actx();
  if (k === 'snd') { nav('snd-' + a); play(full1(a), 400, full1(a)); } else if (k === 'cur') { if (lvOf(a) !== lv()) st.curs = { ...st.curs, [lv()]: st.cur }; st.cur = a; save(); nav('home'); } else if (k === 'theme') theme(a); else if (k === 'sent') sents(a); else if (k === 'ord') orders(a); else if (GO[k]) GO[k](a); else if (k === 'fn') FN[a](); else if (k === 'talk') talk(a); else if (k === 'story') story(a);
  else if (k === 'blend') { const s0 = grp(a)[0].id; run('read', 'blend.' + a, readPool(a).slice(0, 6).map((r, i) => (b, api) => blendStep(r, !i, grp(a).find(s => s.read.includes(r))?.id || s0, b, api))); } else if (k === 'dict') run('write', 'dict.' + a, readPool(a).slice(0, 6).map(r => (b, api) => build(r, b, api)));
  else if (k === 'let') { const [t, s] = letItem(a); run('write', 'let.' + a, [1, 1, 0].map(g => (b, api) => trace(t, g, b, api, s))); } else if (k === 'name') writeWord(a === 'k' ? 'อ.' + lv() : st.names[a], 'name.' + (a === 'k' ? 'k' + lv() : a));
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-play],[data-song],[data-yt],[data-ytall],[data-fav],[data-del],[data-cat],[data-gate],[data-lv],[data-songall],#gear,#count,#keeper,#bgm'); if (!t || SG.contains(t)) return; const d = t.dataset;
  if (d.go) go(d.go); else if (d.play) { const i = d.play.indexOf(':'), a = d.play.slice(0, i), b = d.play.slice(i + 1); play(...(a === 'ph' ? [full1(b), 400, full1(b)] : [b])); }
  else if (d.lv) { if (+d.lv !== lv()) { setLv(+d.lv); cat = ''; route(); play(ui(['', 'hello', 'farm', 'isle'][d.lv])); } } else if (d.songall !== undefined) { songAll = !songAll; cat = ''; route(); }
  else if (d.yt) player(seen().filter(s => s.id === d.yt).slice(0, 1), 0); else if (d.ytall) player(d.ytall === 'fav' ? seen().filter(s => st.fav.includes(s.id)) : d.ytall === 'now' ? SONGS.filter(s => s.s.includes(st.cur)) : seen(d.ytall), 0);
  else if (d.song !== undefined) { if (d.song) st.seen[d.song] = (st.seen[d.song] || 0) + 1; const q = day(); if (!q.done.includes('song')) q.done.push('song'); save(); }
  else if (d.fav) { st.fav = st.fav.includes(d.fav) ? st.fav.filter(x => x !== d.fav) : [...st.fav, d.fav]; save(); $$(`[data-fav="${CSS.escape(d.fav)}"]`).forEach(b => b.setAttribute('aria-pressed', st.fav.includes(d.fav))); }
  else if (d.del) { st.mine = st.mine.filter(m => m.id !== d.del); st.fav = st.fav.filter(x => x !== d.del); save(); route(); } else if (d.cat !== undefined) { cat = d.cat; const x = $('.chips').scrollLeft; route(); $('.chips').scrollLeft = x; }
  else if (d.gate) { if (d.gate === 'true') { gate = true; route(); } else { t.classList.add('shake'); setTimeout(route, 500); } } else if (t.id === 'bgm') { if (st.music === false || !BG.was) st.music = true; else st.music = false; save(); BG.sync(); BG.icon(); } else if (t.id === 'gear') nav('parent'); else if (t.id === 'count') nav('sounds'); else if (t.id === 'keeper') play(ui(['', 'hello', 'farm', 'isle'][lv()]));
});
addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('g[role=button]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
const ytId = u => (u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
const wireParent = () => {
  const ok = (id, t) => { const m = $(id); m.textContent = t; setTimeout(() => { if (m.isConnected) m.textContent = ''; }, 4500); };
  $('#pcur').onchange = e => { st.cur = e.target.value; save(); ok('#pm1', 'บันทึกแล้ว วันนี้ฝึก ' + nm(st.cur)); }; $('#plv').onchange = e => { setLv(+e.target.value); route(); ok('#pm1', 'เปลี่ยนเป็น' + LV[lv()].th + 'แล้ว'); }; $('#pgoal').onchange = e => { st.goal = +e.target.value; save(); ok('#pm1', 'บันทึกเป้าหมายแล้ว'); };
  $('#ppol').onchange = e => { st.pol = e.target.value; save(); ok('#pm1', 'บันทึกคำลงท้ายแล้ว'); };
  $('#pvoice').onchange = e => { st.voice = e.target.value; save(); if (st.voice === 'dev' && !thVoice()) { st.voice = 'app'; save(); e.target.value = 'app'; return ok('#pm1', 'เครื่องนี้ยังไม่มีเสียงภาษาไทย ให้เพิ่มในการตั้งค่าของเครื่องก่อน'); } play(ui('hello')); ok('#pm1', 'เปลี่ยนเสียงแล้ว'); };
  [0, 1, 2].forEach(i => $('#pn' + i).onchange = () => { const v = [0, 1, 2].map(j => [...$('#pn' + j).value.normalize('NFC')].filter(canWrite).join('').trim()); st.names = v.filter(Boolean); if (!st.names.length) st.names = ['ลาเต้']; save(); const bad = [0, 1, 2].some(j => $('#pn' + j).value.trim() !== v[j]); ok('#pm1', bad ? 'บันทึกแล้ว แต่ใช้ได้เฉพาะตัวอักษรไทย' : 'บันทึกชื่อแล้ว ไปฝึกได้ในหน้าเขียน'); });
  $('#yadd').onclick = () => { const id = ytId($('#yurl').value), t = $('#yname').value.trim(); if (!id) return ok('#pm2', 'ลิงก์นี้ไม่ใช่คลิป YouTube ลองคัดลอกจากปุ่มแชร์อีกครั้ง'); if (st.mine.some(m => m.id === id) || SONGS.some(s => s.id === id)) return ok('#pm2', 'มีเพลงนี้อยู่แล้ว'); st.mine.push({ id, t: t || 'เพลงที่เพิ่มเอง' }); save(); $('#yurl').value = $('#yname').value = ''; ok('#pm2', 'เพิ่มแล้ว อยู่ในหน้าเพลง'); };
  if (WEB) {
    $('#bcp').onclick = async () => { const c = btoa(unescape(encodeURIComponent(JSON.stringify(st)))); try { await navigator.clipboard.writeText(c); ok('#pm4', 'คัดลอกแล้ว ส่งให้ตัวเองทาง LINE แล้วไปวางที่อีกเครื่องได้'); } catch (e) { $('#bin').value = c; $('#bin').select(); ok('#pm4', 'คัดลอกจากช่องด้านล่างได้เลย'); } };
    $('#bgo').onclick = () => { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#bin').value.trim())))); if (!o || typeof o.stars !== 'object' || SI[o.cur] === undefined) throw 0; st = merge(st, { ...blank(), ...o }); save(); route(); ok('#pm4', 'รวมความก้าวหน้าแล้ว'); } catch (e) { ok('#pm4', 'รหัสไม่ครบ หรือเป็นรหัสของโปรแกรมอื่น ลองคัดลอกใหม่อีกครั้ง'); } };
  }
  let arm = false; $('#prs').onclick = e => { if (!arm) { arm = true; e.target.textContent = 'แตะอีกครั้งเพื่อยืนยัน'; setTimeout(() => { arm = false; if (e.target.isConnected) e.target.textContent = 'ล้างความก้าวหน้า'; }, 4000); return; } const k = st; st = { ...blank(), cur: LV[lv()].first, names: k.names, pol: k.pol, voice: k.voice, goal: k.goal, fav: k.fav, mine: k.mine, reset: Date.now() }; save(); route(); };
};
const hotS = window.claude?.hot, boot = d => { route(); if (d?.p) { gate = true; route(); if (d.u) $('#yurl').value = d.u; if (d.y) $('#yname').value = d.y; } };
hotS?.snapshot?.(() => ({ p: gate && !!$('#yurl'), u: $('#yurl')?.value, y: $('#yname')?.value })); if (hotS?.ready) hotS.ready(boot); else boot(hotS?.data);
for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => { BG.was = !!BG.src; }, true);
for (const ev of ['pointerup', 'click', 'keyup']) addEventListener(ev, () => { if (BG.seen && AU.ctx?.state === 'running') return; BG.seen = true; actx(); setTimeout(BG.sync, 60); }, true);
document.addEventListener('visibilitychange', () => BG.sync()); addEventListener('pagehide', () => BG.stop()); BG.icon();
addEventListener('pointerdown', () => { actx(); ['ui', 'w' + lv(), 's' + lv()].forEach(s => buf(s).catch(() => { })); }, { once: true });
try { speechSynthesis.getVoices(); } catch (e) { /* - */ }
}
