/* =====================================================================
   STARK OS · la copia sul telefono
   Tiene i file nella memoria del telefono, così non si riscaricano ogni volta e il sito si apre anche senza rete.
   L'elenco qui sotto lo scrive prepara.py. Accanto a ogni file c'è la sua impronta (cambia solo se cambia il file)
   e quanto pesa. Quando esce una versione nuova si scaricano soltanto i file con l'impronta diversa.
   ===================================================================== */
/*INIZIO*/
const VERSIONE = 2726;
const PESO = 13332804;
const LISTA = {
  'manifest.webmanifest': ['a743300929', 650],
  'assets/apple-touch-icon.png': ['252fe8fa07', 35315],
  'assets/carta.png': ['27e0df7faa', 17689],
  'assets/favicon-32.png': ['b87aeba47c', 2204],
  'assets/icon-192.png': ['1caa5a626f', 38765],
  'assets/icon-512.png': ['9f6cc72027', 153266],
  'assets/ironman-testa.webp': ['2e97e8cc54', 9100],
  'assets/ironman-vignetta.webp': ['1ae57ed7db', 170096],
  'assets/libro.webp': ['e24d58b676', 33080],
  'assets/archivio/01-iron-man-is-born.webp': ['f3010fa877', 250838],
  'assets/archivio/02-whaboom.webp': ['b3b00bffe5', 220222],
  'assets/archivio/03-eredita-di-doom.webp': ['2f203ce0d6', 118528],
  'assets/archivio/04-extremis.webp': ['fe0b5942a7', 156464],
  'assets/archivio/05-armatura-nera.webp': ['9edd6aa507', 117350],
  'assets/archivio/06-go-for-flight.webp': ['16f555284c', 117404],
  'assets/archivio/07-faboom-doom.webp': ['ab108d641d', 93196],
  'assets/archivio/08-maschera.webp': ['5b07632769', 29148],
  'assets/archivio/09-tony-cavi.webp': ['1f749d67f0', 132994],
  'assets/archivio/10-volo-caccia.webp': ['ec57368abd', 234442],
  'assets/archivio/11-macerie.webp': ['a3e00409f2', 167354],
  'assets/armature/arctic.webp': ['4ef1b88998', 163440],
  'assets/armature/bleeding-edge.webp': ['7f539a7874', 73706],
  'assets/armature/dorata.webp': ['441e997940', 41586],
  'assets/armature/extremis.webp': ['5af36d4372', 85278],
  'assets/armature/grigia.webp': ['0f9edbb7f0', 16588],
  'assets/armature/hulkbuster-fumetto.webp': ['d9af55a582', 181910],
  'assets/armature/hulkbuster.webp': ['88f527a19b', 45062],
  'assets/armature/infamous.webp': ['4a3d67dc44', 115224],
  'assets/armature/iron-man-2020.webp': ['d6ee8986d9', 113570],
  'assets/armature/iron-monger.webp': ['6999f172d5', 134118],
  'assets/armature/iron-spider.webp': ['9d51d6aa56', 137998],
  'assets/armature/ironheart.webp': ['ce3124ad12', 73356],
  'assets/armature/mark-01.webp': ['7552964262', 21078],
  'assets/armature/mark-03.webp': ['7a8b03a0c1', 75412],
  'assets/armature/mark-05.webp': ['8df8934e58', 79364],
  'assets/armature/mark-07.webp': ['ad52832315', 56374],
  'assets/armature/mark-42.webp': ['8291c1709a', 77716],
  'assets/armature/mark-50.webp': ['f04aab7527', 59030],
  'assets/armature/mark-85.webp': ['466d1600ef', 55952],
  'assets/armature/modular.webp': ['9d123418d6', 74156],
  'assets/armature/rescue.webp': ['8760f17a8c', 92994],
  'assets/armature/rosso-oro.webp': ['6a5ee6b4a0', 82840],
  'assets/armature/silver-centurion.webp': ['e6b76ad089', 64564],
  'assets/armature/space.webp': ['92a1b32d07', 125500],
  'assets/armature/stealth.webp': ['498a283d8d', 147472],
  'assets/armature/superior.webp': ['9fe1b84395', 83914],
  'assets/armature/telepresence.webp': ['42031c4061', 55720],
  'assets/armature/thorbuster.webp': ['98978b67cb', 78546],
  'assets/armature/uru.webp': ['c0fbc36ec1', 68974],
  'assets/armature/war-machine.webp': ['0772fcc025', 167570],
  'assets/film/age-of-ultron.webp': ['b5f3d9bae6', 109350],
  'assets/film/avengers.webp': ['629ceee89a', 124620],
  'assets/film/civil-war.webp': ['21085e4a98', 57610],
  'assets/film/doomsday.webp': ['aca7d7c1aa', 69000],
  'assets/film/endgame.webp': ['c764ba4708', 145226],
  'assets/film/infinity-war.webp': ['eaa273e5f0', 125638],
  'assets/film/iron-man-2.webp': ['3c666455ed', 72408],
  'assets/film/iron-man-3.webp': ['85fd9413b7', 106738],
  'assets/film/iron-man.webp': ['b8d1362e46', 46816],
  'assets/fonts/stark-LICENSE.txt': ['3f9c599c29', 3478],
  'assets/fonts/stark-bold.otf': ['105a0fe82f', 18952],
  'assets/rilievo/arctic-davanti.webp': ['8726507247', 88270],
  'assets/rilievo/arctic-dietro.webp': ['0dfe1f1e6b', 63340],
  'assets/rilievo/bleeding-edge-davanti.webp': ['b5c0ef16b4', 53344],
  'assets/rilievo/bleeding-edge-dietro.webp': ['21c431b82b', 33412],
  'assets/rilievo/dorata-davanti.webp': ['b4ff235a94', 38220],
  'assets/rilievo/dorata-dietro.webp': ['1fa3edeb79', 4760],
  'assets/rilievo/extremis-davanti.webp': ['d04d8fc387', 46514],
  'assets/rilievo/extremis-dietro.webp': ['d42ecfc477', 27386],
  'assets/rilievo/grigia-davanti.webp': ['03a1e578ab', 19194],
  'assets/rilievo/grigia-dietro.webp': ['053e080758', 432],
  'assets/rilievo/hulkbuster-fumetto-davanti.webp': ['99d76331e0', 142744],
  'assets/rilievo/hulkbuster-fumetto-dietro.webp': ['30e6196e3e', 47830],
  'assets/rilievo/infamous-davanti.webp': ['0711623c3a', 48442],
  'assets/rilievo/infamous-dietro.webp': ['0cca172f5d', 68936],
  'assets/rilievo/iron-man-2020-davanti.webp': ['5ff9063155', 59508],
  'assets/rilievo/iron-man-2020-dietro.webp': ['e5682ff4bb', 58950],
  'assets/rilievo/iron-monger-davanti.webp': ['bdbba74e69', 91532],
  'assets/rilievo/iron-monger-dietro.webp': ['9d6ecd391c', 63356],
  'assets/rilievo/iron-spider-davanti.webp': ['55c74821b9', 46170],
  'assets/rilievo/iron-spider-dietro.webp': ['83285d332b', 94184],
  'assets/rilievo/ironheart-davanti.webp': ['2268186ec1', 44664],
  'assets/rilievo/ironheart-dietro.webp': ['caa2aaf5cf', 41204],
  'assets/rilievo/libro-davanti.webp': ['7b26fe83fd', 31870],
  'assets/rilievo/libro-dietro.webp': ['c468067fda', 9508],
  'assets/rilievo/modular-davanti.webp': ['3aa015e429', 43566],
  'assets/rilievo/modular-dietro.webp': ['6224e93f27', 34420],
  'assets/rilievo/n01-davanti.webp': ['57a90f494c', 37358],
  'assets/rilievo/n01-dietro.webp': ['74f9e6dd38', 85152],
  'assets/rilievo/n02-davanti.webp': ['1d88e8ed62', 90546],
  'assets/rilievo/n02-dietro.webp': ['0db0158e24', 110716],
  'assets/rilievo/n03-davanti.webp': ['d2c1c735a6', 17970],
  'assets/rilievo/n03-dietro.webp': ['4fa9161a54', 70880],
  'assets/rilievo/n04-davanti.webp': ['890309e2d4', 26510],
  'assets/rilievo/n04-dietro.webp': ['448ba0127e', 18052],
  'assets/rilievo/n05-davanti.webp': ['676805309c', 32242],
  'assets/rilievo/n05-dietro.webp': ['13fcfc76d5', 67462],
  'assets/rilievo/n06-davanti.webp': ['753a943f80', 61132],
  'assets/rilievo/n06-dietro.webp': ['d70c2a8d1f', 53166],
  'assets/rilievo/n07-davanti.webp': ['f1a0633383', 25188],
  'assets/rilievo/n07-dietro.webp': ['86bdc511d8', 21300],
  'assets/rilievo/n08-davanti.webp': ['234c332677', 29880],
  'assets/rilievo/n08-dietro.webp': ['17d1e96f4a', 38544],
  'assets/rilievo/n09-davanti.webp': ['b5d85cfc87', 42060],
  'assets/rilievo/n09-dietro.webp': ['8e4cda3a80', 16236],
  'assets/rilievo/n10-davanti.webp': ['edec3d4e20', 136474],
  'assets/rilievo/n10-dietro.webp': ['b267ecd48e', 123334],
  'assets/rilievo/n11-davanti.webp': ['794072d489', 82036],
  'assets/rilievo/n11-dietro.webp': ['a4cb4c5d30', 66252],
  'assets/rilievo/n12-davanti.webp': ['7fc4a95b41', 81532],
  'assets/rilievo/n12-dietro.webp': ['706ff65ff9', 14654],
  'assets/rilievo/n13-davanti.webp': ['1fb0173b57', 15148],
  'assets/rilievo/n13-dietro.webp': ['81006e8a64', 28568],
  'assets/rilievo/n14-davanti.webp': ['92351d5a16', 42402],
  'assets/rilievo/n14-dietro.webp': ['381ff5c9c7', 97770],
  'assets/rilievo/n15-davanti.webp': ['fd667744fc', 31142],
  'assets/rilievo/n15-dietro.webp': ['2f672120cd', 65746],
  'assets/rilievo/rescue-davanti.webp': ['1b69bcc811', 37876],
  'assets/rilievo/rescue-dietro.webp': ['1b82aa48e1', 61032],
  'assets/rilievo/rosso-oro-davanti.webp': ['9df385af76', 46154],
  'assets/rilievo/rosso-oro-dietro.webp': ['31039f026f', 40854],
  'assets/rilievo/silver-centurion-davanti.webp': ['77d8bde9bd', 39270],
  'assets/rilievo/silver-centurion-dietro.webp': ['a444f9d2e5', 31890],
  'assets/rilievo/space-davanti.webp': ['d35d5f6432', 74868],
  'assets/rilievo/space-dietro.webp': ['9dfc3688bc', 57500],
  'assets/rilievo/stealth-davanti.webp': ['1656e7f099', 60986],
  'assets/rilievo/stealth-dietro.webp': ['c5c18b46bc', 88650],
  'assets/rilievo/superior-davanti.webp': ['0ad40010ec', 48708],
  'assets/rilievo/superior-dietro.webp': ['3dd81a124b', 40682],
  'assets/rilievo/telepresence-davanti.webp': ['3100eff109', 29110],
  'assets/rilievo/telepresence-dietro.webp': ['4ddfdabefb', 27716],
  'assets/rilievo/thorbuster-davanti.webp': ['2031a809b2', 67466],
  'assets/rilievo/thorbuster-dietro.webp': ['181cccfb9b', 21178],
  'assets/rilievo/uru-davanti.webp': ['2539cfcc8c', 54432],
  'assets/rilievo/uru-dietro.webp': ['8c891813a0', 23018],
  'assets/rilievo/war-machine-davanti.webp': ['250f1cd8f1', 128918],
  'assets/rilievo/war-machine-dietro.webp': ['4cce58fd94', 60812],
  'assets/sfondi/armature/arctic.webp': ['19d01b32b8', 284],
  'assets/sfondi/armature/bleeding-edge.webp': ['1f9477b219', 570],
  'assets/sfondi/armature/dorata.webp': ['2c651fc576', 374],
  'assets/sfondi/armature/extremis.webp': ['a1dedb4df8', 472],
  'assets/sfondi/armature/grigia.webp': ['c31c3c3475', 414],
  'assets/sfondi/armature/hulkbuster-fumetto.webp': ['bc16eb5332', 542],
  'assets/sfondi/armature/infamous.webp': ['8c55a4fa0c', 526],
  'assets/sfondi/armature/iron-man-2020.webp': ['768c7e88a1', 486],
  'assets/sfondi/armature/iron-monger.webp': ['57e6727dee', 642],
  'assets/sfondi/armature/iron-spider.webp': ['63152e588e', 612],
  'assets/sfondi/armature/ironheart.webp': ['f8eda278ec', 548],
  'assets/sfondi/armature/modular.webp': ['a734d4aed5', 602],
  'assets/sfondi/armature/rescue.webp': ['4c7efc3397', 446],
  'assets/sfondi/armature/rosso-oro.webp': ['5ce98cc450', 380],
  'assets/sfondi/armature/silver-centurion.webp': ['98f34f0b0c', 454],
  'assets/sfondi/armature/space.webp': ['6e0472c226', 464],
  'assets/sfondi/armature/stealth.webp': ['4ed55b7fce', 442],
  'assets/sfondi/armature/superior.webp': ['e7a0f78948', 394],
  'assets/sfondi/armature/telepresence.webp': ['f3bc962472', 622],
  'assets/sfondi/armature/thorbuster.webp': ['6c4895f1ac', 590],
  'assets/sfondi/armature/uru.webp': ['7f18871c2d', 398],
  'assets/sfondi/armature/war-machine.webp': ['fb1131b638', 578],
  'assets/sfondi/film/age-of-ultron.webp': ['89591d096c', 434],
  'assets/sfondi/film/avengers.webp': ['1e7080ac1a', 460],
  'assets/sfondi/film/civil-war.webp': ['79c30f3252', 438],
  'assets/sfondi/film/doomsday.webp': ['f005cceb43', 508],
  'assets/sfondi/film/endgame.webp': ['cffea5353c', 478],
  'assets/sfondi/film/infinity-war.webp': ['f39f52b6cf', 516],
  'assets/sfondi/film/iron-man-2.webp': ['f5a3d5bffe', 516],
  'assets/sfondi/film/iron-man-3.webp': ['51197c9516', 504],
  'assets/sfondi/film/iron-man.webp': ['a14e84e705', 444],
  'assets/storie/01.webp': ['d2f32c5cee', 119964],
  'assets/storie/02.webp': ['a580810e11', 206612],
  'assets/storie/03.webp': ['a6d0c755e8', 92202],
  'assets/storie/04.webp': ['689b3a9063', 42050],
  'assets/storie/05.webp': ['9bce075121', 101054],
  'assets/storie/06.webp': ['260a6c565b', 115662],
  'assets/storie/07.webp': ['c6ab56af6b', 43176],
  'assets/storie/08.webp': ['4df3d57b9b', 70950],
  'assets/storie/09.webp': ['6dcbc5bd44', 53048],
  'assets/storie/10.webp': ['7fc2c336ec', 246590],
  'assets/storie/11.webp': ['51cf67cc97', 141988],
  'assets/storie/12.webp': ['0a6792311b', 82360],
  'assets/storie/13.webp': ['bcc327c14a', 42000],
  'assets/storie/14.webp': ['d1421f83e1', 140990],
  'assets/storie/15.webp': ['13768042f8', 97420],
  'css/style.css': ['0d903f26a6', 266987],
  'effetti/dati.js': ['2997612d6b', 4961],
  'effetti/effetti.js': ['a48dca5532', 10247],
  'effetti/rilievo.js': ['263371d92d', 20347],
  'effetti/scene.js': ['5901990578', 10584],
  'effetti/img/armature/hulkbuster-rilievo.webp': ['29f8dc1c59', 29716],
  'effetti/img/armature/hulkbuster.webp': ['b62fe626e2', 320672],
  'effetti/img/armature/mark-01-rilievo.webp': ['152267b80e', 20270],
  'effetti/img/armature/mark-01.webp': ['4e03b53846', 151800],
  'effetti/img/armature/mark-03-rilievo.webp': ['2598420ac9', 11398],
  'effetti/img/armature/mark-03.webp': ['df787cbef4', 137842],
  'effetti/img/armature/mark-05-rilievo.webp': ['dd00e341c2', 14790],
  'effetti/img/armature/mark-05.webp': ['9cdd5c8baf', 176014],
  'effetti/img/armature/mark-07-rilievo.webp': ['27cc2912e6', 12978],
  'effetti/img/armature/mark-07.webp': ['c90b75ae14', 152328],
  'effetti/img/armature/mark-42-rilievo.webp': ['ea10828f7a', 12920],
  'effetti/img/armature/mark-42.webp': ['c3641aa7c7', 149002],
  'effetti/img/armature/mark-50-rilievo.webp': ['8bed4e9bae', 10352],
  'effetti/img/armature/mark-50.webp': ['57a775c996', 138022],
  'effetti/img/armature/mark-85-rilievo.webp': ['ed348c9168', 13200],
  'effetti/img/armature/mark-85.webp': ['cb035f5d82', 134992],
  'js/app.js': ['bd3f0458c7', 322897],
};
/*FINE*/

