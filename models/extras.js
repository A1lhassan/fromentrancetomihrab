/* Guided tour, my photograph here, measure. One file for all six model pages.
   Uses only window.MODEL (see crew/model_api.md). Everything starts switched off. */
(() => {
'use strict';
const M = window.MODEL; if (!M || !window.THREE || window.EXTRAS) return;
const TH = window.THREE, key = M.key, cv = M.R.domElement, base = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');

/* Lines: the exact words of the booklet, with the page. Order: isometric, section, plan, entrance, main ceiling. up = [metres from the entrance, how far to look up] */
const TOUR = {
  hessa: {"lines":[["I would love to see the form of the mosque.",20],["If height alone does not do it, what else does a mosque need?",20],["Even so, this edge is where I am most comfortable in the mosque.",19],["The first room is where the shoes stay, and it feels tight around me.",17],["The dome is the highest part of the building, but it does not feel like much.",20]],"in":[0.6,0.05],"up":[20.2,1.05],"top":"Dome"},
  rashid: {"lines":[["I start to think it comes from proportion more than from height.",37],["Near the end of the front hall the ceiling drops to 3.6 metres, the lowest point of the whole walk.",34],["The layout is not symmetrical, so there is no clear axis, and that takes my focus away.",33],["It is just a few steps long, but its walls go up 9.7 metres, which is very weird for a room this small.",30],["I feel this step clearly, as relief and as monumentality.",34]],"in":[0.6,0.35],"up":[25.5,0.85],"top":"Dome"},
  saddah: {"lines":[["Before I even go in, I think mosques in residential areas could be like this in the future.",46],["Big round chandeliers hang between me and the ceiling, so the ceiling feels lower than it is.",48],["I would not call it monumental, because what I notice is the width.",51],["This one is 5.7 metres, a rational height that I can accept.",48],["Everything is in rhythm.",51]],"in":[0.6,0.2],"up":[28,1],"top":"Dome"},
  waqayan: {"lines":[["Its shape is modern and weird, and even the dome is a square.",62],["No lower room came before it, so nothing has prepared me for this height.",65],["Only a square ring hangs there, almost like a fake dome.",66],["The shoe place is outside, so there is no vestibule, and one door takes me directly into the front prayer hall.",62],["The hall is high and kind of big, but where I expect a dome the ceiling is flat.",66]],"in":[0.8,0.25],"up":[16,0.6],"top":"Dome"},
  manaei: {"lines":[["It is an artifact of the past to me, and it takes me back to my roots.",84],["I go through one of the doors and the ceiling is still at 5 metres, so nothing goes up.",83],["Under it the outside is muffled a little, but I would not call that compression.",81],["Once I am between the walls the cars are out of sight.",78],["When I look up I see just the sky, which I think no other mosque could give me.",80]],"in":[0.6,0.05],"up":[5,0.6],"top":"Dome"},
  fatima: {"lines":[["Here one dome expanded until it became the whole mosque.",101],["The ceiling is low at the edge where I enter, and it rises in rings while I walk in.",101],["The size is one reason, but the bigger reason is the path.",102],["Because the ceiling is so close I feel compressed, and the long carpet guides me forward.",95],["Looking up feels like a sky of ornamentation.",101]],"in":[-0.9,0.05],"up":[24,0.85],"top":"Dome"}
};
/* Stops of "The walk at a glance". n = picture number. c = the camera of the photograph in the model:
   [metres from the entrance, x, eye height, yaw, pitch, field of view]. side = shown next to each other, because the two views do not fit on each other */
const STOPS = {
  hessa: [{"n":1,"d":-7.6,"name":"Outside","c":[-14.64,-0.32,1.45,0.013,0.256,74.5]},{"n":2,"d":1.2,"name":"Vestibule","c":[0.78,1.0,1.48,-0.42,-0.03,103.2],"side":1},{"n":3,"d":7,"name":"Front prayer hall","c":[8.06,-0.15,1.44,-0.004,-0.07,105.6]},{"n":4,"d":17,"name":"Main prayer hall","c":[21.03,-0.01,1.51,-0.021,0.204,101.1]},{"n":5,"d":29,"name":"Mihrab","c":[24,0,1.5,0,0.13,80]}],
  rashid: [{"n":1,"d":-4.9,"name":"Outside","c":[-19,8,1.5,-0.35,0.45,100]},{"n":2,"d":1.3,"name":"Vestibule","c":[1.2,1.3,1.5,1.57,0.42,106],"side":1},{"n":3,"d":9,"name":"Front prayer hall","c":[4.2,-0.3,1.42,0,0.113,106]},{"n":4,"d":22,"name":"Main prayer hall","c":[21,0.01,1.44,0.001,0.36,98]},{"n":5,"d":39.8,"name":"Mihrab","c":[29.97,0.01,1.47,0.013,0.257,100.0]}],
  saddah: [{"n":1,"d":-3.6,"name":"Outside","c":[-15.16,0.64,1.45,-0.02,0.124,90.4]},{"n":2,"d":1.9,"name":"Vestibule","c":[1.2,2.1,1.5,-1.57,0.35,106],"side":1},{"n":3,"d":9.3,"name":"Front prayer hall","c":[11.4,0,1.5,0,0.24,106]},{"n":4,"d":25,"name":"Main prayer hall","c":[21.71,0.12,1.34,-0.008,0.277,102.5]},{"n":5,"d":40.8,"name":"Mihrab","c":[32.81,1.77,1.43,-0.044,0.308,74.4]}],
  waqayan: [{"n":1,"d":-8,"name":"Outside","c":[-12.42,0.13,1.41,-0.046,0.3,76.7]},{"n":2,"d":3.6,"name":"Front prayer hall","c":[1.6,0,1.44,-0.006,0.72,106]},{"n":3,"d":9,"name":"Low part","c":[0.3,0.08,1.41,0.005,0.012,70]},{"n":4,"d":19,"name":"Main prayer hall","c":[14.14,0.09,1.5,0.002,0.344,104.7]},{"n":5,"d":31.4,"name":"Mihrab","c":[24.81,-0.05,1.44,-0.003,0.016,69.8]}],
  manaei: [{"n":1,"d":-0.9,"name":"Entrance","c":[-3,-2.5,1.5,1.3,0.15,106],"side":1},{"n":2,"d":5,"name":"Courtyard","c":[6,4,1.5,-1.5,0,100],"side":1},{"n":3,"d":15,"name":"Liwan","c":[5.49,0.1,1.46,-0.021,-0.046,70.4]},{"n":4,"d":19.2,"name":"Prayer hall","c":[17.2,3.5,1.5,-0.47,0.15,106],"side":1},{"n":5,"d":23.4,"name":"Mihrab","c":[17.2,3.5,1.5,-0.3,0.15,50],"side":1}],
  fatima: [{"n":1,"d":-6.2,"name":"Outside","c":[6,22,1.5,-0.7,0.25,96],"side":1},{"n":2,"d":1.9,"name":"Vestibule","c":[-0.97,0.05,1.45,0.023,-0.086,106.0]},{"n":3,"d":8.6,"name":"Blue dome","c":[5.17,0.79,1.43,-0.091,0.025,105.6]},{"n":4,"d":15.4,"name":"Book corridor","c":[11.5,0,1.5,0,0.03,100]},{"n":5,"d":23,"name":"Main prayer hall","c":[14.5,0,1.5,0,0.12,106],"side":1},{"n":6,"d":41.6,"name":"Mihrab","c":[36.3,-0.03,1.47,0,-0.1,72.8],"side":1}]
};
const tour = TOUR[key], stops = STOPS[key]; if (!tour || !stops) return;

const mk = (tag, at, ...kids) => { const e = document.createElement(tag); for (const k in at || {}) { if (k === 'on') for (const q in at.on) e.addEventListener(q, at.on[q]); else if (k === 'text') e.textContent = at[k]; else e.setAttribute(k, at[k]) } e.append(...kids); return e };
const btn = (text, fn, at) => mk('button', Object.assign({ type: 'button', text, on: { click: fn } }, at));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const listen = (e, f) => { try { M.on(e, f) } catch (q) { console.warn('extras', q) } };

/* the menu group */
const bT = btn('Tour', () => tourAt >= 0 ? tourEnd() : tourGo(0), { 'aria-pressed': 'false' });
const bM = btn('Measure', () => meas ? measEnd() : measStart(), { 'aria-pressed': 'false' });
M.slot.append(mk('div', {}, mk('h2', { text: 'Look closer' }), mk('div', { class: 'r' }, bT, bM)));

/* panels stand above whatever is at the bottom: the walk bar, or the closed menu row on a phone */
const panels = [];
let was = '';
function place() {
  if (!panels.some(p => !p.hidden)) return;
  const m = document.getElementById('m'), r = m && m.getBoundingClientRect(), W = innerWidth, H = innerHeight;
  const hud = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hud')) || 0;
  let b = hud, right = 0;
  if (r && r.width) { if (r.width > W * .7) b = Math.max(b, H - r.top); else if (H <= 500 || r.bottom > H * .5) right = W - r.left }
  const mp_ = document.getElementById('map'), q = mp_ && !mp_.hidden && mp_.getBoundingClientRect(); /* the small plan stands at the left on a large screen: the tour goes beside it */
  const lf = q && q.width && q.left < 60 && q.right < W * .3 ? Math.round(q.right) - 6 : 0;
  if (q && q.width && H <= 500) b = Math.max(b, H - q.top);
  const hd = document.getElementById('hud'), hr = hd && !hd.hidden ? Math.round(hd.getBoundingClientRect().right) : 0;
  const s = hr + '|' + lf + '|' + Math.round(b) + 'px|' + Math.round(right) + 'px'; if (s === was) return; was = s;
  for (const p of panels) { p.style.setProperty('--b', Math.round(b) + 'px'); p.style.setProperty('--rt', Math.round(right) + 'px'); p.style.setProperty('--lf', lf + 'px'); p.style.setProperty('--hr', hr + 'px') }
}
const panel = (cls, label) => { const p = mk('div', { class: 'xp ' + cls, role: 'region', 'aria-label': label, hidden: '' }); panels.push(p); document.body.append(p); return p };
const show = p => { p.hidden = false; was = ''; place() };
/* on a small screen the menu covers the model: close it when a tool starts */
const shutMenu = () => { const m = document.getElementById('m'), s = document.getElementById('shut'); if (M.small() && m && s && !m.hasAttribute('data-shut')) s.click() };

/* ---------- 1 the tour ---------- */
const tp = panel('xtour', 'Tour'), tHead = mk('h2'), tName = mk('p', { class: 'xn' }), tLine = mk('p', { class: 'xl' });
const tBack = btn('Back', () => tourGo(tourAt - 1)), tNext = btn('Next', () => tourAt === 4 ? tourEnd() : tourGo(tourAt + 1));
tp.append(mk('div', { 'aria-live': 'polite' }, tHead, tName, tLine), mk('div', { class: 'r' }, tBack, tNext, btn('Close', () => tourEnd())));
let tourAt = -1, busy = false;
const VIEWS = [['iso', 'Isometric'], ['section', 'Section'], ['plan', 'Plan']];
const roomAt = d => { let s = null; for (const q of M.spaces) if (d >= q.d0 && d < q.d1) s = q; return s };
function tourGo(i) {
  photoEnd(); measEnd(); shutMenu(); tourAt = i = clamp(i, 0, 4); busy = true;
  let name;
  if (i < 3) { M.view(VIEWS[i][0]); name = VIEWS[i][1] }
  else {
    const [d, up] = i === 3 ? tour.in : tour.up, s = roomAt(Math.max(0, d)); M.at(d); M.look(0, up);
    let who = s ? s.name : '', h = s ? s.text : '';
    const w = M.where(); if (w && s && w.name === s.name && w.text) h = w.text; /* the same height as the bar below */
    if (i === 4) for (const q of s && s.inner || []) if (q.name === tour.top) { who = q.name; h = q.text }
    name = [who, h].filter(Boolean).join(', ');
  }
  busy = false;
  tHead.textContent = 'Tour, ' + (i + 1) + ' of 5'; tName.textContent = name; tLine.replaceChildren();
  const w = tour.lines[i]; if (w) tLine.append('“' + w[0] + '” ', mk('a', { href: base.replace(/models\/$/, '') + 'index.html#booklet-' + w[1], target: '_top', text: 'page ' + w[1] }));
  tBack.disabled = i === 0; tNext.textContent = i === 4 ? 'Finish' : 'Next'; bT.setAttribute('aria-pressed', 'true');
  const first = tp.hidden; show(tp); if (first) tNext.focus({ preventScroll: true });
}
function tourEnd() { if (tourAt < 0) return; const f = tp.contains(document.activeElement); tourAt = -1; tp.hidden = true; bT.setAttribute('aria-pressed', 'false'); if (f) cv.focus({ preventScroll: true }) }

/* ---------- 2 my photograph here ---------- */
const bP = btn('My photograph here', () => photoGo(near), { hidden: '' }); M.bar.append(bP);
let near = null, open = null;
const ends = M.K.y[1], far = d => clamp(d, ends[0] - M.y0, ends[ends.length - 1] - M.y0); /* a stop past the end of the walk opens at the end */
function look() {
  let n = null;
  if (M.mode() === 'walk') { const d = M.here(); let b = 1.5; for (const s of stops) { const q = Math.abs(d - far(s.d)); if (q <= b) { b = q; n = s } } }
  if (n !== near) { near = n; bP.hidden = !n }
}
/* one still of the model from the place of the photograph. The page keeps its own camera and its own picture */
function still(c, w, h) {
  const [d, x, eye, yaw, pitch, fov] = c, y = M.y0 + d, z = c[6] !== undefined ? c[6] : M.floor(x, y) + eye, cam = new TH.PerspectiveCamera(fov, w / h, .05, 400), R = M.R;
  cam.up.set(0, 0, 1); cam.position.set(x, y, z); cam.lookAt(x + Math.sin(yaw) * Math.cos(pitch), y + Math.cos(yaw) * Math.cos(pitch), z + Math.sin(pitch)); cam.updateMatrixWorld();
  const hide = []; try { hide.push(ppl) } catch (e) { } try { hide.push(pa) } catch (e) { } /* the walkers and the walk line of the page, if they are there */
  const vis = hide.map(o => o.visible), W = w * 2, H = h * 2, rt = new TH.WebGLRenderTarget(W, H), px = new Uint8Array(W * H * 4), old = R.getRenderTarget();
  try { hide.forEach(o => o.visible = false); R.setRenderTarget(rt); R.clear(); R.render(M.S, cam); R.readRenderTargetPixels(rt, 0, 0, W, H, px) }
  finally { R.setRenderTarget(old); hide.forEach((o, i) => o.visible = vis[i]); rt.dispose() }
  const out = mk('canvas', { width: w, height: h, role: 'img', 'aria-label': 'The model from the same place' }), g = out.getContext('2d'), im = g.createImageData(w, h), a = im.data, W4 = W * 4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = (H - 1 - 2 * j) * W4 + i * 8, q = p - W4, o = (j * w + i) * 4; for (let k = 0; k < 3; k++)a[o + k] = (px[p + k] + px[p + 4 + k] + px[q + k] + px[q + 4 + k]) >> 2; a[o + 3] = 255 }
  g.putImageData(im, 0, 0); return out;
}
const pp = panel('xphoto', 'My photograph'), pTitle = mk('h2'), box = mk('div', { class: 'xbox' });
const rg = mk('input', { type: 'range', min: '0', max: '100', value: '50', 'aria-label': 'How much of the photograph is shown', on: { input: () => split(+rg.value) } });
const row = mk('div', { class: 'xrow' }, mk('span', { text: 'Photograph' }), rg, mk('span', { text: 'Model' }));
const pClose = btn('Close', () => photoEnd()); pp.append(mk('div', { class: 'xtop' }, pTitle, pClose), box, row);
/* photograph on the left of the line, model on the right */
const split = v => { v = clamp(v, 0, 100); rg.value = v; box.style.setProperty('--x', v + '%') };
function fit() {
  if (!open) return; const n = open.side ? 2 : 1, cs = getComputedStyle(pp), pad = 2 * parseFloat(cs.paddingLeft) + 2, W = innerWidth - parseFloat(cs.right) - (innerHeight <= 500 ? parseFloat(cs.left) : 16) - pad;
  const H = innerHeight - parseFloat(cs.top) - parseFloat(cs.bottom) - pad - pp.firstChild.offsetHeight - (open.side ? 26 : row.offsetHeight) - 8, one = (w, h) => Math.min(w, h * .75);
  let w = one((W - 8 * (n - 1)) / n, H), stack = false; if (n === 2) { const v = one(W, (H - 34) / 2); if (v > w * 1.05) { w = v; stack = true } }
  w = Math.max(60, Math.min(w, 675)); box.style.setProperty('--w', Math.floor(w) + 'px'); box.toggleAttribute('data-stack', stack);
}
function photoGo(s) {
  if (!s) return; tourEnd(); M.pause(); shutMenu(); open = s; pTitle.textContent = s.name;
  const im = mk('img', { src: base + 'stops/' + key + '_' + s.n + '.webp', alt: 'My photograph: ' + s.name, draggable: 'false', width: 675, height: 900 }); let mo = null;
  try { mo = still(s.c, 675, 900) } catch (e) { console.warn('extras', e) }
  box.replaceChildren(); box.toggleAttribute('data-side', !!s.side || !mo); row.hidden = !!s.side || !mo;
  if (s.side && mo) box.append(mk('figure', {}, im, mk('figcaption', { text: 'Photograph' })), mk('figure', {}, mo, mk('figcaption', { text: 'Model' })));
  else { box.append(im); if (mo) box.append(mo, mk('i')) }
  split(50); show(pp); fit(); bP.setAttribute('aria-expanded', 'true'); (row.hidden ? pClose : rg).focus({ preventScroll: true }); M.requestDraw();
}
function photoEnd() { if (!open) return; const f = pp.contains(document.activeElement); open = null; pp.hidden = true; box.replaceChildren(); bP.setAttribute('aria-expanded', 'false'); if (f) (bP.hidden ? cv : bP).focus({ preventScroll: true }); M.requestDraw() }
{
  let hold = false; const mv = e => { const r = box.getBoundingClientRect(); split((e.clientX - r.left) / r.width * 100) };
  box.addEventListener('pointerdown', e => { if (!open || open.side) return; hold = true; box.setPointerCapture(e.pointerId); mv(e); e.preventDefault(); rg.focus({ preventScroll: true }) });
  box.addEventListener('pointermove', e => hold && mv(e)); for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, () => hold = false);
}

