{
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0], wait = ms => new Promise(r => setTimeout(r, ms));
const WEB = !!window.ZOO_WEB; // เวอร์ชันบนเว็บของตัวเอง เล่น YouTube ในหน้าได้
const key = w => w.toLowerCase().replace(/[^a-z]/g, '');

/* ภาพ */
const OWN = {
  _zoo: '<path d="M3 9h3v21H3zM26 9h3v21h-3z" fill="#8A4F24"/><path d="M1 6c6-4 24-4 30 0l-1 8c-6-3-22-3-28 0z" fill="#B96F35"/><path d="M6 17h20v13H6z" fill="#8FDDF6"/><path d="M6 24c5-4 14-3 20-1v7H6z" fill="#4DB067"/><circle cx="16" cy="21" r="4.6" fill="#D9843B"/><circle cx="16" cy="21.4" r="3" fill="#FFCB3D"/><circle cx="15" cy="21" r=".6" fill="#12352B"/><circle cx="17" cy="21" r=".6" fill="#12352B"/><text x="16" y="11.4" font-size="6.4" font-weight="800" fill="#FFF3C9" text-anchor="middle" font-family="sans-serif">ZOO</text>',
  _igloo: '<path d="M2 27C2 6 30 6 30 27z" fill="#D8F0FA"/><path d="M16 11.3c8 0 14 5 14 15.7h-7C23 18 21 13 16 11.3z" fill="#B5DDEF"/><path d="M4.6 19h22.8M8 14.600h16M2 24h28M12 14.600V19M20 14.600V19M9 19v5M23 19v5" stroke="#7FB9D3" stroke-width="1" fill="none"/><path d="M11 27v-4a5 5 0 0110 0v4z" fill="#2A5C78"/>',
  'o-circle': '<circle cx="16" cy="16" r="13" fill="#F8752F"/>', 'o-triangle': '<path d="M16 3.500L30 28H2z" fill="#3FA34D" stroke="#3FA34D" stroke-width="2" stroke-linejoin="round"/>',
  _mud: '<path d="M2 15c2-5 9-3 12-5s12-2 14 2 4 8-2 10-8 3-13 2S0 21 2 15z" fill="#8A5A33"/><path d="M7 15c3-2 6-1 8-2s6 0 8 1" stroke="#A9764A" stroke-width="1.600" fill="none" stroke-linecap="round"/>'
};
const pic = (n, st = '') => `<svg class="pic" viewBox="0 0 32 32" ${st && `style="${st}"`} aria-hidden="true">${OWN[n] || PIC[n] || (n[0] === '#' ? `<rect x="2" y="2" width="28" height="28" rx="5" fill="#00A6ED"/><text x="16" y="22.500" font-size="${n.length > 2 ? 16 : 19}" font-weight="800" fill="#fff" text-anchor="middle" font-family="Andika,sans-serif">${n.slice(1)}</text>` : '')}</svg>`;
const wpic = w => pic(W[w][0]);
const ic = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  home: ic('<path d="M3 11l9-7 9 7M6 10v10h12V10M10 20v-5h4v5"/>'), snd: ic('<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M8 16l4-9 4 9M9.500 13h5"/>'),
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
const LS = 'latte-phonics-zoo-1', today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const blank = () => ({ cur: 'ai', curs: {}, tests: {}, stars: {}, err: {}, days: {}, fav: [], seen: {}, mine: [], names: ['Latte'], goal: 15, music: true, upd: 0, reset: 0 });
let st = blank(), doc = null, saveT = 0;
try { st = Object.assign(blank(), JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { /* ใช้ค่าเริ่มต้น */ }
const merge = (a, b) => {
  if ((a.reset || 0) !== (b.reset || 0)) return (a.reset || 0) > (b.reset || 0) ? a : b;
  const [n, o] = a.upd >= b.upd ? [a, b] : [b, a], r = { ...blank(), ...o, ...n }, mx = k => { r[k] = { ...o[k] }; for (const i in n[k]) r[k][i] = Math.max(r[k][i] || 0, n[k][i]); };
  mx('stars'); mx('seen'); r.tests = { ...o.tests, ...n.tests }; r.curs = { ...o.curs, ...n.curs }; r.days = { ...o.days };
  for (const d in n.days) { const p = r.days[d], q = n.days[d]; r.days[d] = p ? { min: Math.max(p.min, q.min), n: Math.max(p.n, q.n), done: [...new Set([...p.done, ...q.done])] } : q; }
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
const got = id => FOUR.filter(k => st.stars[id + '.' + k]).length, full = id => got(id) === 4;
if (SI[st.cur] === undefined) st.cur = 'ai';
// ระดับชั้นดูจากบทที่กำลังเรียน ข้อมูลเดิมจึงเป็นอนุบาล 1 โดยไม่ต้องแปลง
const lvOf = id => S[SI[id]].lv, lv = () => lvOf(st.cur), unitsOf = l => S.filter(s => s.lv === l), U = () => unitsOf(lv());
const setLv = l => { st.curs = { ...st.curs, [lv()]: st.cur }; st.cur = SI[st.curs[l]] !== undefined && lvOf(st.curs[l]) === l ? st.curs[l] : LV[l].first; if (full(st.cur)) st.cur = nextOf(st.cur); save(); };
const nextOf = id => { const L = unitsOf(lvOf(id)), i = L.findIndex(s => s.id === id); for (let j = 1; j < L.length; j++) { const s = L[(i + j) % L.length]; if (!full(s.id)) return s.id; } return id; };
const DUP = { '2y': 'happy', '3yy': 'sky', '3owa': 'snow', '3owb': 'cow' };
const nm = id => { const s = S[SI[id]]; return s.lv === 1 ? `/${s.sp}/` : s.sp + (DUP[id] ? ` (${DUP[id]})` : ''); };
const fz = sp => { const n = sp.length, z = n < 4 && !(n === 3 && sp !== 'll') ? 1 : n === 3 ? .74 : n < 6 ? .56 : .46; return z === 1 ? sp : `<span style="font-size:${z}em;line-height:1.050;text-align:center">${sp}</span>`; };
if (full(st.cur) && !st.days[today()]) st.cur = nextOf(st.cur);
let singing = false, act = Date.now(); addEventListener('pointerdown', () => { act = Date.now(); }, true);
setInterval(() => { if (!document.hidden && (singing || Date.now() - act < 90000)) { day().min += .5; save(); } }, 30000);

const H = $('#home'), SG = $('#stage');
/* เสียง */
const AU = { ctx: null, load: {}, tok: 0, src: null };
const actx = () => { if (!AU.ctx) { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* - */ } AU.ctx = new (window.AudioContext || window.webkitAudioContext)(); } if (AU.ctx.state !== 'running') AU.ctx.resume(); return AU.ctx; };
const buf = sp => AU.load[sp] ||= fetch('a/' + sp + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(async b => {
  try { return await new OfflineAudioContext(1, 1, 24000).decodeAudioData(b.slice(0)); } catch (e) { return new Promise((a, z) => actx().decodeAudioData(b, a, z)); }
}).catch(e => { delete AU.load[sp]; throw e; });
const hush = () => { AU.tok++; BG.duck(false); try { AU.src?.stop(); } catch (e) { /* - */ } AU.src = null; };
const tts = t => new Promise(r => { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .8; u.onend = u.onerror = r; speechSynthesis.speak(u); setTimeout(r, 4000); } catch (e) { r(); } });
// เล่นรายการเสียงต่อกัน: [กลุ่ม, คีย์] หรือจำนวนมิลลิวินาทีที่เว้น  คืนค่า true ถ้าเล่นจบ
const play = async (...list) => {
  hush(); const me = AU.tok, c = actx(); BG.duck(true); $$('.spk').forEach(b => b.classList.add('on'));
  for (const it of list) {
    if (me !== AU.tok) return false;
    if (typeof it === 'number') { await wait(it); continue; }
    const [sp, k] = it, p = AUDIO[sp]?.[k];
    try {
      if (!p) throw 0; const b = await buf(sp); if (me !== AU.tok) return false;
      await new Promise(r => { const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.onended = r; s.start(0, Math.max(0, p[0] - .02), p[1] + .07); AU.src = s; setTimeout(r, p[1] * 1000 + 600); });
    } catch (e) { if (sp === 'words' || sp === 'w2' || sp === 'w3') await tts(k); }
  }
  if (me === AU.tok) { $$('.spk').forEach(b => b.classList.remove('on')); BG.duck(false); }
  return me === AU.tok;
};
/* เพลงหน้าแรก: เล่นเฉพาะหน้าสวน หยุดเมื่อเข้าบทเรียน เปิดหน้าอื่น หรือสลับแอป */
const BG = {
  buf: null, src: null, gain: null, at: 0, t0: 0, LOOP: [.15, 73.84615625], VOL: .32, low: false, seen: false,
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
const ph = s => ['ph', s], wd = w => { const k = key(w); return [['words', 'w2', 'w3'].find(x => AUDIO[x]?.[k]) || 'words', k]; }, ui = k => ['ui', k];
const phs = id => S[SI[id]].ph.flatMap((p, i) => i ? [30, ph(p)] : [ph(p)]), px = p => p.s ? [ph(p.s)] : []; // เสียงของบท และเสียงของตัวสะกดหนึ่งตัว (e ท้ายคำเงียบ)
const sy = id => [{ 1: 'say', 2: 's2', 3: 's3' }[lvOf(id)], id], tkS = (t, k) => [{ 1: 'talk', 2: 't2', 3: 't3' }[t.lv], t.id + k], stS = (s, k) => [{ 1: 'story', 2: 'y2', 3: 'y3' }[s.lv], s.id + k], gmS = g => ['s' + g.lv, 'g' + g.i], rdS = r => ['s' + r.lv, 'r' + RIDDLE.indexOf(r)];
const beep = (fs, t = .11, v = .12, type = 'triangle') => { const c = actx(); fs.forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(), s = c.currentTime + i * t; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + t * 1.700); o.connect(g).connect(c.destination); o.start(s); o.stop(s + t * 1.800); }); };
const ding = () => beep([784, 1047]), buzz = () => beep([220, 196], .12, .09, 'sine'), tada = () => beep([523, 659, 784, 1047, 1319], .1);
const confetti = () => { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; for (let i = 0; i < 44; i++) { const d = document.createElement('i'); d.className = 'conf'; d.style.cssText = `left:${Math.random() * 100}vw;background:${pick(['#FF5A47', '#FFC91F', '#1F7FD6', '#7A45BD', '#3FA34D'])};--dx:${Math.random() * 200 - 100}px;--r:${Math.random() * 900}deg;--t:${2 + Math.random() * 1.800}s`; document.body.append(d); setTimeout(() => d.remove(), 4000); } };