const MEMORIA = 'stark-os-marco'; // la memoria è in comune con gli altri siti dello stesso account, qui si tocca solo questa
const BASE = new URL('./', self.location).href;
const FONT = 'https://fonts.googleapis.com/css2?family=Anton&family=Bangers&family=Bebas+Neue&family=Patrick+Hand&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap';
const IMPRONTA = 'x-stark';

const codice = (path) => /\.(js|css)$/.test(path);
const percorso = (url) => decodeURI(new URL(url).pathname).slice(new URL(BASE).pathname.length);
// il codice si ricorda insieme alla sua versione (?v=), il resto solo per nome
const chiave = (path) => BASE + encodeURI(path) + (codice(path) ? `?v=${VERSIONE}` : '');

async function impronta(buf) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-1', buf));
  return [...d.slice(0, 5)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
/* Scarica un file e lo mette via con la sua impronta. Se una copia c'è già, chiede prima al server se è cambiata
   (con l'etag, il numero che il server dà a ogni file): se non lo è, tiene quella e non riscarica niente */
async function prendi(url, dove) {
  const gia = await (await caches.open(MEMORIA)).match(dove || url);
  const etag = gia?.headers.get('etag');
  const res = await fetch(url, { cache: 'no-cache', credentials: 'same-origin', headers: etag ? { 'If-None-Match': etag } : {} });
  if (res.status === 304 && gia) return gia;
  if (res.status !== 200) return res;
  const buf = await res.arrayBuffer();
  const copia = new Response(buf, { headers: { 'content-type': res.headers.get('content-type') || 'application/octet-stream', [IMPRONTA]: await impronta(buf), etag: res.headers.get('etag') || '' } });
  try { await (await caches.open(MEMORIA)).put(dove || url, copia.clone()); } catch (e) { /* memoria piena: il sito va avanti lo stesso */ }
  return copia;
}
/* Il file giusto è già qui? Il codice non cambiato passa da una versione all'altra senza riscaricarlo */
async function assicura(path) {
  const c = await caches.open(MEMORIA), k = chiave(path);
  if (aPosto(await c.match(k), path)) return true;
  if (codice(path)) for (const r of await c.keys(k, { ignoreSearch: true })) {
    const vecchio = await c.match(r);
    if (aPosto(vecchio, path)) { await c.put(k, vecchio); return true; }
  }
  return false;
}
const aPosto = (res, path) => !!res && (!LISTA[path] || res.headers.get(IMPRONTA) === LISTA[path][0]);

async function prendiFont(url) {
  const c = await caches.open(MEMORIA);
  const gia = await c.match(url);
  if (gia) return gia;
  const res = await fetch(url, { mode: 'cors', credentials: 'omit' });
  if (res.ok) await c.put(url, res.clone()).catch(() => {});
  return res;
}

/* --- Arrivo di una versione nuova --- */
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(Promise.all([
    prendi(BASE), ...['css/style.css', 'js/app.js', 'assets/fonts/stark-bold.otf'].map(async (p) => (await assicura(p)) || prendi(chiave(p)))
  ]));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(MEMORIA);
    for (const p of Object.keys(LISTA).filter(codice)) await assicura(p);
    const buone = new Set([BASE, ...Object.keys(LISTA).map(chiave)]);
    for (const r of await c.keys()) if (r.url.startsWith(BASE) && !buone.has(r.url)) await c.delete(r);
    await self.clients.claim();
  })());
});