/* ---------- 3 measure ---------- */
const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), ln = c => { const l = document.createElementNS(NS, c === 'dot' ? 'circle' : 'line'); l.setAttribute('class', c); svg.append(l); return l };
svg.setAttribute('class', 'xm'); svg.setAttribute('aria-hidden', 'true'); svg.toggleAttribute('hidden', true);
const l0 = ln('halo'), l1 = ln('ink'), dots = [ln('dot'), ln('dot')], cr = [ln('cross'), ln('cross')]; dots.forEach(d => d.setAttribute('r', 5));
const lab = mk('div', { class: 'xlab', hidden: '' }); document.body.append(svg, lab);
const mp = panel('xmeas', 'Measure'), mText = mk('p', { 'aria-live': 'polite' }); mp.append(mText, btn('Close', () => measEnd()));
let meas = false, pts = [], job = 0, cur = null;
const say = t => { mText.textContent = t };
const ASK = ['Tap two points on the model.', 'Now tap the second point.'];
function measStart() { tourEnd(); if (M.mode() !== 'model') { busy = true; M.setMode('model'); busy = false } photoEnd(); shutMenu(); meas = true; job++; pts = []; cur = null; bM.setAttribute('aria-pressed', 'true'); say(ASK[0]); svg.toggleAttribute('hidden', false); document.body.setAttribute('data-meas', ''); show(mp); cv.focus({ preventScroll: true }); lines() }
function measEnd() { if (!meas) return; meas = false; job++; pts = []; mp.hidden = true; lab.hidden = true; svg.toggleAttribute('hidden', true); document.body.removeAttribute('data-meas'); bM.setAttribute('aria-pressed', 'false') }