/* เวทีเล่น */
let S0 = null;
// o: {skill, title, n, key, step(i, box, api)}  api: next(), miss(sound), ask(ข้อความ, เสียงที่เล่นซ้ำ)
const stage = o => {
  hush(); const c = SK[o.skill][1]; S0 = o; BG.stop(); let i = -1, bad = 0, missed = false, alive = true; const bads = new Set();
  SG.style.setProperty('--c', c); SG.hidden = false; $('#app').inert = true;
  SG.innerHTML = `<div class="top"><button class="round" id="sx" aria-label="ออก">${I.x}</button><div class="prog"><i style="width:0"></i></div><button class="round" id="sk" aria-label="ข้ามข้อนี้">${I.next}</button></div><div class="ask"></div><div class="box" id="box"></div>`;
  const box = $('#box'); let rep = null;
  const api = {
    get alive() { return alive; },
    ask(t, ...snd) { rep = snd; $('.ask', SG).innerHTML = `${snd.length ? `<button class="spk" id="srep" aria-label="ฟังอีกครั้ง">${I.spk}</button>` : ''}<span>${esc(t)}</span>`; if (snd.length) $('#srep').onclick = () => play(...snd); },
    miss(s) { if (!missed) { missed = true; bad++; bads.add(i); } if (s) st.err[s] = (st.err[s] || 0) + 1; },
    good(s) { if (s && st.err[s]) st.err[s] = Math.max(0, st.err[s] - .5); },
    next() { if (!alive) return; missed = false; i++; $('.prog i', SG).style.width = Math.min(100, i / o.n * 100) + '%'; if (i >= o.n) return end(); box.innerHTML = ''; box.className = 'box'; hush(); o.step(i, box, api); }
  };
  const quit = () => { alive = false; hush(); stopMic(); SG.hidden = true; SG.innerHTML = ''; $('#app').inert = false; S0 = null; route(); };
  const end = () => {
    alive = false; stopMic(); const n = o.score ? o.score(bad) : bad === 0 ? 3 : bad / o.n <= .4 ? 2 : 1, was = o.snd && full(o.snd);
    st.stars[o.key] = Math.max(st.stars[o.key] || 0, n); const d = day(); d.n++; if (!d.done.includes(o.skill)) d.done.push(o.skill); save();
    const born = o.snd && !was && full(o.snd), z = born && S[SI[o.snd]], nx = o.snd && FOUR.find(k => !st.stars[o.snd + '.' + k]);
    $('.ask', SG).innerHTML = ''; $('#sk').remove(); tada(); confetti();
    box.innerHTML = `<div class="fin pop">${o.sum ? o.sum(bads) : born ? pic(z.zi) + `<h2>ได้ ${esc(z.zt)} ${['', 'เข้าสวนสัตว์แล้ว', 'เข้าฟาร์มแล้ว', 'มาอยู่บนเกาะแล้ว'][z.lv]}!</h2><p class="say s">${esc(z.ze)}</p>` : `<h2>เก่งมาก ลาเต้!</h2>`}${stars(n)}<div class="row"><button class="btn alt" id="fa">${I.re} เล่นอีกครั้ง</button>${nx ? `<button class="btn" id="fn" style="--c:${SK[nx][1]}">ไปต่อ: ${SK[nx][0]} ${I.next}</button>` : `<button class="btn" id="fn" style="--c:var(--jungle)">${I.ok} เสร็จแล้ว</button>`}</div></div>`;
    $('#fa').onclick = () => o.re ? o.re() : stage(o.again ? o.again() : o); $('#fn').onclick = () => { if (nx) { quit(); GO[nx](o.snd); } else quit(); };
    play(300, ...(born ? [ui('animal'), wd(z.ze)] : [ui(pick(['great', 'well', 'wow', 'done']))]));
  };
  $('#sx').onclick = quit; $('#sk').onclick = () => { api.miss(); api.next(); }; api.quit = quit; api.next(); return api;
};
addEventListener('keydown', e => { if (e.key === 'Escape' && !SG.hidden) $('#sx')?.click(); });
// ข้อเลือกตอบ
const choose = (box, api, { opts, ok, html, cls = '', label, good, sound, after, done: onOk, fail }) => {
  const n = opts.length; const d = document.createElement('div'); d.className = `opts ${cls} ${n === 3 ? 'k3' : ''}`; d.style.setProperty('--n', n); d.style.setProperty('--m', Math.max(3, ...opts.map(o => String(o).length)));
  d.innerHTML = opts.map((o, i) => `<button data-i="${i}" class="${cls === 'pics' ? '' : 'let'}" aria-label="${esc(label ? label(o) : o)}">${html(o)}</button>`).join(''); box.append(d); let done = false;
  d.onclick = async e => {
    const b = e.target.closest('button'); if (!b || done || b.disabled) return;
    if (opts[b.dataset.i] === ok) { done = true; b.classList.add('yes', 'pop'); onOk?.(); ding(); api.good(sound); await wait(250); await play(...(after || []), 120, ui(pick(['great', 'yes', 'wow']))); if (api.alive) { await wait(150); if (d.isConnected) api.next(); } }
    else { b.classList.add('no', 'shake'); b.disabled = true; buzz(); api.miss(sound); fail?.(); await wait(260); play(ui('again'), 150, ...(good || [])); }
  };
};
const CONF = { uu: 'oo', oo: 'uu', dh: 'th', th: 'dh', ue: 'oo', o: 'u', u: 'o' };
const spOf = id => S[SI[id]].sp, learned = () => { const L = U(); return L.slice(0, Math.max(12, L.findIndex(s => s.id === st.cur) + 1, ...L.map((s, i) => got(s.id) ? i + 1 : 0))); };
const others = (id, n, bad = () => false) => { const me = S[SI[id]], sn = me.ph.join(), out = [], used = new Set([me.sp]), L = learned(); const P = me.lv > 1 ? shuf(unitsOf(me.lv)).sort((a, b) => (b.g === me.g) - (a.g === me.g)) : shuf(L.concat(L.length < 16 ? U().slice(0, 18) : [])); for (const s of P) { if (out.length === n) break; if (s.id === id || CONF[id] === s.id || s.ph.join() === sn || used.has(s.sp) || bad(s)) continue; used.add(s.sp); out.push(s.id); } return out; };
// คำที่ภาพใกล้กันมาก จะไม่อยู่ในข้อเดียวกัน
const KIN = {}; 'smile happy glad grin joy face|snow snowman frost snowy cold ice cube|glass drink straw cup mug smoothie|plane airplane jet airport|treasure gem jewel diamond|sweet candy|toy soft doll|cake birthday|dog puppy|rabbit bunny hare|sand beach|fly bug|rock stone|fry pan cook kitchen|stew pot|city town houses|sky sunny sun day hot|football ball sport|grandma grandpa old|rain rainy cloud cloudy stormy|smog fog|lamb sheep ram ewe|elk deer|mouse mice rat|baby young|doctor nurse|pencil write pen ink crayon|smell nose|tear sad cry|hear ear|care friends|leaf plant grass seed|light lamp|sweep broom brush|earth globe|brick wall|pair socks|swim surf sea|wind windy|mother girl sister|father boy brother|bird crow|pay money|bank store school hospital|bike motorcycle|car bus truck|goat sheep|orange tomato|train|island beach|bubble soap sponge|teacher girl|police pilot|clap hand|watch clock|chicken hen rooster|snake worm|big elephant|small ant|baby bottle|run walk fast|paw dog|magic witch|talk loud'.split('|').forEach((g, i) => g.split(' ').forEach(w => (KIN[w] ||= []).push(i)));
const kin = (a, b) => KIN[a]?.some(i => KIN[b]?.includes(i));
const distract = (w, n, pool) => { const u = new Set([W[w][0]]), out = []; for (const x of shuf(pool)) { if (out.length === n) break; if (W[x] && x !== w && !u.has(W[x][0]) && !kin(x, w) && !out.some(o => kin(o, x))) { u.add(W[x][0]); out.push(x); } } return out; };
const NOPIC = new Set(['up', 'this', 'that', 'them', 'look', 'point', 'loud', 'quick', 'count', 'zero', 'soft', 'sweet', 'smash', 'smog', 'sport', 'care', 'think', 'new', 'year', 'hear', 'glad', 'grin', 'slice', 'smell', 'help', 'wrap', 'joy', 'drink', 'treasure', 'space']);
const exPool = () => learned().flatMap(s => s.ex).filter(w => !NOPIC.has(w));
// หาตำแหน่งตัวสะกดในคำ รองรับ a_e: คืนรายการ [เริ่ม, จบ]
const find = (w, sp) => { for (const p of sp.split(' ')) { if (p[1] === '_') { const m = w.match(new RegExp(p[0] + '[^aeiou]e(?!.*' + p[0] + '[^aeiou]e)')); if (m) return [[m.index, m.index + 1], [m.index + 2, m.index + 3]]; } else { const i = p === 'y' || p === 'le' ? w.lastIndexOf(p) : w.indexOf(p); if (i >= 0) return [[i, i + p.length]]; } } return null; };
const cutUp = (w, sp, f) => { const r = find(w, sp); if (!r) return esc(w); let o = '', at = 0; for (const [a, b] of r) { o += esc(w.slice(at, a)) + f(w.slice(a, b)); at = b; } return o + esc(w.slice(at)); };
const opt = o => `<span class="abc">${fz(spOf(o))}</span>`;
const said = (id, w) => { const t = ' ' + S[SI[id]].say.toLowerCase().replace(/[^a-z ]/g, '') + ' '; return t.includes(w) || t.split(' ').some(x => x && kin(x, w)); };
const sentPics = id => { const s = S[SI[id]]; return shuf([s.key, ...distract(s.key, 2, exPool().filter(w => !said(id, w)))]); };
const picsOf = p => { const m = p.match(/^(\d):(.+)/), q = p.match(/^@(\w+)-(\w+)/); return q ? place(q[2], q[1]) : m ? wpic(m[2]).repeat(+m[1]) : wpic(p); };
const GTIP = { 'a an': 'ใช้ an หน้าคำที่ขึ้นต้นด้วยเสียง a e i o u', 's ท้ายคำ': 'หนึ่งอันไม่เติม s มากกว่าหนึ่งเติม s', 'he she it': 'ผู้ชายใช้ he ผู้หญิงใช้ she สัตว์หรือสิ่งของใช้ it', 'in on under': 'in ข้างใน on ข้างบน under ข้างใต้', 'am is are': 'I ใช้ am คนเดียวหรืออันเดียวใช้ is หลายคนใช้ are', 'กำลังทำ -ing': 'กำลังทำอยู่ตอนนี้ เติม ing', 'เรื่องที่ผ่านมา': 'เรื่องที่จบไปแล้ว เปลี่ยนรูปคำ เช่น go เป็น went', 'has have': 'I you we they ใช้ have นอกนั้นใช้ has', 'เปรียบเทียบ': 'เทียบสองสิ่ง เติม er แล้วตามด้วย than', 'คำถาม': 'What อะไร Who ใคร Where ที่ไหน How many กี่อัน', 'there is there are': 'มีหนึ่งใช้ there is มีหลายอันใช้ there are', 'คำเชื่อม': 'and และ because เพราะว่า', 'can cannot': 'can ทำได้ cannot ทำไม่ได้' };
const Q = {
  snd: (id, box, api) => { const p = phs(id); api.ask(lvOf(id) > 1 ? 'ได้ยินเสียงนี้ เขียนด้วยตัวไหน' : 'เสียงนี้คือตัวไหน', ...p); play(ui(lvOf(id) > 1 ? 'start' : 'which'), 200, ...p, 350, ...p); choose(box, api, { opts: shuf([id, ...others(id, 3)]), ok: id, sound: id, html: opt, label: spOf, good: p, after: p }); },
  // เติมตัวสะกดที่หายไปในคำ
  gap: (id, w, box, api) => { api.ask('เติมตัวไหนให้เป็นคำนี้', wd(w)); play(ui('same'), 200, wd(w), 400, wd(w)); box.innerHTML = `<div class="hint sm">${wpic(w)}</div><div class="say">${cutUp(w, spOf(id), x => `<i class="gap">${x}</i>`)}</div>`; choose(box, api, { opts: shuf([id, ...others(id, 2, s => !!find(w, s.sp))]), ok: id, sound: id, html: opt, label: spOf, good: [wd(w)], after: [wd(w)], done: () => $$('.gap', box).forEach(g => g.classList.add('in')) }); },
  // อ่านคำเอง แล้วเลือกภาพ
  rw: (id, w, box, api) => { api.ask('อ่านคำนี้ แล้วแตะภาพ'); play(ui('blend')); box.innerHTML = `<div class="say">${esc(w)}</div>`; choose(box, api, { cls: 'pics', opts: shuf([w, ...distract(w, 2, exPool())]), ok: w, sound: id, html: wpic, label: () => 'ภาพ', good: [], after: [wd(w)] }); },
  // อ่านประโยค แล้วเลือกภาพ
  sent: (id, box, api) => { const s = S[SI[id]]; api.ask('อ่านประโยค แล้วแตะภาพที่อยู่ในประโยค'); play(ui('sent')); box.innerHTML = `<div class="say s line">${s.say.split(' ').map(w => `<button>${esc(w)}</button>`).join(' ')}</div>`; $('.line', box).onclick = e => { const b = e.target.closest('button'); if (b) play(wd(b.textContent)); }; choose(box, api, { cls: 'pics', opts: sentPics(id), ok: s.key, sound: id, html: wpic, label: () => 'ภาพ', good: [sy(id)], after: [sy(id)] }); },
  // ฟังประโยค แล้วเลือกภาพ
  hs: (id, box, api) => { const s = S[SI[id]]; api.ask('ฟังประโยค แล้วแตะภาพที่ได้ยิน', sy(id)); play(ui('pic'), 200, sy(id), 600, sy(id)); choose(box, api, { cls: 'pics', opts: sentPics(id), ok: s.key, sound: id, html: wpic, label: () => 'ภาพ', good: [sy(id)], after: [wd(s.key)] }); },
  rid: (r, box, api) => { api.ask('ฟังคำใบ้ แล้วทายว่าคืออะไร', rdS(r)); play(ui('riddle'), 200, rdS(r)); box.innerHTML = `<p class="say s" id="rt" hidden>${esc(r.t)}</p>`; choose(box, api, { cls: 'pics', opts: shuf([r.a, ...r.o]), ok: r.a, html: wpic, label: () => 'ภาพ', good: [rdS(r)], after: [wd(r.a)], fail: () => { $('#rt').hidden = false; } }); },
  fil: (g, box, api) => { const [a, b] = g.t.split('___'); api.ask('คำไหนหายไป'); play(ui('fill')); box.innerHTML = `<div class="gp">${picsOf(g.p)}</div><div class="say s">${esc(a)}<i class="gap w">${esc(g.a)}</i>${esc(b)}</div>`; choose(box, api, { cls: 'tx', opts: shuf([g.a, ...g.o]), ok: g.a, html: o => `<span class="abc">${esc(o)}</span>`, good: [], after: [gmS(g)], done: () => $('.gap', box).classList.add('in'), fail: () => { if (!$('.tip', box)) box.insertAdjacentHTML('beforeend', `<p class="note tip">${esc(GTIP[g.h] || g.h)}</p>`); } }); },
  op: ([a, b], box, api) => { api.ask('คำตรงข้ามคือคำไหน', wd(a)); play(ui('opp'), 200, wd(a)); const P = OPP.flat().filter(w => w !== a && w !== b); box.innerHTML = `<div class="hint sm">${wpic(a)}</div><div class="say s">${esc(a)}</div>`; choose(box, api, { cls: 'pics cap', opts: shuf([b, ...distract(b, 2, P.filter(w => !kin(w, a)))]), ok: b, html: o => wpic(o) + `<span>${esc(o)}</span>`, good: [wd(a)], after: [wd(a), 150, wd(b)] }); },
  pic: (id, w, box, api) => { api.ask('ฟังแล้วแตะภาพให้ถูก', wd(w)); play(ui('pic'), 200, wd(w), 400, wd(w)); choose(box, api, { cls: 'pics', opts: shuf([w, ...distract(w, 3, exPool())]), ok: w, sound: id, html: o => wpic(o), label: o => 'ภาพ', good: [wd(w)], after: [wd(w)] }); },
  inw: (id, w, box, api) => {
    if (lvOf(id) > 1) return Q.gap(id, w, box, api); const first = spOf(id).split(' ').some(p => w.startsWith(p)), has = s => s.sp.split(' ').some(p => w.includes(p));
    api.ask(first ? 'คำนี้ขึ้นต้นด้วยเสียงไหน' : 'ได้ยินเสียงไหนในคำนี้', wd(w)); play(ui(first ? 'first' : 'inw'), 200, wd(w), 400, wd(w));
    box.innerHTML = `<div class="hint">${wpic(w)}</div>`; choose(box, api, { opts: shuf([id, ...others(id, 2, has)]), ok: id, sound: id, html: o => `<span class="abc">${spOf(o)}</span>`, label: spOf, good: [wd(w), 200, ph(id)], after: [ph(id), 200, wd(w)] });
  }
};
const weakest = (n, not) => { const L = learned().filter(s => s.id !== not); return shuf(L).sort((a, b) => (st.err[b.id] || 0) - (st.err[a.id] || 0)).slice(0, n * 2).sort(() => Math.random() - .5).slice(0, n).map(s => s.id); };
const exOf = id => { const e = S[SI[id]].ex.filter(w => !NOPIC.has(w)); return shuf(e.length ? e : S[SI[id]].ex); };