/* --- Ogni richiesta della pagina --- */
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const { url } = request;
  if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(url)) { e.respondWith(prendiFont(url)); return; }
  if (!url.startsWith(BASE)) return;
  const path = percorso(url);

  // la pagina: sempre l'ultima, ma se la rete manca o è lenta si apre quella salvata
  if (request.mode === 'navigate') {
    if (path && path !== 'index.html') return;
    const nuova = prendi(BASE);
    e.waitUntil(nuova.catch(() => {}));
    e.respondWith((async () => {
      const salvata = await (await caches.open(MEMORIA)).match(BASE);
      if (!salvata) return nuova;
      const lenta = new Promise((ok) => setTimeout(ok, 3000, salvata));
      return Promise.race([nuova.then((r) => (r.status === 200 ? r : salvata), () => salvata), lenta]);
    })());
    return;
  }

  // il codice: subito quello salvato, e intanto si controlla se è cambiato
  if (codice(path)) {
    const fresco = () => prendi(url);
    e.respondWith((async () => {
      const c = await caches.open(MEMORIA);
      const salvato = await c.match(url);
      if (salvato && aPosto(salvato, path)) { e.waitUntil(fresco().catch(() => {})); return salvato; }
      try {
        const res = await fresco();
        if (res.status === 200) return res;
      } catch (err) { /* niente rete */ }
      return salvato || (await c.match(url, { ignoreSearch: true })) || Response.error();
    })());
    return;
  }

  // immagini e font: dalla memoria, senza passare dalla rete
  e.respondWith((async () => {
    const dove = BASE + encodeURI(path);
    const salvato = await (await caches.open(MEMORIA)).match(dove);
    if (aPosto(salvato, path)) return salvato || prendi(url, dove);
    try {
      const res = await prendi(url, dove);
      return res.status === 200 || !salvato ? res : salvato;
    } catch (err) { return salvato || Response.error(); }
  })());
});