/* every surface that is drawn: 16 bit positions, three corners for a triangle, only the part each mesh draws */
function surfaces() {
  const out = [], seen = new Set();
  for (const m of M.S.children) {
    const g = m.isMesh && m.visible && m.geometry, a = g && g.attributes.position; if (!a || g.index || !(a.array instanceof Uint16Array)) continue;
    const r = g.drawRange, s = r.start || 0, n = Math.min(a.count - s, r.count), id = a.uuid || (a.uuid = 'x' + Math.random()); if (n < 3 || seen.has(id + s)) continue; seen.add(id + s); out.push([a.array, s * 3, n * 3]);
  }
  return out;
}
const tick = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r() }; c.port2.postMessage(0) });
/* first point the eye sees along a ray, with the parts taken away by the cut left out. Works in pieces of about 12 ms, so the page never stops */
async function shoot(nx, ny, id) {
  const cam = M.C, o = new TH.Vector3().setFromMatrixPosition(cam.matrixWorld), d = new TH.Vector3(nx, ny, .5).unproject(cam).sub(o).normalize(), c = M.U.c.value.clone(), sd = M.U.s.value;
  const cutX = c.x > -900, cutY = c.y > -900, cutZ = c.z < 900, gone = (x, y, z) => (cutX && (x - c.x) * sd < 0) || (cutY && y < c.y) || (cutZ && z > c.z);
  const q = 65535 / M.K.sc, lo = M.K.lo, ox = (o.x - lo[0]) * q, oy = (o.y - lo[1]) * q, oz = (o.z - lo[2]) * q, dx = d.x * q, dy = d.y * q, dz = d.z * q;
  let best = Infinity, t0 = performance.now(), deep = 0;
  /* where the eye passes the cut. From there on count the walls of the solid body: more ways out than in means the cut face there is black */
  let tp = 0; if (cutX && (o.x - c.x) * sd < 0) tp = Math.max(tp, (c.x - o.x) / d.x); if (cutY && o.y < c.y) tp = Math.max(tp, (c.y - o.y) / d.y); if (cutZ && o.z > c.z) tp = Math.max(tp, (c.z - o.z) / d.z);
  const all = surfaces(), bodyN = all.length ? all[0][2] : 0;
  for (const [A, s, n] of all) for (let i = s, e = s + n; i < e; i += 9) {
    if (!((i - s) % 36864) && performance.now() - t0 > 12) { await tick(); if (id !== job) return null; t0 = performance.now() }
    const ax = A[i], ay = A[i + 1], az = A[i + 2], ux = A[i + 3] - ax, uy = A[i + 4] - ay, uz = A[i + 5] - az, vx = A[i + 6] - ax, vy = A[i + 7] - ay, vz = A[i + 8] - az;
    const hx = dy * vz - dz * vy, hy = dz * vx - dx * vz, hz = dx * vy - dy * vx, det = ux * hx + uy * hy + uz * hz; if (det === 0) continue;
    const f = 1 / det, sx = ox - ax, sy = oy - ay, sz = oz - az, u = f * (sx * hx + sy * hy + sz * hz); if (u < 0 || u > 1) continue;
    const kx = sy * uz - sz * uy, ky = sz * ux - sx * uz, kz = sx * uy - sy * ux, v = f * (dx * kx + dy * ky + dz * kz); if (v < 0 || u + v > 1) continue;
    const t = f * (vx * kx + vy * ky + vz * kz); if (t < cam.near) continue; if (tp > 0 && s === 0 && n === bodyN && t > tp) deep += det < 0 ? 1 : -1; if (t >= best || gone(o.x + d.x * t, o.y + d.y * t, o.z + d.z * t)) continue;
    best = t;
  }
  if (deep > 0 && tp < best) best = tp;
  if (best === Infinity) return null;
  return o.addScaledVector(d, best);
}
let line = Promise.resolve(); /* two quick taps are answered one after the other */
function pick(x, y) {
  const id = job, hit = shoot(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, id);
  line = line.then(() => hit).then(p => {
    if (id !== job || !meas) return; if (pts.length > 1) { pts = []; say(ASK[0]) }
    if (!p) say('No model there. Tap on a wall, a floor or a ceiling.');
    else { pts.push(p); if (pts.length === 1) say(ASK[1]); else { const t = 'about ' + pts[0].distanceTo(pts[1]).toFixed(1) + ' m, in the model'; lab.textContent = t; say(t + '. Tap again to start a new one.') } }
    lines();
  }).catch(e => console.warn('extras', e));
}
const V = new TH.Vector3();
function lines() {
  if (!meas) return; const W = innerWidth, H = innerHeight, s = pts.map(p => { V.copy(p).project(M.C); return [(V.x + 1) * W / 2, (1 - V.y) * H / 2, Math.abs(V.z) <= 1] });
  dots.forEach((d, i) => { const p = s[i]; d.style.display = p && p[2] ? '' : 'none'; if (p) { d.setAttribute('cx', p[0]); d.setAttribute('cy', p[1]) } });
  const two = s.length === 2 && s[0][2] && s[1][2]; for (const l of [l0, l1]) { l.style.display = two ? '' : 'none'; if (two) { l.setAttribute('x1', s[0][0]); l.setAttribute('y1', s[0][1]); l.setAttribute('x2', s[1][0]); l.setAttribute('y2', s[1][1]) } }
  lab.hidden = !two; if (two) { const w = lab.offsetWidth / 2 + 6, x = clamp(s[s[0][1] < s[1][1] ? 0 : 1][0], w, W - w), y = clamp(Math.min(s[0][1], s[1][1]) - 24, 20, H - 20); lab.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)' }
  cr.forEach((l, i) => { l.style.display = cur ? '' : 'none'; if (cur) { l.setAttribute('x1', cur[0] - (i ? 0 : 12)); l.setAttribute('x2', cur[0] + (i ? 0 : 12)); l.setAttribute('y1', cur[1] - (i ? 12 : 0)); l.setAttribute('y2', cur[1] + (i ? 12 : 0)) } });
}
{ /* a tap, not a drag, and only one finger */
  let dn = null, n = 0; cv.addEventListener('pointerdown', e => { n++; dn = n === 1 && e.button === 0 ? [e.clientX, e.clientY, e.timeStamp] : null });
  const up = e => { n = Math.max(0, n - 1); if (meas && dn && e.type === 'pointerup' && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) < 7 && e.timeStamp - dn[2] < 900) { cur = null; pick(e.clientX, e.clientY) } dn = null };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
}