const GO = {
  listen(id) {
    const mk = () => { const e = exOf(id), r = weakest(2, id), a = i => e[i % e.length]; const L = lvOf(id) > 1 ? [['snd', id], ['pic', id, a(0)], ['inw', id, a(1)], ['snd', r[0]], ['pic', id, a(2)], ['hs', id], ['inw', id, a(0)], ['hs', r[1]]] : [['snd', id], ['pic', id, a(0)], ['inw', id, a(1)], ['snd', r[0]], ['pic', id, a(2)], ['inw', id, a(0)], ['snd', r[1]], ['snd', id]];
      return { skill: 'listen', snd: id, key: id + '.listen', n: L.length, step: (i, b, api) => Q[L[i][0]](...L[i].slice(1), b, api), again: mk }; }; return stage(mk());
  },
  speak(id) { const s = S[SI[id]], P = phs(id), L = [{ pn: s.zi, t: s.sp, th: s.act, snd: s.lv > 1 ? [...P, 300, wd(s.ex[0])] : [...P, 350, ...P] }, ...s.ex.slice(0, 4).map(w => ({ p: w, t: w, th: W[w][1], snd: [wd(w)], hot: s })), { pn: s.lv > 1 ? W[s.key][0] : s.zi, t: s.say, th: '', snd: [sy(id)], long: 1 }]; sayStage(id + '.speak', L, id); },
  read(id) {
    const s = S[SI[id]], G = S.filter(x => x.lv === s.lv && x.g === s.g), pool = G.flatMap(x => x.read), L = [...new Set([...s.read, ...shuf(pool)])].filter(r => W[seg2(r).w]).slice(0, s.lv > 1 ? 4 : 5);
    if (s.lv === 1) return blend(id + '.read', L, id); const J = [...L, ['sent', id], ['sent', pick(G.filter(x => x !== s)).id]];
    stage({ skill: 'read', snd: id, key: id + '.read', n: J.length, step: (i, b, api) => Array.isArray(J[i]) ? Q.sent(J[i][1], b, api) : blendStep(J[i], !i, id, b, api) });
  },
  write(id) {
    const s = S[SI[id]], B = s.read.filter(r => seg2(r).parts.length > 1), L = [];
    if (s.lv === 1) { const parts = s.sp.split(' '); for (const p of parts) L.push(['t', p, 1]); L.push(['t', parts[0], 0]); shuf(B).slice(0, 3).forEach(r => L.push(['b', r])); }
    else { const T = [...s.ex, ...B.map(r => seg2(r).w)].filter(w => w.length < 7 && find(w, s.sp)).sort((a, b) => a.length - b.length); L.push(['w', T[0] || s.ex[0]]); shuf(B).slice(0, 3).forEach(r => L.push(['b', r])); L.push(['o', id]); }
    stage({ skill: 'write', snd: id, key: id + '.write', n: L.length, step: (i, b, api) => ({ t: () => trace(L[i][1], L[i][2], b, api, [ph(id)]), w: () => trace(L[i][1], 1, b, api, [wd(L[i][1])]), b: () => build(L[i][1], b, api), o: () => order(id, b, api) })[L[i][0]]() });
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
const hot = (w, s) => s ? cutUp(w, s.sp, x => `<mark>${x}</mark>`) : esc(w);
const sayStage = (k, L, snd) => {
  let tried = 0;
  stage({
    skill: 'speak', snd, key: k, n: L.length, score: () => tried >= L.length ? 3 : tried >= L.length / 2 ? 2 : 1, step(i, box, api) {
      const c = L[i]; let url = null, did = false; api.ask(c.q ? 'ฟังคำถาม แล้วตอบ' : 'ฟังแล้วพูดตาม', ...c.snd);
      box.innerHTML = `${c.q ? `<div class="bub"><button aria-label="ฟังคำถาม" id="sq">${I.spk}</button><span>${esc(c.q)}</span></div>` : ''}<div class="hint">${pic(c.pn || W[c.p]?.[0] || c.p)}</div><div class="say ${c.long ? 's' : ''}">${hot(c.t, c.hot)}</div>${c.th ? `<p class="th">${esc(c.th)}</p>` : ''}
       <div class="row"><button class="btn rec" id="sr">${I.mic}<span>${micBad ? 'ตาหนูพูด' : 'อัดเสียงหนู'}</span></button><button class="btn alt" id="sp" hidden>${I.play} ฟังเสียงหนู</button><button class="btn" id="sn" style="--c:var(--read)" hidden>${I.ok} พูดได้แล้ว</button></div><p class="note" id="sm" hidden></p>`;
      if (c.q) { $('#sq').onclick = () => play(c.qs); play(c.qs, 500, ...c.snd); } else play(...(i ? [] : [ui('say'), 200]), ...c.snd, 500, ...c.snd);
      const R = $('#sr'); let stop = null, on = false;
      R.onclick = async () => {
        if (stop) return stop(); if (on) return; on = true; hush(); const lab = $('span', R); let b = null; R.classList.add('live'); lab.textContent = 'พูดเลย...';
        b = await record(c.long ? 6000 : 3500, f => { stop = f; beep([880], .1); lab.textContent = 'แตะเมื่อพูดจบ'; });
        if (!R.isConnected) return; if (!b) { await play(ui('turn')); await wait(c.long ? 3500 : 2200); }
        stop = null; on = false; R.classList.remove('live'); lab.textContent = 'พูดอีกที'; if (!did) { did = true; tried++; } $('#sn').hidden = false;
        if (b) { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); $('#sp').hidden = false; if (await play(...c.snd)) $('#sp').click(); }
        else { const m = $('#sm'); m.hidden = false; m.textContent = WEB ? 'ยังใช้ไมโครโฟนไม่ได้ ให้กดอนุญาตไมโครโฟนของเว็บนี้ในเบราว์เซอร์ แล้วเปิดหน้านี้ใหม่ ระหว่างนี้ให้ผู้ใหญ่ช่วยฟังแล้วกด “พูดได้แล้ว”' : 'เครื่องนี้อัดเสียงไม่ได้ ให้ผู้ใหญ่ช่วยฟังแล้วกด “พูดได้แล้ว” ถ้าอยากอัดเสียง ลองเปิดหน้านี้ใน Safari หรือ Chrome แล้วอนุญาตไมโครโฟน'; }
      };
      $('#sp').onclick = () => { hush(); const a = new Audio(url); a.play().catch(() => { }); }; $('#sn').onclick = async () => { ding(); await play(ui(pick(['great', 'wow', 'yes']))); if (R.isConnected) api.next(); };
    }
  });
};

/* อ่าน: แตะทีละเสียง ต่อเป็นคำ แล้วเลือกภาพ */
const blend = (k, L, snd) => stage({ skill: 'read', snd, key: k, n: L.length, step: (i, box, api) => blendStep(L[i], !i, snd, box, api) });
const blendStep = (r, intro, snd, box, api) => {
    const g = seg2(r), ps = g.parts, hit = new Set(); api.ask('แตะทีละเสียง แล้วอ่านรวมเป็นคำ', ...ps.flatMap(p => [...px(p), 160]));
    box.innerHTML = `<div class="tiles">${ps.map((p, j) => `<button class="tile ${p.s === null ? 'mute' : p.g.length > 1 ? 'two' : ''}" data-j="${j}" aria-label="${p.s === null ? 'ไม่ออกเสียง' : 'เสียง'} ${p.g}">${p.g}</button>`).join('')}</div><div id="bx"><button class="btn" id="bg" style="--c:var(--read)">${I.play} ลากเสียงรวมคำ</button></div>`;
    if (intro) play(ui('blend')); let shown = false;
    const show = () => {
      if (shown) return; shown = true; $('#bx').remove(); api.ask('คำนี้คือภาพไหน', ...ps.flatMap(p => [...px(p), 60]));
      const pool = learned().flatMap(s => s.read.map(r => seg2(r).w)).concat(exPool()).filter(w => W[w] && !NOPIC.has(w));
      choose(box, api, { cls: 'pics', opts: shuf([g.w, ...distract(g.w, 2, pool)]), ok: g.w, sound: snd, html: o => wpic(o), label: () => 'ภาพ', good: ps.flatMap(p => [...px(p), 60]), after: [wd(g.w)] });
    };
    $('.tiles', box).onclick = async e => { const t = e.target.closest('.tile'); if (!t) return; t.classList.add('lit'); setTimeout(() => t.classList.remove('lit'), 600); hit.add(t.dataset.j); const ok = await play(...px(ps[t.dataset.j]), 40); if (ok && hit.size === ps.length && t.isConnected) { await wait(250); show(); } };
    $('#bg').onclick = async () => { for (const [j, p] of ps.entries()) { const t = $$('.tile', box)[j]; if (!t) return; t.classList.add('lit'); const ok = await play(...px(p), p.s ? 20 : 250); t.classList.remove('lit'); if (!ok) return; } if (box.isConnected) show(); };
};

/* เขียน: ลากตามลำดับเส้น */
const NS = 'http://www.w3.org/2000/svg';
const trace = (txt, guide, box, api, snd, head = '') => {
  const gl = [...txt].filter(c => STROKE[c]), n = gl.length, WD = n * 96 + 24; api.ask(guide ? 'ลากตามจุดสีแดง ทีละเส้น' : 'ลองเขียนเอง เริ่มที่จุดสีแดง', ...snd); if (guide) play(ui(gl.length > 2 ? 'tw' : 'trace'), 150, ...snd); else play(...snd);
  box.innerHTML = `${head}<svg id="trace" viewBox="0 -8 ${WD} 164" role="img" aria-label="ลากเส้นตัว ${esc(txt)}"><g stroke-width="1.400"><path d="M0 10H${WD}M0 140H${WD}" stroke="#D3DCD8"/><path d="M0 50H${WD}" stroke="#9BC7F2" stroke-dasharray="5 5"/><path d="M0 100H${WD}" stroke="#F09A8E" stroke-width="2"/></g><g id="gs"></g></svg>`;
  const sv = $('#trace'), G = $('#gs'), el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
  const SS = []; gl.forEach((c, gi) => { const g = el('g', { transform: `translate(${gi * 96 + 12} 0)` }, G); STROKE[c].forEach(d => SS.push({ d, g, ox: gi * 96 + 12 })); });
  const base = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  SS.forEach(s => { if (s.d[0] === '.') { const [x, y] = s.d.slice(1).split(' '); s.dot = [+x, +y]; el('circle', { cx: x, cy: y, r: 8, fill: guide ? '#DCCDF0' : '#EFE8F7' }, s.g); } else { s.bg = el('path', { d: s.d, ...base, stroke: guide ? '#DCCDF0' : '#EFE8F7', 'stroke-width': guide ? 17 : 11 }, s.g); s.len = s.bg.getTotalLength(); s.pts = Array.from({ length: Math.ceil(s.len / 3) + 1 }, (_, i) => { const p = s.bg.getPointAtLength(Math.min(s.len, i * 3)); return [p.x, p.y]; }); } });
  const sc = () => 1 / Math.max(.2, sv.getScreenCTM().a); // หน่วยภาพต่อพิกเซล: คำยาวบนจอเล็กต้องเผื่อปลายนิ้ว
  let k = 0, at = 0, down = false, off = 0, slips = 0; const top = el('g', {}, G);
  const cue = () => {
    top.innerHTML = ''; const s = SS[k]; if (!s) return; const p = s.dot || s.pts[at], t = el('g', { transform: `translate(${s.ox} 0)` }, top);
    if (!s.dot) { if (guide) el('path', { d: s.d, ...base, stroke: '#fff', 'stroke-width': 2, 'stroke-dasharray': '1 7' }, t); const q = s.pts[Math.min(at + 7, s.pts.length - 1)], a = Math.atan2(q[1] - p[1], q[0] - p[0]); el('path', { d: 'M12 -5L20 0L12 5', ...base, stroke: '#E2452F', 'stroke-width': 3.400, transform: `translate(${p[0]} ${p[1]}) rotate(${a * 57.300})` }, t); }
    el('circle', { cx: p[0], cy: p[1], r: 7.500, fill: '#FF5A47', stroke: '#fff', 'stroke-width': 2 }, t);
  };
  const fill = s => { s.ink ||= el('path', { d: s.d, ...base, stroke: '#7A45BD', 'stroke-width': 13, 'stroke-dasharray': `${s.len} ${s.len}` }, s.g); s.ink.setAttribute('stroke-dashoffset', s.len - Math.min(s.len, at * 3)); };
  const fin = async () => { top.innerHTML = ''; ding(); G.classList.add('pop'); await play(...snd, 150, ui(pick(['great', 'wow']))); if (sv.isConnected) { if (slips > 6) api.miss(); api.next(); } };
  const nextS = () => { k++; at = 0; down = false; if (k >= SS.length) fin(); else { beep([660], .07, .07); cue(); } };
  const pos = e => { const m = sv.getScreenCTM().inverse(), X = e.clientX, Y = e.clientY; return { x: m.a * X + m.c * Y + m.e, y: m.b * X + m.d * Y + m.f }; };
  const move = e => {
    const s = SS[k]; if (!s || s.dot || !down) return; e.preventDefault(); const z = sc(), T = Math.max(15, 13 * z), F = Math.max(34, 30 * z);
    for (const v of (e.getCoalescedEvents?.() || []).concat(e)) { const p = pos(v), x = p.x - s.ox; let best = -1; for (let j = at; j <= Math.min(at + 9, s.pts.length - 1); j++) if (Math.hypot(s.pts[j][0] - x, s.pts[j][1] - p.y) < T) best = j; if (best > at) { at = best; off = 0; } else if (Math.hypot(s.pts[at][0] - x, s.pts[at][1] - p.y) > F) off++; if (at >= s.pts.length - 2) { at = s.pts.length + 1; fill(s); nextS(); return; } }
    fill(s); if (off > 12) { off = 0; slips++; down = false; buzz(); cue(); }
  };
  sv.onpointerdown = e => { const s = SS[k]; if (!s) return; e.preventDefault(); try { sv.setPointerCapture(e.pointerId); } catch (x) { /* - */ } const p = pos(e), q = s.dot || s.pts[at]; if (Math.hypot(q[0] - (p.x - s.ox), q[1] - p.y) > Math.max(24, 22 * sc())) { cue(); top.firstChild?.classList.add('pop'); return; } if (s.dot) { el('circle', { cx: s.dot[0], cy: s.dot[1], r: 8, fill: '#7A45BD' }, s.g); nextS(); return; } down = true; off = 0; if (top.lastChild) top.innerHTML = ''; fill(s); };
  sv.onpointermove = move; sv.onpointerup = sv.onpointercancel = () => { if (down) { down = false; cue(); } }; cue();
};
// เขียนตามคำบอก: เรียงตัวอักษร
const build = (r, box, api) => {
  const g = seg2(r), ps = g.parts; let at = 0; const set = new Set(ps.map(p => p.g)), ex = shuf(['a', 'e', 'i', 'o', 't', 'n', 'm', 's', 'd', 'l', ...(SI[st.cur] > 17 ? ['ai', 'oa', 'ee'] : []), ...(lv() > 1 ? ['u', 'r', 'p', 'oo', 'sh', 'ch', 'ou'] : [])]).filter(x => !set.has(x) && !ps.some(p => p.g.includes(x) || x.includes(p.g))).slice(0, 2), T = shuf([...ps.map(p => p.g), ...ex]);
  api.ask('ฟังแล้วเรียงตัวอักษรให้เป็นคำ', wd(g.w)); play(ui('build'), 200, wd(g.w), 400, wd(g.w));
  box.innerHTML = `<div class="hint">${wpic(g.w)}</div><div class="tiles" id="sl">${ps.map(() => '<span class="slot"></span>').join('')}</div><div class="tiles" id="tl">${T.map(t => `<button class="tile ${t.length > 1 ? 'two' : ''}">${t}</button>`).join('')}</div>`;
  $('#tl').onclick = async e => {
    const b = e.target.closest('.tile'); if (!b || b.classList.contains('used') || at >= ps.length) return;
    if (b.textContent === ps[at].g) { const s = $$('.slot', box)[at], p = ps[at]; s.textContent = p.g; s.classList.add('in', 'pop'); b.classList.add('used'); at++; if (at < ps.length) play(...px(p)); else { ding(); await play(...px(p), 200, wd(g.w), 150, ui(pick(['great', 'yes', 'wow']))); if (s.isConnected) api.next(); } }
    else { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); buzz(); api.miss(SI[ps[at].s] !== undefined ? ps[at].s : null); play(150, ...px(ps[at])); }
  };
};
// เรียงคำเป็นประโยค
const order = (id, box, api) => {
  const s = S[SI[id]], K = s.say.split(' '); let at = 0, T = shuf(K); if (T.join() === K.join()) T.reverse(); api.ask('ฟัง แล้วเรียงคำให้เป็นประโยค', sy(id)); play(ui('order'), 200, sy(id));
  box.innerHTML = `<div class="hint sm">${wpic(s.key)}</div><div class="sline" aria-live="polite">${K.map(() => '<span></span>').join('')}</div><div class="tiles" id="tl">${T.map(t => `<button class="wt">${esc(t)}</button>`).join('')}</div>`;
  $('#tl').onclick = async e => {
    const b = e.target.closest('.wt'); if (!b || b.classList.contains('used') || at >= K.length) return;
    if (b.textContent === K[at]) { const q = $$('.sline span', box)[at]; q.textContent = K[at]; q.classList.add('in', 'pop'); b.classList.add('used'); at++; if (at < K.length) play(wd(b.textContent)); else { ding(); await play(sy(id), 200, ui(pick(['great', 'yes', 'wow']))); if (q.isConnected) api.next(); } }
    else { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); buzz(); api.miss(id); if (at) $$('.sline span', box)[at - 1].classList.add('pop'); }
  };
};
const writeWord = (name, k) => { const L = [...name].filter(c => STROKE[c]); stage({ skill: 'write', key: k, n: L.length, step(i, box, api) { let n = -1; const head = `<div class="name">${[...name].map(c => { if (STROKE[c]) n++; return `<span class="${n < i ? 'd' : n === i && STROKE[c] ? 'c' : ''}">${esc(c)}</span>`; }).join('')}</div>`; trace(L[i], 1, box, api, [], head); } }); };
const letterSound = c => G2S[c.toLowerCase()] || { q: 'qu' }[c.toLowerCase()] || c.toLowerCase();
const board = () => {
  let p = '#12352B', lines = [], cur = null;
  stage({
    skill: 'write', key: 'z.board', n: 1, score: () => 3, step(_, box, api) {
      api.ask('กระดานฝึกเขียน'); box.innerHTML = `<canvas id="ink"></canvas><div class="pens">${['#12352B', '#E2452F', '#1F7FD6', '#0B7A5C', '#7A45BD'].map((c, i) => `<button style="--p:${c}" data-c="${c}" aria-label="สี ${i + 1}" aria-pressed="${!i}"></button>`).join('')}<button class="btn alt" id="bu" style="width:auto;border-radius:99px">${I.undo} ย้อน</button><button class="btn alt" id="bc" style="width:auto;border-radius:99px">ลบหมด</button><button class="btn" id="bd" style="width:auto;border-radius:99px;background:var(--read)">${I.ok} เสร็จ</button></div>`;
      const cv = $('#ink'), x = cv.getContext('2d'); const draw = () => {
        const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; if (!r.height) return; if (cv.width !== Math.round(r.width * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); } x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, r.width, r.height);
        const row = Math.min(190, r.height / Math.max(1, Math.round(r.height / 170))); for (let y = 0; y + row <= r.height + 2; y += row) { [[.12, '#D3DCD8', []], [.4, '#9BC7F2', [8, 8]], [.72, '#F09A8E', []], [.96, '#D3DCD8', []]].forEach(([k, c, q]) => { x.beginPath(); x.setLineDash(q); x.lineWidth = 2; x.strokeStyle = c; x.moveTo(0, y + row * k); x.lineTo(r.width, y + row * k); x.stroke(); }); }
        x.setLineDash([]); x.lineCap = x.lineJoin = 'round'; x.lineWidth = 9; for (const l of lines) { x.strokeStyle = l.c; x.beginPath(); l.p.forEach(([a, b], i) => i ? x.lineTo(a * r.width, b * r.height) : x.moveTo(a * r.width, b * r.height)); if (l.p.length === 1) x.lineTo(l.p[0][0] * r.width + .1, l.p[0][1] * r.height); x.stroke(); }
      };
      const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
      cv.onpointerdown = e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = { c: p, p: [at(e)] }; lines.push(cur); draw(); }; cv.onpointermove = e => { if (cur) { cur.p.push(at(e)); draw(); } }; cv.onpointerup = cv.onpointercancel = () => { cur = null; };
      $$('.pens [data-c]').forEach(b => b.onclick = () => { p = b.dataset.c; $$('.pens [data-c]').forEach(o => o.setAttribute('aria-pressed', o === b)); }); $('#bu').onclick = () => { lines.pop(); draw(); }; $('#bc').onclick = () => { lines = []; draw(); }; $('#bd').onclick = () => api.next(); draw(); const ro = new ResizeObserver(draw); ro.observe(cv);
    }
  });
};