/* --- Tutto il sito sul telefono: lo chiede la pagina quando è aperta come app --- */
let lavoro = null, fatti = 0;
const porte = new Set();
const avvisa = (m) => porte.forEach((p) => p.postMessage(m));

async function salvaTutto() {
  const c = await caches.open(MEMORIA);
  const mancano = [];
  fatti = 0;
  for (const [path, [, peso]] of Object.entries(LISTA)) {
    if (await assicura(path)) fatti += peso; else mancano.push([path, peso]);
  }
  const daFare = mancano.reduce((s, x) => s + x[1], 0);
  let persi = 0;
  avvisa({ fatti, totale: PESO, daFare });
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let x = mancano.shift(); x; x = mancano.shift()) {
      try { if ((await prendi(chiave(x[0]))).status !== 200) persi += 1; } catch (e) { persi += 1; }
      fatti += x[1];
      avvisa({ fatti, totale: PESO, daFare });
    }
  }));
  // i caratteri di Google: solo quelli con le lettere che servono all'italiano
  try {
    const css = await (await prendiFont(FONT)).text();
    const latini = css.split('/* ').filter((b) => b.startsWith('latin */'));
    const file = (latini.length ? latini : css.split('@font-face')).map((b) => b.match(/url\((https:[^)]+)\)/)?.[1]).filter(Boolean);
    await Promise.all([...new Set(file)].map(prendiFont));
  } catch (e) { persi += 1; }
  // una prova vera: si conta quello che è rimasto in memoria, non quello che si è provato a mettere
  for (const path of Object.keys(LISTA)) if (!(await c.match(chiave(path)))) persi += 1;
  avvisa({ fatti: PESO, totale: PESO, daFare, fine: true, persi });
}
self.addEventListener('message', (e) => {
  if (e.data !== 'salva' || !e.ports[0]) return;
  porte.add(e.ports[0]);
  lavoro ??= salvaTutto().finally(() => { lavoro = null; porte.clear(); });
  e.waitUntil(lavoro);
});
