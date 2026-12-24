// Luce sui fumetti e armature in 3D, da agganciare a una pagina esistente.
//   <div data-effetto="armature/grigia"><img src="effetti/img/armature/grigia.webp" alt="..."></div>
// L'immagine normale resta lì e basta a sé stessa. Quando l'elemento è in vista ci si posa sopra la
// versione 3D. Un solo canvas per tutta la pagina: leggero, e nessun limite di contesti WebGL.
//   Effetti.cerca(radice)      registra gli elementi aggiunti dopo
//   Effetti.attiva(el)         sceglie a mano l'elemento attivo
//   Effetti.muovi(el, giro)    con data-comando="esterno": giro da -0.75 a 0.75, lo decide il sito
//   Effetti.muovi(el, giro, posa) posa facoltativa { rx, zoom, x, y, w, metallo, nitido, lx, ly }: inclinazione, vicinanza,
//                              spostamento in pixel, larghezza di partenza, riflessi, nitidezza, posizione della luce
//                              cinema, reattore, occhi (0..1): solo per le armature con "luci" in dati.js
//   data-pieno                 il canvas occupa tutto l'elemento (vista a schermo intero, dove si può ingrandire)
//   data-manuale               lo accende e lo spegne solo il sito: il motore non lo sceglie da solo quando è in vista
//   Effetti.spegni()           toglie il canvas e libera la memoria grafica
(function () {
  const base = new URL('img/', document.currentScript.src).href;
  const voci = {}; Object.values(DATI).flat().forEach(v => { voci[v.file] = v; });
  const PAGINA = 'archivio/04-extremis-mini', LIMITE = .75;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  let R, tela, attivo = null, giro = 0, meta = 0, vel = 0, preso = false, moto = 0, ultimo = 0;
  let posa = {};
  let L = 0, A = 0, densita = 3, tempi = [], prova = 0, ferma = false, turno = 0;
  const trame = new Map(); // file → { nitida, sfondo, rilievo }, al massimo due tavole in memoria
  let pagina = null, misuratore, vista;

  function avvia() {
    if (R !== undefined) return R;
    tela = document.createElement('canvas'); tela.setAttribute('aria-hidden', 'true');
    tela.style.cssText = 'position:absolute;pointer-events:none;opacity:0;transition:opacity .25s;max-width:none;z-index:1';
    try { R = Rilievo(tela); } catch (e) { R = null; }
    if (!R) return null; // niente WebGL 2: restano le immagini normali
    tela.addEventListener('webglcontextlost', e => e.preventDefault());
    tela.addEventListener('webglcontextrestored', () => { trame.clear(); pagina = null; R.prepara(); const el = attivo && attivo.el; lascia(); if (el) attiva(el); });
    return R;
  }

  async function prendi(nome, mappa) {
    const img = new Image(), u = base + nome + '.webp';
    if (new URL(u).origin !== location.origin) img.crossOrigin = 'anonymous';
    img.src = u; await img.decode(); return R.trama(img, mappa);
  }
  // Armature intere: la profondità si ripulisce una volta, al caricamento. Tre cose rovinavano i bordi da girate:
  // i valori sbagliati fuori dalla sagoma (contorno seghettato), i gradini della mappa (a 256 livelli) e i salti troppo
  // ripidi, che stiravano l'immagine. PENDENZA è il massimo ammesso: sotto 1.7 nessuna parte si ripiega sull'altra.
  const PENDENZA = 1.35, TONDO = .62; // TONDO: quanto sono profondi i volumi (1 = cilindri perfetti)
  // La mappa di profondità sbaglia le proporzioni (teste troppo avanti o storte, corpi che pendono): il volume grande si ricava
  // dalla sagoma, gonfiandola. Ogni braccio, gamba, busto e testa diventa tondo attorno al suo asse e il contorno resta fermo.
  function gonfia(A, w, h) {
    const W = w >> 1, H = h >> 1, u = new Float32Array(W * H), d = new Uint8Array(W * H), z = new Float32Array(w * h);
    for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) d[j * W + i] = A[(j * 2 * w + i * 2) * 4 + 3] > 200 ? 1 : 0;
    for (let g = 0; g < 90; g++) for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) {
      const p = j * W + i; if (d[p]) u[p] += 1.92 * ((u[p - 1] + u[p + 1] + u[p - W] + u[p + W] + 2) / 4 - u[p]);
    }
    for (let p = 0; p < u.length; p++) u[p] = Math.sqrt(Math.max(0, u[p])) * 2;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = Math.min(W - 1.001, i / 2), y = Math.min(H - 1.001, j / 2), a = x | 0, b = y | 0, fx = x - a, fy = y - b, q = b * W + a;
      z[j * w + i] = (u[q] * (1 - fx) + u[q + 1] * fx) * (1 - fy) + (u[q + W] * (1 - fx) + u[q + W + 1] * fx) * fy;
    }
    return z; // in punti della mappa
  }
  async function modella(nome) {
    const [img, map] = await Promise.all([nome, nome + '-rilievo'].map(async n => { const i = new Image(); i.src = base + n + '.webp'; await i.decode(); return i; }));
    const w = map.naturalWidth, h = map.naturalHeight, n = w * h, k = document.createElement('canvas'); k.width = w; k.height = h;
    const x = k.getContext('2d', { willReadFrequently: true });
    x.drawImage(map, 0, 0); const M = x.getImageData(0, 0, w, h).data;
    x.clearRect(0, 0, w, h); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h); const A = x.getImageData(0, 0, w, h).data;
    // dentro la sagoma, un paio di punti lontano dal contorno; da lì i valori buoni si allargano verso fuori
    const da = new Int32Array(n).fill(-1), coda = new Int32Array(n); let q = 0, e = 0;
    const pieno = (i, j) => i >= 0 && j >= 0 && i < w && j < h && A[(j * w + i) * 4 + 3] > 200;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (pieno(i, j) && pieno(i - 2, j) && pieno(i + 2, j) && pieno(i, j - 2) && pieno(i, j + 2)) { const p = j * w + i; da[p] = p; coda[e++] = p; }
    while (q < e) {
      const p = coda[q++], i = p % w;
      if (i > 0 && da[p - 1] < 0) { da[p - 1] = da[p]; coda[e++] = p - 1; }
      if (i < w - 1 && da[p + 1] < 0) { da[p + 1] = da[p]; coda[e++] = p + 1; }
      if (p >= w && da[p - w] < 0) { da[p - w] = da[p]; coda[e++] = p - w; }
      if (p < n - w && da[p + w] < 0) { da[p + w] = da[p]; coda[e++] = p + w; }
    }
    let z = new Float32Array(n), t = new Float32Array(n);
    for (let p = 0; p < n; p++) z[p] = M[(da[p] < 0 ? p : da[p]) * 4 + 2] / 255;
    const sfuma = (a, b, passo, lungo, giro, salto) => { // media mobile di 5 punti
      for (let r = 0; r < giro; r++) for (let i = 0; i < lungo; i++) { const o = r * salto; let m = 0; for (let d = -2; d <= 2; d++) m += a[o + Math.max(0, Math.min(lungo - 1, i + d)) * passo]; b[o + i * passo] = m / 5; }
    };
    const liscia = (a, volte) => { for (let r = 0; r < volte; r++) { sfuma(a, t, 1, w, h, w); sfuma(t, a, w, h, w, 1); } return a; };
    liscia(z, 2);
    // volume dalla sagoma + dettaglio delle piastre dalla mappa, che verso il contorno si spegne
    const tondo = liscia(gonfia(A, w, h), 1), unita = 1 / (w * .42), largo = z.slice();
    for (let g = 0; g < 3; g++) liscia(largo, 14);
    for (let p = 0; p < n; p++) { const k = Math.min(1, tondo[p] / (w * .05)); z[p] = .36 + tondo[p] * unita * TONDO + (z[p] - largo[p]) * .3 * k * k; }
    // limite di pendenza: media tra il profilo più basso e il più alto che la rispettano (in verticale il doppio, lì non si gira)
    const L = PENDENZA / (w * .42), V = L * 2, D = Math.hypot(L, V) * .95, su = z.slice(), giu = z.slice();
    for (const [a, s] of [[su, 1], [giu, -1]]) {
      const f = (p, r, c) => { const y = a[r] + s * c; if (s > 0 ? y < a[p] : y > a[p]) a[p] = y; };
      for (let g = 0; g < 2; g++) {
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = j * w + i; if (i) f(p, p - 1, L); if (j) { f(p, p - w, V); if (i) f(p, p - w - 1, D); if (i < w - 1) f(p, p - w + 1, D); } }
        for (let j = h - 1; j >= 0; j--) for (let i = w - 1; i >= 0; i--) { const p = j * w + i; if (i < w - 1) f(p, p + 1, L); if (j < h - 1) { f(p, p + w, V); if (i < w - 1) f(p, p + w + 1, D); if (i) f(p, p + w - 1, D); } }
      }
    }
    // l'orientamento delle superfici, sfumato: i volumi prendono la luce senza macchie
    const X = new Float32Array(n), Y = new Float32Array(n), Z = new Float32Array(n);
    for (let p = 0; p < n; p++) { const d = (da[p] < 0 ? p : da[p]) * 4; X[p] = M[d] / 255; Y[p] = M[d + 1] / 255; Z[p] = (su[p] + giu[p]) / 2; }
    liscia(X, 3); liscia(Y, 3); liscia(Z, 2);
    // la luce segue i volumi tondi, con sopra l'orientamento delle piastre
    for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
      const p = j * w + i, a = (tondo[p - 1] - tondo[p + 1]) * .4, b = (tondo[p + w] - tondo[p - w]) * .4, l = Math.hypot(a, b, 1);
      X[p] = X[p] * .45 + (a / l * .5 + .5) * .55; Y[p] = Y[p] * .45 + (b / l * .5 + .5) * .55;
    }
    liscia(X, 1); liscia(Y, 1);
    const F = new Float32Array(n * 4);
    for (let p = 0; p < n; p++) { F[p * 4] = X[p]; F[p * 4 + 1] = Y[p]; F[p * 4 + 2] = Z[p]; F[p * 4 + 3] = 1; }
    return R.tramaDati(F, w, h);
  }
  async function carica(v) {
    if (trame.has(v.file)) { const t = trame.get(v.file); trame.delete(v.file); trame.set(v.file, t); return t; }
    const nomi = v.strati ? ['-figura', '-rilievo', '-sfondo'] : ['', '-rilievo'];
    const [nitida, rilievo, sfondo] = await Promise.all(nomi.map(n => (n === '-rilievo' && v.sagoma && !v.strati ? modella(v.file).catch(() => prendi(v.file + n, true)) : prendi(v.file + n, n === '-rilievo'))));
    if (SCENE[v.file] && !pagina) pagina = await prendi(PAGINA);
    const t = { nitida, rilievo, sfondo }; trame.set(v.file, t);
    while (trame.size > 2) { const [k, x] = trame.entries().next().value; trame.delete(k); Object.values(x).forEach(y => y && R.libera(y)); }
    return t;
  }

  function misura() {
    const el = attivo && attivo.el; if (!el) return;
    L = el.clientWidth; if (!L) return;
    if (el.dataset.pieno !== undefined) {
      const H = el.clientHeight, d = Math.min(devicePixelRatio || 1, densita, Math.sqrt(3.4e6 / (L * H))); // al massimo 3,4 milioni di punti
      Object.assign(tela.style, { left: 0, top: 0, width: L + 'px', height: H + 'px' }); R.misura(L, H, d); return;
    }
    const m = L * .16; A = L / attivo.v.r;
    Object.assign(tela.style, { left: -m + 'px', top: (el.clientHeight - A) / 2 - m + 'px', width: L + 2 * m + 'px', height: A + 2 * m + 'px' });
    R.misura(L + 2 * m, A + 2 * m, Math.min(devicePixelRatio || 1, densita));
  }

  function disegna(g = giro, o = {}) {
    const { v, t } = attivo, s = SCENE[v.file], a = Math.abs(g), fuoco = Math.max(L, A) * 1.7, z = -L * .1;
    const w = L * (1 - z / fuoco), h = w / v.r, aperto = v.r > 1;
    const c = {
      colore: t.nitida, sfondo: t.sfondo, rilievo: t.rilievo, scena: o.effetti === false ? null : s, t: g, w, h, x: 0, y: 0, z,
      ry: g * (v.sagoma ? .92 : .74), rx: 0, sagoma: v.sagoma && !v.strati, vela: 1, luce: o.luce === undefined ? 1 : o.luce,
      spinta: o.rilievo === false ? 0 : w * (v.sagoma ? .42 : .2), pagina, libro: !s ? 0 : aperto ? 2 : 1,
      apre: aperto ? .1 + .3 * a : .02 + .5 * Math.sin(Math.min(a, .5) * Math.PI) * (a > .5 ? 1.35 - a * .7 : 1)
    };
    c.metallo = posa.metallo; c.nitido = posa.nitido; c.lx = posa.lx; c.ly = posa.ly; c.rx = posa.rx || 0; c.pulisci = v.viola || 0; c.bianchi = v.bianchi; c.ritagli = v.ritagli;
    if (v.luci && posa.cinema) { // luce da cinema: il quinto numero dice di che gruppo è la lampada (0 reattore, 1 occhi)
      v.lampade = v.lampade || new Float32Array(20).map((_, i) => (v.luci[i >> 2] || [])[i % 4] || 0);
      c.cinema = posa.cinema; c.lampade = v.lampade;
      c.accese = new Float32Array(10).map((_, i) => {
        const l = v.luci[i >> 1]; if (!l) return 0;
        return i % 2 ? (l[5] || 0) * Math.PI / 180 : (l[4] ? posa.occhi : posa.reattore) || 0;
      });
    }
    if (posa.w) { c.w = posa.w * (posa.zoom || 1); c.h = c.w / v.r; c.x = posa.x || 0; c.y = -(posa.y || 0); c.z = 0; c.spinta = c.w * .42; }
    if (c.sfondo && !c.scena) c.scena = { }; // figura ferma, senza effetti
    R.pulisci(); if (o.ombra !== false) R.ombra(c, c.y - c.h / 2 - 8); R.carta(c);
  }

  // Telefono lento: scende di risoluzione a gradini, ma solo se così va davvero più veloce.
  function regola(ms) {
    if (ferma || ms > 120) return; tempi.push(ms); if (tempi.length < 40) return;
    const m = tempi.sort((a, b) => a - b)[20]; tempi = [];
    if (prova && m > prova * .9) { densita /= .8; ferma = true; misura(); return; }
    prova = 0; if (m > 21 && densita > 1.6) { prova = m; densita = Math.min(densita, devicePixelRatio || 1) * .8; misura(); }
  }
  function passo(ora) {
    moto = 0; if (!attivo || !attivo.t) return;
    const ms = ultimo ? ora - ultimo : 16; ultimo = ora; regola(ms);
    const dt = Math.min(ms, 40) / 1000;
    if (preso) { giro += (meta - giro) * Math.min(1, dt * 22); vel = 0; }
    else { vel += ((meta - giro) * 60 - vel * 14) * dt; giro += vel * dt; }
    const fermo = Math.abs(meta - giro) < .0006 && Math.abs(vel) < .004; if (fermo) { giro = meta; vel = 0; }
    disegna(); if (fermo && !preso) return; else moto = requestAnimationFrame(passo); // fermo = zero consumo
  }
  const muoviti = () => { if (!moto) { if (performance.now() - ultimo > 100) ultimo = 0; moto = requestAnimationFrame(passo); } };

  function mostra(si) {
    if (!attivo) return; tela.style.opacity = si ? 1 : 0;
    const img = attivo.el.querySelector('img'); if (img) { img.style.transition = 'opacity .25s'; img.style.opacity = si ? 0 : ''; }
  }
  function lascia() {
    if (!attivo) return; mostra(false); if (misuratore) misuratore.disconnect();
    cancelAnimationFrame(moto); moto = 0; tela.remove(); attivo = null; preso = false;
  }
  async function attiva(el) {
    const v = voci[el.dataset.effetto];
    if (attivo && attivo.el === el && attivo.v === v) return attivo.pronto; // stesso riquadro ma figura diversa: si ricarica
    if (!v || !avvia()) return;
    lascia(); posa = {}; const io = ++turno, q = attivo = { el, v, t: null };
    return q.pronto = carica(v).then(t => {
      if (io !== turno || attivo !== q) return;
      q.t = t; if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      el.appendChild(tela); misura(); vel = 0; meta = 0;
      giro = calmo.matches || el.dataset.comando === 'esterno' ? 0 : .32; // la luce entra scorrendo sul disegno
      disegna(); mostra(true); muoviti();
      misuratore = new ResizeObserver(() => { if (attivo === q && el.clientWidth !== L) { misura(); disegna(); } }); misuratore.observe(el);
    }).catch(() => { if (attivo === q) attivo = null; }); // rete caduta: resta l'immagine normale
  }

  /* ---------- quale elemento è in scena, e il dito ---------- */
  const quota = new Map(); let attesa = 0;
  function scegli() {
    let m = null, q = .45; quota.forEach((x, el) => { if (el.isConnected && x > q) { q = x; m = el; } });
    if (m) attiva(m); else if (attivo && !(quota.get(attivo.el) > 0)) { turno++; lascia(); }
  }
  function cerca(radice = document) {
    vista = vista || new IntersectionObserver(L => { L.forEach(e => quota.set(e.target, e.intersectionRatio)); clearTimeout(attesa); attesa = setTimeout(scegli, 140); }, { threshold: [0, .25, .5, .75, 1] });
    radice.querySelectorAll('[data-effetto]:not([data-manuale])').forEach(el => {
      if (el.effettoPronto) return; el.effettoPronto = true; vista.observe(el);
      if (el.dataset.comando === 'esterno') return;
      el.style.touchAction = 'pan-y'; // in verticale la pagina continua a scorrere
      let x0 = 0, g0 = 0;
      el.addEventListener('dragstart', e => e.preventDefault());
      el.addEventListener('pointerdown', e => { if (!e.isPrimary || e.button) return; attiva(el); preso = true; x0 = e.clientX; g0 = meta = giro; el.setPointerCapture(e.pointerId); muoviti(); });
      el.addEventListener('pointermove', e => { if (!preso || !attivo || attivo.el !== el) return; meta = Math.max(-LIMITE, Math.min(LIMITE, g0 + (e.clientX - x0) / el.clientWidth * 1.2)); muoviti(); });
      const molla = () => { if (!preso) return; preso = false; meta = 0; muoviti(); };
      el.addEventListener('pointerup', molla); el.addEventListener('pointercancel', molla);
    });
  }
  function muovi(el, g, p) { if (!attivo || attivo.el !== el) return; if (p) posa = p; meta = giro = Math.max(-LIMITE, Math.min(LIMITE, g)); vel = 0; muoviti(); }
  function spegni() {
    turno++; lascia(); if (!R) return;
    trame.forEach(x => Object.values(x).forEach(y => y && R.libera(y))); trame.clear(); if (pagina) R.libera(pagina); pagina = null;
  }
  // Solo per le verifiche: disegna una posa e restituisce i pixel.
  function fotogramma(g, o) {
    cancelAnimationFrame(moto); moto = 0; giro = meta = g; vel = 0; disegna(g, o); const gl = tela.getContext('webgl2'), p = new Uint8Array(tela.width * tela.height * 4);
    gl.readPixels(0, 0, tela.width, tela.height, gl.RGBA, gl.UNSIGNED_BYTE, p); return p;
  }
  window.Effetti = { cerca, attiva, muovi, spegni, fotogramma, stato: () => ({ attivo: attivo && attivo.v.file, pronto: !!(attivo && attivo.t), tavole: trame.size, densita, fermo: !moto }) };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => cerca()); else cerca();
})();