/* ฟังคำสั่ง: ระบายสี และผู้ดูแลสวนสัตว์สั่ง */
const ART = {
  fish: '<path class="f" d="M16 50C30 24 66 26 78 48L96 32V70L78 54C66 76 30 78 16 50Z"/><circle cx="34" cy="46" r="4" fill="#12352B"/><path d="M52 36c6 8 6 20 0 28" fill="none"/>', ball: '<circle class="f" cx="50" cy="50" r="38"/><path d="M12 50h76M50 12c-22 20-22 56 0 76M50 12c22 20 22 56 0 76" fill="none"/>',
  hat: '<path class="f" d="M26 66c0-44 48-44 48 0z"/><path class="f" d="M8 66c20-8 64-8 84 0 4 10-88 10-84 0z"/>', kite: '<path class="f" d="M50 6L80 40 50 78 20 40Z"/><path d="M50 6v72M20 40h60M50 78c-10 8 10 10 0 18" fill="none"/>',
  star: '<path class="f" d="M50 8l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 39l30-3z"/>', house: '<path class="f" d="M20 46h60v44H20z"/><path class="f" d="M10 48L50 12l40 36z"/><path d="M42 90V64h16v26M28 56h10v10H28zM62 56h10v10H62z" fill="#fff"/>',
  flower: '<path d="M50 56v38M50 80c10-10 18-8 20-6-2 8-12 10-20 6z" fill="#4DB067"/><g class="f"><circle cx="50" cy="20" r="14"/><circle cx="50" cy="56" r="14"/><circle cx="32" cy="38" r="14"/><circle cx="68" cy="38" r="14"/></g><circle cx="50" cy="38" r="10" fill="#fff"/>', balloon: '<path class="f" d="M50 6c40 0 34 52 0 62C16 58 10 6 50 6z"/><path d="M50 68l-6 8h12zM50 76c-8 8 8 12 0 20" fill="none"/>',
  car: '<path class="f" d="M6 66c0-12 8-16 18-16 6-14 12-20 26-20s24 8 28 20c10 0 16 6 16 16v8H6z"/><path d="M34 50c4-10 8-12 16-12v12zM56 38c8 0 12 4 14 12H56z" fill="#fff"/><circle cx="28" cy="76" r="10" fill="#12352B"/><circle cx="72" cy="76" r="10" fill="#12352B"/>', cup: '<path class="f" d="M18 26h52l-6 56H24z"/><path d="M68 36c20-4 22 30-2 28" fill="none"/>'
};
const art = (o, c = '#fff') => `<svg viewBox="0 0 100 100" stroke="#12352B" stroke-width="3.600" stroke-linejoin="round" stroke-linecap="round" style="color:${c}"><style>.f{fill:currentColor}</style>${ART[o]}</svg>`;
const paint = () => { const O = shuf(PAINT), C = shuf(Object.keys(COLORS)); stage({
  skill: 'listen', key: 'z.paint', n: 6, step(i, box, api) {
    const o = O[i], c = C[i], z = O[(i + 1 + (Math.random() * 3 | 0)) % O.length]; let pen = null; const snd = ['color', `${o}-${c}`]; api.ask('ฟังแล้วระบายสีให้ถูก', snd); play(...(i ? [] : [ui('paint'), 200]), snd, 700, snd);
    box.innerHTML = `<div class="pair">${shuf([o, z]).map(a => `<button data-o="${a}" aria-label="${a}">${art(a)}</button>`).join('')}</div><div class="pens">${Object.entries(COLORS).map(([n, h]) => `<button style="--p:${h}" data-c="${n}" aria-label="${n}" aria-pressed="false"></button>`).join('')}</div><p class="th">เลือกสี แล้วแตะภาพ</p>`;
    $('.pens', box).onclick = e => { const b = e.target.closest('button'); if (!b) return; pen = b.dataset.c; $$('.pens button', box).forEach(q => q.setAttribute('aria-pressed', q === b)); beep([660], .06, .06); };
    $('.pair', box).onclick = async e => { const b = e.target.closest('button'); if (!b || b.dataset.ok) return; if (!pen) { $('.pens', box).classList.add('shake'); setTimeout(() => $('.pens', box)?.classList.remove('shake'), 500); return; } const s = $('svg', b); if (b.dataset.o === o && pen === c) { $$('.pair button', box).forEach(q => q.dataset.ok = 1); s.style.color = COLORS[c]; b.classList.add('pop'); ding(); await wait(500); await play(ui(pick(['great', 'wow', 'yes']))); if (b.isConnected) api.next(); } else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 500); buzz(); api.miss(); play(ui('again'), 150, snd); } };
  }, again: null }); };