/* ---------- keys, modes ---------- */
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (open) photoEnd(); else if (meas) measEnd(); else if (tourAt >= 0) tourEnd(); else return; e.preventDefault(); e.stopPropagation(); return }
  if (e.target.closest && e.target.closest('.xp')) { e.stopPropagation(); return } /* the keys of a panel do not move the model */
  if (!meas || e.target !== cv) return;
  /* with the keyboard: arrows move a cross, Enter puts the point */
  const a = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (a) { const k = e.shiftKey ? 40 : 8; cur = cur ? [clamp(cur[0] + a[0] * k, 0, innerWidth), clamp(cur[1] + a[1] * k, 0, innerHeight)] : [innerWidth / 2, innerHeight / 2]; lines(); e.preventDefault(); e.stopPropagation() }
  else if (e.key === 'Enter' && cur) { pick(cur[0], cur[1]); e.preventDefault(); e.stopPropagation() }
}, true);
listen('mode', m => { if (busy) return; if (m !== 'model') measEnd(); if (m !== 'walk') photoEnd(); tourEnd(); look() });
listen('reset', () => { measEnd(); photoEnd(); tourEnd() });
listen('draw', () => { look(); if (meas) lines(); place(); if (open && M.playing()) photoEnd() });
addEventListener('resize', () => { was = ''; place(); fit(); lines() });
look();
window.EXTRAS = { tour: tourGo, photo: n => photoGo(stops.find(s => s.n === n)), measure: measStart, close() { tourEnd(); photoEnd(); measEnd() }, stops, pick: (x, y) => shoot(x, y, job) };
})();