const place = (a, z) => { const p = { in: 24, on: 6, under: 52 }[z], an = `<svg x="29" y="${p}" width="42" height="42" viewBox="0 0 32 32">${PIC[W[a][0]]}</svg>`, bx = z === 'under' ? '<path d="M14 18h72v30H14z" fill="#C98848"/><path d="M14 18h72v8H14z" fill="#E0A766"/><path d="M18 48h8v44h-8zM74 48h8v44h-8z" fill="#A0672F"/>' : '<path d="M16 52h68v40H16z" fill="#C98848"/>'; const top = z === 'in' ? '<path d="M16 52l-10 12M84 52l10 12" stroke="#A0672F" stroke-width="5" stroke-linecap="round"/>' : z === 'on' ? '<path d="M12 46h76v9H12z" fill="#E0A766"/>' : ''; return `<svg viewBox="0 0 100 96">${z === 'in' ? '<path d="M20 44h60v10H20z" fill="#7F4E1F"/>' + an + bx + top : z === 'on' ? bx + top + an : bx + an}</svg>`; };
const boss = () => { const L = shuf([...shuf(SIZE.flatMap(a => [['z', 'big', a], ['z', 'small', a]])).slice(0, 4), ...shuf(PLACE.flatMap(a => ['in', 'on', 'under'].map(z => ['p', z, a]))).slice(0, 4)]); stage({
  skill: 'listen', key: 'z.boss', n: L.length, step(i, box, api) {
    const [t, z, a] = L[i], snd = ['color', `${z}-${a}`]; api.ask('ฟังคำสั่ง แล้วแตะภาพ', snd); play(...(i ? [] : [ui('keeper'), 200]), snd, 700, snd);
    if (t === 'z') { const b = pick(SIZE.filter(x => x !== a)), O = shuf([a, b].flatMap(x => ['big', 'small'].map(s => s + ' ' + x))); choose(box, api, { cls: 'pics', opts: O, ok: `${z} ${a}`, html: o => { const [s, x] = o.split(' '); return pic(W[x][0], s === 'small' ? 'width:44%;height:44%' : ''); }, label: () => 'ภาพ', good: [snd], after: [] }); }
    else choose(box, api, { cls: 'pics', opts: shuf(['in', 'on', 'under']), ok: z, html: o => place(a, o), label: () => 'ภาพ', good: [snd], after: [] });
  } }); };
const zk = k => lv() === 1 ? k : k + lv();
const mixed = () => { const w = weakest(8), L = w.map((id, i) => lv() > 1 && i % 4 === 3 ? ['hs', id] : i % 3 === 1 ? ['pic', id, exOf(id)[0]] : i % 3 === 2 ? ['inw', id, exOf(id)[0]] : ['snd', id]); stage({ skill: 'listen', key: zk('z.mix'), n: L.length, step: (i, b, api) => Q[L[i][0]](...L[i].slice(1), b, api), again: null }); };
const tricky = () => { const TR = [, TRICKY, TRICKY2, TRICKY3][lv()], L = shuf(TR).slice(0, 8); stage({ skill: 'read', key: zk('z.tricky'), n: 8, step(i, box, api) { const w = L[i]; api.ask('แตะคำที่ได้ยิน', wd(w)); play(ui('word'), 200, wd(w), 400, wd(w)); choose(box, api, { cls: 'tx', opts: shuf([w, ...shuf(TR.filter(x => x !== w && !(w === 'be' && x === 'he'))).slice(0, 3)]), ok: w, html: o => `<span class="abc">${o}</span>`, good: [wd(w)], after: [wd(w)] }); } }); };
// วางภาพโดยยึดฐานของตัวภาพ
const put = ([n, x, y, w]) => n === '_mud' ? pic(n, `left:${x}%;bottom:${100 - y}%;width:${w}%;height:30%`).replace('0 0 32 32"', '0 7 32 21" preserveAspectRatio="none"') : pic(n, `left:${x}%;bottom:${100 - y}%;width:${w}%`);
// hear = ฟังอย่างเดียว ไม่เห็นตัวหนังสือ
const story = (id, hear) => { const s = STORY.find(x => x.id === id), qk = i => s.lv === 1 ? 'q' : 'q' + i; stage({
  skill: hear ? 'listen' : 'read', key: (hear ? 'hear.' : 'story.') + id, n: s.p.length + s.q.length, step(i, box, api) {
    if (i >= s.p.length) { const j = i - s.p.length, [q, ok, o] = s.q[j], a = stS(s, qk(j)); api.ask(q, a); play(a); return choose(box, api, { cls: 'pics', opts: shuf(o), ok, html: w => wpic(w), label: () => 'ภาพ', good: [a], after: [wd(ok)] }); }
    const [t, it] = s.p[i], a = stS(s, i); api.ask(hear ? 'ฟังนิทานให้ดี เดี๋ยวมีคำถาม' : i ? 'อ่านเอง หรือแตะคำเพื่อฟัง' : s.t, a);
    box.innerHTML = `<div class="page ${s.sky}">${it.map(put).join('')}</div>${hear ? '' : `<div class="say s line">${t.split(' ').map(w => `<button>${esc(w)}</button>`).join(' ')}</div>`}<div class="row"><button class="btn alt" id="ra">${I.spk} ${hear ? 'ฟังอีกครั้ง' : 'ฟังทั้งประโยค'}</button><button class="btn" id="rn" style="--c:var(--${hear ? 'listen' : 'read'})">${hear ? 'หน้าต่อไป' : 'อ่านแล้ว'} ${I.next}</button></div>`;
    if (hear) play(...(i ? [] : [ui('hear'), 250]), a); else if (!i) play(stS(s, 't'));
    if (!hear) $('.line', box).onclick = async e => { const b = e.target.closest('button'); if (!b) return; b.classList.add('hot'); await play(wd(b.textContent)); b.classList.remove('hot'); };
    $('#ra').onclick = () => play(a); $('#rn').onclick = () => { if (!hear) ding(); api.next(); };
  } }); };
const hear = () => { const L = STORY.filter(s => s.lv === lv()); story((L.find(s => !st.stars['hear.' + s.id]) || pick(L)).id, true); };
const talk = id => { const t = TALK.find(x => x.id === id); sayStage('talk.' + id, t.q.map((q, i) => ({ q: q[0], qs: tkS(t, i + 'q'), t: q[1], th: q[3], pn: q[2], long: 1, snd: [tkS(t, i + 'a')] }))); };
const quiz = (skill, k, L) => stage({ skill, key: k, n: L.length, step: (i, b, api) => Q[L[i][0]](...L[i].slice(1), b, api) });
const riddle = () => quiz('listen', zk('z.riddle'), shuf(RIDDLE.filter(r => r.lv === lv())).slice(0, 6).map(r => ['rid', r]));
const fill = () => quiz('read', zk('z.fill'), shuf(GRAM.filter(g => g.lv === lv())).slice(0, 8).map(g => ['fil', g]));
const opp = () => quiz('listen', zk('z.opp'), shuf(OPP).slice(0, 7).map(p => ['op', Math.random() < .5 ? p : [p[1], p[0]]]));
const sents = a => quiz('read', 'sent.' + a, shuf(grp(a)).slice(0, 6).map(s => ['sent', s.id]));
const orders = a => { const L = shuf(grp(a)).slice(0, 4); stage({ skill: 'write', key: 'ord.' + a, n: L.length, step: (i, b, api) => order(L[i].id, b, api) }); };
// คำศัพท์ตามหมวด: แตะฟังให้ครบ แล้วทาย
const theme = id => { const t = THEME.find(x => x.id === id), w = shuf(t.w), L = [null, ...w.slice(0, 4).map(x => ['l', x]), ...w.slice(4).concat(w).slice(0, 4).map(x => ['r', x])]; stage({
  skill: 'listen', key: 'th.' + id, n: L.length, step(i, box, api) {
    if (!i) { api.ask(`${t.en}: แตะฟังทีละคำ แล้วพูดตาม`); play(ui('learn')); box.innerHTML = `<div class="thg">${t.w.map(x => `<button data-w="${x}">${wpic(x)}<span class="abc">${esc(x)}</span><small>${esc(W[x][1])}</small></button>`).join('')}</div><button class="btn" id="tn" style="--c:var(--read)">ไปทายกัน ${I.next}</button>`; $('.thg', box).onclick = e => { const b = e.target.closest('button'); if (b) { b.classList.add('on'); play(wd(b.dataset.w)); } }; $('#tn').onclick = () => api.next(); return; }
    const [m, x] = L[i], O = shuf([x, ...distract(x, 3, t.w)]); if (O.length < 3) O.push(...shuf(t.w.filter(y => !O.includes(y))).slice(0, 3 - O.length));
    if (m === 'l') { api.ask('ฟังแล้วแตะภาพให้ถูก', wd(x)); play(ui('pic'), 200, wd(x), 400, wd(x)); choose(box, api, { cls: 'pics', opts: O, ok: x, html: wpic, label: () => 'ภาพ', good: [wd(x)], after: [wd(x)] }); }
    else { api.ask('ภาพนี้คือคำไหน'); play(ui('word')); box.innerHTML = `<div class="hint">${wpic(x)}</div>`; choose(box, api, { cls: 'tx', opts: O, ok: x, html: o => `<span class="abc">${esc(o)}</span>`, good: [], after: [wd(x)] }); }
  } }); };
// แบบทดสอบท้ายระดับ 20 ข้อ
const CAT = { snd: 'ฟังเสียง', pic: 'ฟังคำ', hs: 'ฟังประโยค', rid: 'ฟังประโยค', inw: 'ตัวสะกด', rw: 'อ่านคำ', sent: 'อ่านประโยค', fil: 'ไวยากรณ์', col: 'ฟังประโยค', tri: 'อ่านคำ' };
Q.tri = (w, box, api) => { api.ask('แตะคำที่ได้ยิน', wd(w)); play(ui('word'), 200, wd(w), 400, wd(w)); choose(box, api, { cls: 'tx', opts: shuf([w, ...shuf(TRICKY.filter(x => x !== w && !(w === 'be' && x === 'he'))).slice(0, 2)]), ok: w, html: o => `<span class="abc">${o}</span>`, good: [wd(w)], after: [wd(w)] }); };
Q.col = (a, z, box, api) => { const snd = ['color', `${z}-${a}`]; api.ask('ฟัง แล้วแตะภาพ', snd); play(snd, 700, snd); choose(box, api, { cls: 'pics', opts: shuf(['in', 'on', 'under']), ok: z, html: o => place(a, o), label: () => 'ภาพ', good: [snd], after: [] }); };
const test = () => {
  const l = lv(), T = shuf(unitsOf(l)); let at = 0; const nx = (f = () => true) => { for (let j = 0; j < T.length; j++) { const s = T[at++ % T.length]; if (f(s)) return s; } return T[0]; }, X = s => exOf(s.id)[0], rd = s => s.read.map(r => seg2(r).w).filter(w => W[w] && !NOPIC.has(w)), mk = { snd: () => ['snd', nx().id], pic: () => { const s = nx(); return ['pic', s.id, X(s)]; }, inw: () => { const s = nx(); return ['inw', s.id, X(s)]; }, rw: () => { const s = nx(q => rd(q).length); return ['rw', s.id, pick(rd(s))]; }, hs: () => ['hs', nx().id], sent: () => ['sent', nx().id] };
  const A = (k, n) => Array.from({ length: n }, () => mk[k]()), Gm = n => shuf(GRAM.filter(g => g.lv === l)).slice(0, n).map(g => ['fil', g]), Rd = n => shuf(RIDDLE.filter(r => r.lv === l)).slice(0, n).map(r => ['rid', r]);
  const L = l === 1 ? [...A('snd', 5), ...A('pic', 4), ...A('inw', 4), ...A('rw', 3), ...shuf(TRICKY).slice(0, 2).map(w => ['tri', w]), ...shuf(PLACE).slice(0, 2).map(a => ['col', a, pick(['in', 'on', 'under'])])] : l === 2 ? [...A('snd', 2), ...A('pic', 3), ...A('inw', 3), ...A('hs', 2), ...A('rw', 3), ...A('sent', 3), ...Gm(3), ...Rd(1)] : [...A('snd', 2), ...A('pic', 2), ...A('inw', 3), ...A('rw', 2), ...A('sent', 4), ...Gm(4), ...Rd(3)];
  const by = b => { const r = {}; L.forEach((q, i) => { const c = CAT[q[0]]; r[c] ||= [0, 0]; r[c][1]++; if (!b.has(i)) r[c][0]++; }); return r; };
  stage({ skill: 'read', key: 'test.' + l, re: test, n: L.length, score: b => b <= 3 ? 3 : b <= 8 ? 2 : 1, step: (i, b, api) => Q[L[i][0]](...L[i].slice(1), b, api), 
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
const card = (o) => `<button class="card" data-go="${o.go}" style="--c:${o.c || 'var(--ink)'}">${o.big ? `<div class="big">${o.big}</div>` : pic(o.pic)}<b>${o.t}</b><span>${o.s}</span>${stars(st.stars[o.k] || 0)}</button>`;
const sec = (t, p = '', x = '') => `<div class="sec"><h3>${t}</h3>${p ? `<p>${p}</p>` : ''}${x}</div>`;
// กลุ่มบท: '3' คืออนุบาล 1 กลุ่ม 3 ส่วน '2g3' คืออนุบาล 2 กลุ่ม 3
const grp = a => { const [l, g] = String(a).includes('g') ? String(a).split('g').map(Number) : [1, +a]; return S.filter(s => s.lv === l && s.g === g); }, gid = g => lv() === 1 ? '' + g : lv() + 'g' + g, gs = () => LV[lv()].gr.slice(1).map((t, i) => [i + 1, t]);
const lvTabs = () => `<div class="lvs" role="group" aria-label="ระดับชั้น">${[1, 2, 3].map(l => `<button data-lv="${l}" aria-pressed="${l === lv()}">${LV[l].th}</button>`).join('')}</div>`;
const lbs = L => L.map(s => s.sp.split(' ')[0]).filter((x, i, a) => a.indexOf(x) === i).join(' ');
const hero = (k, txt) => { const s = S[SI[st.cur]]; return `<div class="hero" style="--c:${SK[k][1]}"><div><div class="big">${fz(s.sp)}</div><div><h2>${SK[k][0]}: ${s.lv === 1 ? 'เสียงวันนี้' : 'บทวันนี้'} ${nm(s.id)}</h2><p>${txt}</p>${stars(st.stars[s.id + '.' + k] || 0)}</div><button class="btn" data-go="${k}:${s.id}">${I.play} เริ่ม${SK[k][0]}</button></div></div>`; };
const SPOT = [[448, 402, 100], [520, 500, 116], [704, 400, 104], [688, 520, 118], [826, 470, 116], [880, 366, 92]];
const seen = c => SONGS.concat(st.mine.map(m => ({ c: 'mine', id: m.id, t: m.t, ch: 'เพิ่มเอง', len: '', why: '', s: [] }))).filter(s => !c || s.c === c);
const song = s => { const c = SONG_CAT.find(x => x.id === s.c) || { c: '#0E5A43', pic: 'musical-note' }; return `<article class="song" style="--c:${c.c}">${WEB ? `<button class="go" data-yt="${esc(s.id)}">` : `<a href="https://www.youtube.com/watch?v=${encodeURIComponent(s.id)}" target="_blank" rel="noopener" data-song="${esc(s.id)}">`}<div class="cov">${pic(s.s.length ? S[SI[s.s[0]]].zi : c.pic)}<div class="play">${I.play}</div>${s.len ? `<em>${s.len} นาที</em>` : ''}</div><div class="txt"><b>${esc(s.t)}</b><span>${esc(s.ch)}</span><span>${esc(s.why)}</span></div>${WEB ? '</button>' : '</a>'}<button class="fav" data-fav="${esc(s.id)}" aria-pressed="${st.fav.includes(s.id)}" aria-label="เพลงโปรด">${I.heart}</button>${s.c === 'mine' ? `<button class="del" data-del="${esc(s.id)}">ลบ</button>` : ''}</article>`; };
const allBtn = (L, id) => WEB ? `<button class="btn" style="--c:var(--ink)" data-ytall="${id}">${I.play} เล่นต่อเนื่อง ${L.length} เพลง</button>` : `<a class="btn" style="--c:var(--ink)" target="_blank" rel="noopener" data-song="" href="https://www.youtube.com/watch_videos?video_ids=${L.map(s => s.id).join(',')}">${I.play} เล่นต่อเนื่อง ${L.length} เพลง</a>`;
let cat = '', gate = false, songAll = false;
const PG = {
  home() {
    const s = S[SI[st.cur]], l = s.lv, d = day(), A = U(), G = A.filter(x => x.g === s.g), n = A.filter(x => full(x.id)).length;
    scene(l);
    $('#spots').innerHTML = G.map((x, i) => { const [a, b, z] = SPOT[i], t = x.sp.length > 4 ? x.sp.split(' ')[0] : x.sp; return `<g class="spot ${full(x.id) ? '' : 'lock'}" data-go="snd:${x.id}" role="button" tabindex="0" aria-label="${LV[l].unit} ${x.sp} ${x.zt}"><ellipse cx="${a + z / 2}" cy="${b + z - 2}" rx="${z * .42}" ry="${z * .09}" fill="${l === 3 ? '#A9783A' : '#1D6B3A'}" opacity=".45"/><svg class="an" x="${a}" y="${b}" width="${z}" height="${z}" viewBox="0 0 32 32">${PIC[x.zi]}</svg><path d="M${a + z - 6} ${b + z * .5 + 26}v${z * .5 - 26}" stroke="#6E3C18" stroke-width="7"/><rect x="${a + z - 36}" y="${b + z * .5 - 14}" width="60" height="44" rx="10" fill="${x.id === s.id ? '#FF5A47' : '#FFF3C9'}" stroke="#6E3C18" stroke-width="4"/><text x="${a + z - 6}" y="${b + z * .5 + 18}" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${t.length > 3 ? 21 : t.length > 2 ? 26 : 30}" fill="${x.id === s.id ? '#fff' : '#12352B'}">${t}</text></g>`; }).join('');
    $('#count').innerHTML = `${pic(['', 'lion', 'cow', 'dolphin'][l])} ${n}/${A.length} ตัว`; const st5 = [...FOUR, 'song'], nx = st5.find(k => !d.done.includes(k)), all = !nx, end = n === A.length, w = l === 1 ? 'เสียง' : 'บท';
    $('#today').innerHTML = `<div class="lvw">${lvTabs()}</div><div><button class="big" data-go="snd:${s.id}" aria-label="${w}วันนี้ ${s.sp}">${fz(s.sp)}</button><div><h2>${end ? `จบ${LV[l].th}แล้ว เก่งมาก!` : all ? 'วันนี้ครบแล้ว เก่งมาก!' : full(s.id) ? w + 'นี้เก็บสัตว์ได้แล้ว' : `วันนี้ฝึก${l === 1 ? 'เสียง ' : 'บท '}${nm(s.id)}`}</h2><p>${end ? `<button class="btn" style="--c:var(--coral);min-height:44px;font-size:16px;margin-top:6px" ${l < 3 && st.stars['test.' + l] > 1 ? `data-lv="${l + 1}">ขึ้น${LV[l + 1].th}` : `data-go="fn:test">ทำแบบทดสอบท้ายระดับ`} ${I.next}</button>` : full(s.id) ? `<button class="btn" style="--c:var(--coral);min-height:44px;font-size:16px;margin-top:6px" data-go="cur:${nextOf(s.id)}">ไป${w}ต่อไป ${nm(nextOf(s.id))} ${I.next}</button>` : `ฝึกครบ 4 ทักษะ แล้ว${s.zt}จะมาอยู่${['', 'ในสวน', 'ในฟาร์ม', 'บนเกาะ'][l]}`}</p></div><div id="steps" style="grid-column:1/-1">${st5.map(k => `<button style="--c:${SK[k][1]}" class="${d.done.includes(k) ? 'ok' : k === nx ? 'on' : ''}" data-go="${k === 'song' ? '#songs' : k + ':' + s.id}">${I[k]}${SK[k][0]}</button>`).join('')}</div></div>`;
  },
  sounds() {
    const l = lv(), small = s => s.id === st.cur ? 'กำลังเรียน' : { uu: 'book', oo: 'moon', dh: 'this', th: 'three' }[s.id] || (l > 1 ? DUP[s.id] || s.ex[0] : '&nbsp;'), T = st.tests[l];
    return `<div class="wrap">${lvTabs()}${sec(l === 1 ? '42 เสียง ตามลำดับ Jolly Phonics' : `${LV[l].th}: ${LV[l].what}`, `แตะ${LV[l].unit}ไหนก็ฝึกได้เลย ครบ 4 ทักษะแล้วสัตว์จะปรากฏตัว`)}${gs().map(([g, t]) => sec(t) + `<div class="snds">${grp(gid(g)).map(s => `<button data-go="snd:${s.id}" class="${full(s.id) ? '' : 'lock'} ${s.id === st.cur ? 'now' : ''}"><span class="abc">${fz(s.sp)}</span>${pic(s.zi)}<small>${small(s)}</small><span class="dots">${FOUR.map(k => `<i ${st.stars[s.id + '.' + k] ? `class="${k[0]}"` : ''}></i>`).join('')}</span></button>`).join('')}</div>`).join('')}${sec('แบบทดสอบท้ายระดับ', 'ทำเมื่อเรียนใกล้จบ ใช้ดูว่าควรทวนเรื่องไหน')}<div class="grid">${card({ go: 'fn:test', k: 'test.' + l, big: 20, c: 'var(--ink)', t: 'ทดสอบ' + LV[l].th, s: T ? `ล่าสุดถูก ${T.n} จาก ${T.of} ข้อ` : '20 ข้อ ฟังและอ่าน' })}</div></div>`; },
  snd(id) {
    const s = S[SI[id]], m = SONGS.filter(x => x.s.includes(id)); return `<div class="wrap"><div class="one"><div class="lead"><div class="abc">${fz(s.sp)}</div>${full(id) ? pic(s.zi) : pic(s.zi, 'filter:brightness(0);opacity:.16')}<button class="btn" data-play="ph:${id}" style="--c:var(--coral)">${I.spk} ฟังเสียง</button><p><b>${s.lv === 1 ? 'ท่าประกอบ' : 'หลักจำ'}:</b> ${s.act}</p>${id === st.cur ? '' : `<button class="btn alt" data-go="cur:${id}" style="font-size:15px;min-height:44px">ตั้งเป็น${s.lv === 1 ? 'เสียง' : 'บท'}วันนี้</button>`}</div>
     <div><div class="words">${s.ex.map(w => `<button data-play="words:${w}">${wpic(w)}<span class="abc">${hot(w, s)}</span><small>${W[w][1]}</small></button>`).join('')}</div>${s.lv > 1 ? `<button class="sayb" data-play="say:${id}">${I.spk}<span class="abc">${esc(s.say)}</span></button>` : ''}<div class="four">${FOUR.map(k => `<button data-go="${k}:${id}" style="--c:${SK[k][1]}">${I[k]}${SK[k][0]}${stars(st.stars[id + '.' + k] || 0)}</button>`).join('')}</div></div></div>${m.length ? sec(s.lv === 1 ? 'เพลงของเสียงนี้' : 'เพลงของบทนี้') + `<div class="sgrid">${m.map(song).join('')}</div>` : ''}</div>`;
  },
  listen() {
    const l = lv(), C = { mixed: { go: 'fn:mixed', k: zk('z.mix'), pic: 'headphone', t: l === 1 ? 'ทวนทุกเสียง' : 'ทวนบทที่เรียนแล้ว', s: 'สุ่มจากที่เรียนแล้ว เน้นข้อที่ยังพลาด' }, paint: { go: 'fn:paint', k: 'z.paint', pic: 'artist-palette', t: 'ฟังแล้วระบายสี', s: 'Color the fish blue.' }, boss: { go: 'fn:boss', k: 'z.boss', pic: '_zoo', t: 'ฟังคำสั่ง', s: 'ใหญ่ เล็ก ข้างใน ข้างบน ข้างใต้' }, riddle: { go: 'fn:riddle', k: zk('z.riddle'), pic: 'thinking-face', t: 'ทายปริศนา', s: 'ฟังคำใบ้ภาษาอังกฤษ แล้วทาย' }, hear: { go: 'fn:hear', k: 'hear.' + (STORY.filter(s => s.lv === l).find(s => !st.stars['hear.' + s.id]) || {}).id, pic: 'open-book', t: 'ฟังนิทาน ตอบคำถาม', s: `ฟังแล้ว ${STORY.filter(s => s.lv === l && st.stars['hear.' + s.id]).length} จาก ${STORY.filter(s => s.lv === l).length} เรื่อง` }, opp: { go: 'fn:opp', k: zk('z.opp'), pic: 'up-arrow', t: 'คำตรงข้าม', s: 'hot กับ cold, big กับ small' } };
    return hero('listen', l === 1 ? 'ฟังเสียง ฟังคำ แล้วแตะตัวอักษรหรือภาพให้ถูก' : 'ฟังเสียง คำ และประโยค แล้วเลือกให้ถูก') + `<div class="wrap">${sec('เกมฟังเพิ่มเติม')}<div class="grid">${[['mixed', 'paint', 'boss'], ['mixed', 'riddle', 'hear', 'boss', 'paint'], ['mixed', 'riddle', 'hear', 'opp']][l - 1].map(k => card(C[k])).join('')}</div>${l > 1 ? sec('คำศัพท์ตามหมวด', 'แตะฟัง พูดตาม แล้วทาย') + `<div class="grid">${THEME.filter(t => t.lv === l).map(t => card({ go: 'theme:' + t.id, k: 'th.' + t.id, pic: W[t.w[t.id === 'num' ? 4 : 0]][0], t: t.en, s: `${t.th} ${t.w.length} คำ` })).join('')}</div>` : ''}</div>`; },
  speak() { return hero('speak', 'ฟังต้นแบบ อัดเสียงตัวเอง แล้วฟังเทียบกัน') + `<div class="wrap">${sec('คุยภาษาอังกฤษ', 'ฟังคำถาม แล้วตอบเป็นประโยค')}<div class="grid">${TALK.filter(t => t.lv === lv()).map(t => card({ go: 'talk:' + t.id, k: 'talk.' + t.id, pic: t.pic, t: t.en, s: `${t.th} ${t.q.length} ประโยค` })).join('')}</div></div>`; },
  read() {
    const l = lv(), B = sec('ประสมคำ') + `<div class="grid">${gs().map(([g, t]) => card({ go: 'blend:' + gid(g), k: 'blend.' + gid(g), big: g, c: 'var(--read)', t: l === 1 ? 'คำ' + t : t, s: lbs(grp(gid(g))) })).join('')}${card({ go: 'fn:tricky', k: zk('z.tricky'), big: fz(['', 'the', 'said', 'what'][l]), c: 'var(--song)', t: 'Tricky words', s: 'คำที่ต้องจำทั้งคำ เช่น ' + ['', 'I, she, was', 'you, said, here', 'what, because, many'][l] })}</div>`;
    return hero('read', l === 1 ? 'แตะทีละเสียง อ่านรวมเป็นคำ แล้วเลือกภาพ' : 'อ่านคำ แล้วอ่านเป็นประโยค เลือกภาพให้ตรง') + `<div class="wrap">${sec('นิทานอ่านเอง', 'แตะคำไหนก็ฟังได้ อ่านจบแล้วมีคำถาม')}<div class="grid">${STORY.filter(s => s.lv === l).map(s => card({ go: 'story:' + s.id, k: 'story.' + s.id, pic: s.p[0][1].find(x => x[0][0] !== '_')[0], t: s.t, s: `${s.th} (ถึงกลุ่ม ${s.g})` })).join('')}</div>${l > 1 ? sec('ประโยคและไวยากรณ์') + `<div class="grid">${card({ go: 'fn:fill', k: zk('z.fill'), pic: 'puzzle-piece', t: 'เติมคำในประโยค', s: l === 2 ? 'a an, he she it, in on under, am is are' : '-ing, เรื่องที่ผ่านมา, has have, คำถาม' })}${gs().map(([g, t]) => card({ go: 'sent:' + gid(g), k: 'sent.' + gid(g), big: g, c: 'var(--write)', t: 'อ่านประโยค', s: t })).join('')}</div>` : ''}${B}</div>`; },
  write() {
    const l = lv(), low = 'satipnckehrmdgoulfbjzwvyxq', L = c => `<button data-go="let:${c}" style="padding:12px 4px"><span class="abc">${c}</span>${stars(st.stars['let.' + c] || 0)}</button>`, KN = l === 1 ? 'name.k' : 'name.k' + l, letters = `${sec('ตัวพิมพ์เล็ก', l === 1 ? 'เรียงตามที่โรงเรียนสอน' : 'ทวนได้ตลอด')}<div class="snds">${[...low].map(L).join('')}</div>${sec('ตัวพิมพ์ใหญ่')}<div class="snds">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(L).join('')}</div>`, dict = sec('เขียนตามคำบอก') + `<div class="grid">${gs().map(([g, t]) => card({ go: 'dict:' + gid(g), k: 'dict.' + gid(g), big: g, c: 'var(--write)', t: l === 1 ? 'ฟังแล้วสะกด' + t : 'ฟังแล้วสะกด', s: l === 1 ? 'เรียงตัวอักษรให้เป็นคำ' : t })).join('')}</div>`;
    return hero('write', l === 1 ? 'ลากตามลำดับเส้น แล้วฟังเพื่อเรียงตัวอักษรเป็นคำ' : 'ลากเขียนทั้งคำ สะกดตามเสียง แล้วเรียงเป็นประโยค') + `<div class="wrap">${l > 1 ? sec('เรียงคำเป็นประโยค', 'ฟังประโยค แล้วแตะคำตามลำดับ') + `<div class="grid">${gs().map(([g, t]) => card({ go: 'ord:' + gid(g), k: 'ord.' + gid(g), big: g, c: 'var(--read)', t: 'เรียงประโยค', s: t })).join('')}</div>${dict}` : ''}${sec('เขียนชื่อ', 'ตัวแรกพิมพ์ใหญ่ ตัวต่อไปพิมพ์เล็ก แก้ชื่อได้ในหน้าผู้ปกครอง')}<div class="grid">${st.names.map((n, i) => card({ go: 'name:' + i, k: 'name.' + i, pic: ['lion', 'elephant', 'giraffe', 'panda'][i % 4], t: `<span class="abc" style="font-size:24px">${esc(n)}</span>`, s: 'ลากตามทีละตัว' })).join('')}${card({ go: 'name:k', k: KN, big: 'K' + l, c: 'var(--write)', t: 'ชั้นเรียน K' + l, s: 'เขียนชั้นของตัวเอง' })}${card({ go: 'fn:board', k: 'z.board', pic: 'paintbrush', t: 'กระดานฝึกเขียน', s: 'มีเส้นบรรทัด เขียนอะไรก็ได้' })}</div>${letters}${l === 1 ? dict : ''}</div>`;
  },
  songs() {
    const F = seen().filter(s => st.fav.includes(s.id)), N = SONGS.filter(s => s.s.includes(st.cur)), C = [...(N.length ? [{ id: 'now', th: (lv() === 1 ? 'เพลงของเสียงวันนี้ ' : 'เพลงของบทวันนี้ ') + nm(st.cur), why: '', L: N }] : []), ...(F.length ? [{ id: 'fav', th: 'เพลงโปรด', why: '', L: F }] : []), ...(st.mine.length ? [{ id: 'mine', th: 'เพลงที่เพิ่มเอง', why: '', L: seen('mine') }] : []), ...SONG_CAT.filter(c => songAll || c.lv.includes(lv())).sort((a, b) => songAll ? 0 : (a.lv[0] !== lv()) - (b.lv[0] !== lv())).map(c => ({ ...c, L: seen(c.id) }))]; if (cat && !C.some(c => c.id === cat)) cat = '';
    const now = SONGS.filter(s => C.some(c => c.id === s.c)).length; return `<div class="wrap">${sec(songAll ? 'เพลงทุกระดับชั้น' : 'เพลงของ' + LV[lv()].th, `${now} เพลงจาก YouTube ${WEB ? 'แตะแล้วเล่นในหน้านี้ได้เลย' : 'แตะแล้วจะเปิดใน YouTube'}`, `<button class="btn alt" data-songall>${songAll ? 'ดูเฉพาะ' + LV[lv()].th : `ดูทุกระดับ ${SONGS.length} เพลง`}</button>`)}<div class="chips" role="group" aria-label="เลือกแนวเพลง"><button data-cat="" aria-pressed="${!cat}">ทั้งหมด</button>${C.map(c => `<button data-cat="${c.id}" aria-pressed="${cat === c.id}">${c.th}</button>`).join('')}</div>${C.filter(c => !cat || c.id === cat).map(c => sec(c.th, c.why, c.L.length > 1 ? allBtn(c.L, c.id) : '') + `<div class="sgrid">${c.L.map(song).join('')}</div>`).join('')}</div>`;
  },
  parent() {
    if (!gate) { const a = 6 + (Math.random() * 4 | 0), b = 3 + (Math.random() * 6 | 0), r = a * b; return `<div class="wrap"><div class="panel gate"><h2>สำหรับผู้ปกครอง</h2><p>${a} × ${b} เท่ากับเท่าไร</p><div class="row">${shuf([r, r + a, r - b, r + 1]).map(n => `<button data-gate="${n === r}">${n}</button>`).join('')}</div></div></div>`; }
    const D = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, 'อา จ อ พ พฤ ศ ส'.split(' ')[d.getDay()]]; }), M = D.map(([k]) => Math.round(st.days[k]?.min || 0)), mx = Math.max(st.goal, ...M), wk = Object.entries(st.err).filter(e => e[1] >= 1 && SI[e[0]] !== undefined).sort((a, b) => b[1] - a[1]).slice(0, 8);
    return `<div class="wrap"><div class="duo"><div class="panel"><h3>เวลาฝึก 7 วันล่าสุด (นาที)</h3><div class="bars">${D.map(([k, t], i) => `<div class="${M[i] >= st.goal ? 'hit' : ''}">${M[i]}<i style="height:${M[i] / mx * 110}px"></i>${t}</div>`).join('')}</div><p>เป้าหมายวันละ ${st.goal} นาที แท่งสีเขียวคือวันที่ถึงเป้า</p></div>
     <div class="panel"><h3>ความก้าวหน้า${LV[lv()].th}</h3>${FOUR.map(k => { const A = U(), n = A.filter(s => st.stars[s.id + '.' + k]).length; return `<div class="skill" style="--c:${SK[k][1]}">${SK[k][0]}<i><b style="width:${n / A.length * 100}%"></b></i>${n}/${A.length}</div>`; }).join('')}<p>${[1, 2, 3].map(l => `${LV[l].th} เก็บสัตว์ได้ ${unitsOf(l).filter(s => full(s.id)).length}/${unitsOf(l).length}`).join('<br>')}</p>${Object.keys(st.tests).length ? `<h3>ผลแบบทดสอบล่าสุด</h3>${Object.entries(st.tests).map(([l, t]) => `<p><b>${LV[l].th}</b> ถูก ${t.n} จาก ${t.of} ข้อ (${t.d})<br>${Object.entries(t.by).map(([k, [a, z]]) => `${k} ${a}/${z}`).join(', ')}</p>`).join('')}` : ''}<h3>เรื่องที่ควรทวน</h3>${wk.length ? `<div class="weak">${wk.map(e => `<button data-go="listen:${e[0]}">${nm(e[0])}</button>`).join('')}</div>` : '<p>ยังไม่มีข้อที่พลาดบ่อย</p>'}</div>
     <div class="panel"><h3>ตั้งค่าการเรียน</h3><label>ระดับชั้น<select id="plv">${[1, 2, 3].map(l => `<option value="${l}" ${l === lv() ? 'selected' : ''}>${LV[l].th}: ${LV[l].what}</option>`).join('')}</select></label><label>${lv() === 1 ? 'ตอนนี้ที่โรงเรียนเรียนถึงเสียง' : 'บทที่กำลังเรียน'}<select id="pcur">${gs().map(([g, t]) => `<optgroup label="${t}">${grp(gid(g)).map(s => `<option value="${s.id}" ${s.id === st.cur ? 'selected' : ''}>${s.sp} (${s.ex[0]})</option>`).join('')}</optgroup>`).join('')}</select></label><label>เป้าหมายต่อวัน<select id="pgoal">${[10, 15, 20, 30].map(n => `<option ${n === st.goal ? 'selected' : ''} value="${n}">${n} นาที</option>`).join('')}</select></label>${[0, 1, 2].map(i => `<label>${['ชื่อเล่น', 'ชื่อจริง', 'นามสกุล'][i]}ภาษาอังกฤษ<input id="pn${i}" maxlength="24" autocomplete="off" value="${esc(st.names[i] || '')}" placeholder="${['Latte', 'เช่น Somchai', 'เช่น Jaidee'][i]}"></label>`).join('')}<p class="msg" id="pm1" role="status"></p></div>
     <div class="panel"><h3>เพิ่มเพลงจาก YouTube</h3><label>ลิงก์คลิป<input id="yurl" inputmode="url" autocomplete="off" placeholder="https://www.youtube.com/watch?v=..."></label><label>ชื่อเพลง<input id="yname" maxlength="60" autocomplete="off"></label><button class="btn" id="yadd" style="--c:var(--song)">เพิ่มเพลง</button><p class="msg" id="pm2" role="status"></p><p>${WEB ? 'เพลงเล่นในหน้านี้ พอจบแล้วจะหยุด ไม่เล่นคลิปอื่นต่อเอง' : 'เพลงเปิดใน YouTube จึงควรนั่งดูด้วยกัน และปิดปุ่มเล่นอัตโนมัติไว้'}</p></div>
     <div class="panel"><h3>เลื่อนชั้นเมื่อไรดี</h3><ul><li><b>ขึ้นอนุบาล 2</b> เมื่อรู้เสียงครบ 42 เสียง และอ่านคำสามเสียงอย่าง cat, ship ได้เองโดยไม่ต้องช่วย</li><li><b>ขึ้นอนุบาล 3</b> เมื่ออ่านคำควบอย่าง frog, stop และคำ magic e อย่าง cake ได้ และอ่านประโยคสั้นเข้าใจ</li><li>ความก้าวหน้าแต่ละชั้นแยกกัน สลับไปมาได้ ของเดิมไม่หาย</li><li>แบบทดสอบท้ายระดับทำขึ้นเพื่อดูจุดที่ควรทวน ไม่ใช่ข้อสอบของโรงเรียน</li></ul></div>
     <div class="panel"><h3>ฝึกให้ได้ผล</h3><ul><li>ออกเสียงพยัญชนะสั้นๆ ไม่ลากสระตาม เช่น t คือ “ท” เบาๆ ไม่ใช่ “เทอะ”</li><li>ฝึกวันละ 10–15 นาที เสียงละ 2–3 วัน ดีกว่าฝึกยาววันเดียว</li><li>ให้ลาเต้จับปากกาหรือใช้นิ้วลากเอง ไม่จับมือเขียน</li><li>พูดผิดไม่ต้องแก้ทันที ให้กดฟังต้นแบบอีกครั้งแล้วลองใหม่</li><li>เสียงในโปรแกรมสร้างจากคอมพิวเตอร์ สำเนียงอเมริกัน เทียบกับคลิป Letter Sounds ของ Jolly Learning ในหน้าเพลงได้</li></ul></div>
     <div class="panel"><h3>${WEB ? 'ย้ายความก้าวหน้าไปอีกเครื่อง' : 'แชร์และเริ่มใหม่'}</h3>${WEB ? `<p>ความก้าวหน้าเก็บไว้ในเครื่องนี้ ถ้าจะใช้อีกเครื่อง ให้คัดลอกรหัสไปวางในหน้าเดียวกันของเครื่องนั้น</p><button class="btn" id="bcp" style="--c:var(--read)">คัดลอกรหัส</button><label>วางรหัสจากอีกเครื่อง<input id="bin" autocomplete="off"></label><button class="btn alt" id="bgo">รวมความก้าวหน้า</button><p class="msg" id="pm4" role="status"></p><p>เสียงที่อัดไม่ถูกเก็บหรือส่งไปที่ไหน ปิดหน้าฝึกแล้วหายทันที</p>` : '<claude-share></claude-share><p>ความก้าวหน้าเก็บไว้ในบัญชีที่เปิดใช้ ถ้าใช้บัญชีเดียวกันจะเห็นตรงกันทุกเครื่อง</p>'}<div class="row" style="justify-content:start"><button class="btn alt" id="prs">ล้างความก้าวหน้า</button></div><p class="msg" id="pm3" role="status"></p><p style="font-size:13px">ภาพประกอบ Fluent Emoji โดย Microsoft (MIT) เพลงเป็นของเจ้าของช่อง YouTube แต่ละช่อง</p></div></div></div>`;
  }
};
const NAV = [['home', 'สวน', I.home, 'var(--jungle)'], ['sounds', 'เสียง', I.snd, 'var(--coral)'], ...FOUR.map(k => [k, SK[k][0], I[k], SK[k][1]]), ['songs', 'เพลง', I.song, SK.song[1]]];
$('#nav').innerHTML = NAV.map(n => `<button data-go="#${n[0]}" id="n-${n[0]}" style="--c:${n[3]}">${n[2]}${n[1]}</button>`).join('');
$('#trees').innerHTML = [[60, 300, 170], [180, 262, 130], [1000, 262, 150], [1090, 296, 170], [300, 268, 96], [846, 262, 84], [-110, 280, 150], [-300, 250, 190], [1290, 270, 130], [1440, 250, 180]].map(([x, y, w]) => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 32 32">${PIC[x % 200 === 0 || x === 180 ? 'evergreen-tree' : 'deciduous-tree']}</svg>`).join('');
// ปรับกรอบภาพสวนให้พอดีจอทุกสัดส่วน โดยไม่ตัดช้างหรือป้าย
const TREES = $('#trees').innerHTML, deco = { 1: '', 2: `<path d="M-500 352C-300 330-100 372 60 356M-500 336C-300 312-100 350 60 336M860 330C1000 300 1300 330 1700 306M880 346C1000 318 1300 348 1700 326" stroke="#E9C24F" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="3 13"/><g transform="translate(196 176)"><path d="M0 64L22 18 70 0l48 18 22 46v92H0z" fill="#D8432F"/><path d="M-8 70L16 14 70-7l54 21 24 56-10 4-22-52-46-17-46 17L2 74z" fill="#fff"/><path d="M42 156V92h56v64z" fill="#A92F20" stroke="#fff" stroke-width="5"/><path d="M42 92l56 64M98 92l-56 64" stroke="#fff" stroke-width="5"/><path d="M56 34h28v26H56z" fill="#7A2015" stroke="#fff" stroke-width="5"/></g><svg x="1000" y="236" width="150" height="150" viewBox="0 0 32 32">${PIC.tractor}</svg>`, 3: `<path d="M-500 286H1700V420H-500z" fill="#2F9FD8"/><path d="M-500 286H1700V312H-500z" fill="#5CBBE8"/><path d="M-470 332h60M-300 350h80M-120 330h70M60 344h90M210 326h60M880 340h80M1040 326h70M1200 346h90M1400 330h70M1560 348h60" stroke="#BFE6F7" stroke-width="7" stroke-linecap="round"/><svg x="556" y="262" width="90" height="90" viewBox="0 0 32 32">${PIC.sailboat}</svg><svg x="960" y="262" width="84" height="84" viewBox="0 0 32 32">${PIC['spouting-whale']}</svg>` };
const PALM = [[40, 246, 170], [-130, 262, 150], [-320, 250, 180], [1062, 246, 180], [1240, 262, 150], [1420, 250, 180]].map(([x, y, w]) => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 32 32">${PIC['palm-tree']}</svg>`).join('');
let scn = 0; const scene = l => { if (scn === l) return; scn = l; $('#zoo').setAttribute('class', 'lv' + l); $('#zoo').setAttribute('aria-label', ['', 'สวนสัตว์', 'ฟาร์ม', 'เกาะ'][l] + 'ของลาเต้'); $('#deco').innerHTML = deco[l]; $('#trees').innerHTML = l === 3 ? PALM : l === 2 ? TREES.replace(/<svg x="180"[\s\S]*?<\/svg>(?=<svg|$)/, '').replace(/<svg x="(1000|1090|300)"[\s\S]*?<\/svg>(?=<svg|$)/g, '') : TREES; $('#sign').textContent = LV[l].en; };
const fit = () => { const b = $('#scene'), w = b.clientWidth, h = b.clientHeight; if (!w || !h) return; const W = Math.min(2000, Math.max(850, 640 * w / h > 1200 ? Math.max(1200, 548 * w / h) : 640 * w / h)), T = W * h / w; $('#zoo').setAttribute('viewBox', `${W > 1200 ? 600 - W / 2 : 160 * (1200 - W) / 370} ${640 - T} ${W} ${T}`); };
const sceneRO = new ResizeObserver(fit); sceneRO.observe($('#scene'));
let last = '';
const route = () => {
  const h = location.hash.slice(1) || 'home', [p, a] = h.split('-'), isS = p === 'snd' && SI[a] !== undefined, n = isS ? 'snd' : PG[p] && p !== 'snd' ? p : 'home', top = last !== h; last = h; if (n !== 'parent') gate = false;
  H.hidden = n !== 'home'; H.style.display = n === 'home' ? '' : 'none'; V.hidden = n === 'home'; if (n === 'home') PG.home(); else V.innerHTML = PG[n](a);
  const cur = n === 'snd' ? 'sounds' : n; $('#n-sounds').lastChild.textContent = lv() === 1 ? 'เสียง' : 'บทเรียน'; $('#n-home').lastChild.textContent = ['', 'สวน', 'ฟาร์ม', 'เกาะ'][lv()]; $$('#nav button').forEach(b => b.id === 'n-' + cur ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); if (top) $('#main').scrollTop = 0; if (n === 'parent' && gate) wireParent(); BG.sync();
};
const nav = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
addEventListener('hashchange', route);
const FN = { mixed, paint, boss, tricky, board, riddle, fill, opp, hear, test };
const readPool = a => shuf([...new Set(grp(a).flatMap(s => s.read))].filter(r => seg2(r).parts.length > 1));
const go = v => {
  if (v[0] === '#') return nav(v.slice(1)); const [k, a] = v.split(':'); actx();
  if (k === 'snd') { nav('snd-' + a); play(...phs(a), 300, ...phs(a)); } else if (k === 'cur') { if (lvOf(a) !== lv()) st.curs = { ...st.curs, [lv()]: st.cur }; st.cur = a; save(); nav('home'); } else if (k === 'theme') theme(a); else if (k === 'sent') sents(a); else if (k === 'ord') orders(a); else if (GO[k]) GO[k](a); else if (k === 'fn') FN[a](); else if (k === 'talk') talk(a); else if (k === 'story') story(a);
  else if (k === 'blend') blend('blend.' + a, readPool(a).slice(0, 6)); else if (k === 'dict') { const L = readPool(a).slice(0, 6); stage({ skill: 'write', key: 'dict.' + a, n: L.length, step: (i, b, api) => build(L[i], b, api) }); }
  else if (k === 'let') stage({ skill: 'write', key: 'let.' + a, n: 3, step: (i, b, api) => trace(a, i < 2 ? 1 : 0, b, api, [ph(letterSound(a))]) }); else if (k === 'name') writeWord(a === 'k' ? 'K' + lv() : st.names[a], 'name.' + (a === 'k' && lv() > 1 ? 'k' + lv() : a));
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-play],[data-song],[data-yt],[data-ytall],[data-fav],[data-del],[data-cat],[data-gate],[data-lv],[data-songall],#gear,#count,#keeper,#bgm'); if (!t || SG.contains(t)) return; const d = t.dataset;
  if (d.go) go(d.go); else if (d.play) { const [a, b] = d.play.split(':'); play(...(a === 'ph' ? [...phs(b), 350, ...phs(b)] : a === 'say' ? [sy(b)] : [wd(b)])); }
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
  const ok = (id, t) => { const m = $(id); m.textContent = t; setTimeout(() => { if (m.isConnected) m.textContent = ''; }, 3500); };
  $('#pcur').onchange = e => { st.cur = e.target.value; save(); ok('#pm1', 'บันทึกแล้ว วันนี้ฝึก ' + nm(st.cur)); }; $('#plv').onchange = e => { setLv(+e.target.value); route(); ok('#pm1', 'เปลี่ยนเป็น' + LV[lv()].th + 'แล้ว'); }; $('#pgoal').onchange = e => { st.goal = +e.target.value; save(); ok('#pm1', 'บันทึกเป้าหมายแล้ว'); };
  [0, 1, 2].forEach(i => $('#pn' + i).onchange = () => { st.names = [0, 1, 2].map(j => $('#pn' + j).value.replace(/[^A-Za-z -]/g, '').trim()).filter(Boolean); if (!st.names.length) st.names = ['Latte']; save(); ok('#pm1', 'บันทึกชื่อแล้ว ไปฝึกได้ในหน้าเขียน'); });
  $('#yadd').onclick = () => { const id = ytId($('#yurl').value), t = $('#yname').value.trim(); if (!id) return ok('#pm2', 'ลิงก์นี้ไม่ใช่คลิป YouTube ลองคัดลอกจากปุ่มแชร์อีกครั้ง'); if (st.mine.some(m => m.id === id) || SONGS.some(s => s.id === id)) return ok('#pm2', 'มีเพลงนี้อยู่แล้ว'); st.mine.push({ id, t: t || 'เพลงที่เพิ่มเอง' }); save(); $('#yurl').value = $('#yname').value = ''; ok('#pm2', 'เพิ่มแล้ว อยู่ในหน้าเพลง'); };
  if (WEB) {
    $('#bcp').onclick = async () => { const c = btoa(unescape(encodeURIComponent(JSON.stringify(st)))); try { await navigator.clipboard.writeText(c); ok('#pm4', 'คัดลอกแล้ว ส่งให้ตัวเองทาง LINE แล้วไปวางที่อีกเครื่องได้'); } catch (e) { $('#bin').value = c; $('#bin').select(); ok('#pm4', 'คัดลอกจากช่องด้านล่างได้เลย'); } };
    $('#bgo').onclick = () => { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#bin').value.trim())))); if (!o || typeof o.stars !== 'object' || SI[o.cur] === undefined) throw 0; st = merge(st, { ...blank(), ...o }); save(); route(); ok('#pm4', 'รวมความก้าวหน้าแล้ว'); } catch (e) { ok('#pm4', 'รหัสไม่ครบ ลองคัดลอกใหม่อีกครั้ง'); } };
  }
  let arm = false; $('#prs').onclick = e => { if (!arm) { arm = true; e.target.textContent = 'แตะอีกครั้งเพื่อยืนยัน'; setTimeout(() => { arm = false; if (e.target.isConnected) e.target.textContent = 'ล้างความก้าวหน้า'; }, 4000); return; } const k = st; st = { ...blank(), cur: LV[lv()].first, names: k.names, goal: k.goal, fav: k.fav, mine: k.mine, reset: Date.now() }; save(); route(); };
};
const hotS = window.claude?.hot, boot = d => { route(); if (d?.p) { gate = true; route(); if (d.u) $('#yurl').value = d.u; if (d.y) $('#yname').value = d.y; } };
hotS?.snapshot?.(() => ({ p: gate && !!$('#yurl'), u: $('#yurl')?.value, y: $('#yname')?.value })); if (hotS?.ready) hotS.ready(boot); else boot(hotS?.data);
for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => { BG.was = !!BG.src; }, true);
for (const ev of ['pointerup', 'click', 'keyup']) addEventListener(ev, () => { if (BG.seen && AU.ctx?.state === 'running') return; BG.seen = true; actx(); setTimeout(BG.sync, 60); }, true);
document.addEventListener('visibilitychange', () => BG.sync()); addEventListener('pagehide', () => BG.stop()); BG.icon();
addEventListener('pointerdown', () => { actx(); ['ph', 'ui', 'words', ...(lv() > 1 ? ['w' + lv()] : [])].forEach(s => buf(s).catch(() => { })); }, { once: true });
}
