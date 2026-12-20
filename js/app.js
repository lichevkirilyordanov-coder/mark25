/* =====================================================================
   STARK OS — logica dell'app (JavaScript vanilla, nessuna dipendenza)
   Flusso: Intro "MARK.25" → Terminale J.A.R.V.I.S. → Dashboard a 3 tab
   ===================================================================== */
'use strict';

/* =====================================================================
   CONFIGURAZIONE — tutti i contenuti si modificano da qui
   ===================================================================== */

/* Parole che compaiono nelle vignette delle pagine a fumetto dell'intro */
const INTRO_FLASH_WORDS = ['IRON MAN', '1963', 'TALES OF SUSPENSE', 'MARK I', 'STARK', 'STARK INDUSTRIES'];

/* Pagine dell'intro da immagini TUE (foto o scansioni delle pagine del volume).
   Copiale in assets/intro/ ed elencale qui, ad esempio:
     'assets/intro/pagina-01.jpg', 'assets/intro/pagina-02.jpg', …
   Consigliate 6–12 immagini verticali, JPG da ~150–300 KB l'una.
   Se la lista è vuota (o i file mancano), l'intro usa pagine a fumetto disegnate in CSS;
   con meno di 6 immagini le due cose vengono mescolate. */
const INTRO_IMAGES = null; // null = immagini dei numeri (STORIES) + INTRO_EXTRA; [] = solo pagine disegnate

/* Titolo dell'intro e riga sottostante */
const INTRO_TITLE = 'MARK.25';
const INTRO_SUBTITLE = 'PROTOCOLLO MARCO';

/* Domande del terminale (il numero si adatta da solo: aggiungine o toglile liberamente).
   - livello: BASE / AVANZATO / ESPERTO, mostrato sopra la domanda
   - domanda: testo mostrato
   - risposte: varianti accettate. Maiuscole, accenti e punteggiatura vengono ignorati;
     vale anche una frase che contiene la variante come parole intere ("è dottor destino")
   - hint: suggerimento mostrato dopo il primo errore (facoltativo) */
const QUESTIONS = [
  {
    livello: 'BASE',
    domanda: 'In quale testata a fumetti del 1963 ha fatto il suo debutto Iron Man?',
    risposte: ['tales of suspense', 'tales of suspense 39', 'tales of suspense #39'],
    hint: 'Una rivista di racconti da brivido che, già dal titolo inglese, prometteva… suspense. Numero 39.'
  },
  {
    livello: 'BASE',
    domanda: "Qual è il nome dell'intelligenza artificiale creata da Tony Stark che gestisce questo terminale?",
    risposte: ['jarvis', 'j.a.r.v.i.s.', 'j.a.r.v.i.s'],
    hint: 'È scritto in cima a questa schermata. Cercherò di non offendermi, signore.'
  },
  {
    livello: 'BASE',
    domanda: 'Come si chiama il dispositivo circolare sul petto di Tony Stark che alimenta la sua armatura?',
    risposte: ['reattore arc', 'arc reactor', 'reattore'],
    hint: 'Piccolo, circolare, luminoso: la «batteria» più famosa dei fumetti. In italiano o in inglese.'
  },
  {
    livello: 'AVANZATO',
    domanda: 'Qual è la canzone iconica del primo film di Iron Man (2008)?',
    risposte: ['back in black', 'iron man', 'black sabbath iron man', 'acdc back in black'],
    hint: 'Suona nella scena iniziale, in Afghanistan. Ma anche il titolo del film è una canzone rock.'
  },
  {
    livello: 'AVANZATO',
    domanda: "Per quale ruolo è stato 'recastato' Robert Downey Jr. in Avengers: Doomsday?",
    risposte: ['doctor doom', 'dottor destino', 'victor von doom', 'dr doom', 'doom', 'destino'],
    hint: "Stavolta sta dall'altra parte: un sovrano con la maschera di metallo, nemico storico dei Fantastici Quattro."
  },
  {
    livello: 'ESPERTO',
    // Risposta basata su un leak pre-uscita, da ricontrollare dopo la visione del film.
    domanda: "Secondo i leak e i concept art circolati prima dell'uscita di Doomsday, a quale versione di Iron Man dei fumetti sembrava ispirata l'armatura bianca e metallica di Doom?",
    risposte: ['superior iron man', 'superior'],
    hint: 'Una serie del 2014: armatura bianco-argento e un Tony più arrogante del solito.'
  }
];

/* Frasi di J.A.R.V.I.S. per le risposte errate (ne viene scelta una a caso) */
const JARVIS_ERRORI = [
  'Temo che questo non sia nei miei archivi, signore.',
  'Risposta registrata. E archiviata subito alla voce «tentativi creativi».',
  'Con tutto il rispetto, signore, nemmeno il Mark I era così fuori bersaglio.',
  'Ho ricontrollato tre volte. È ancora sbagliata, signore.',
  'Interessante teoria. Purtroppo la realtà non concorda.',
  'Suggerirei un altro tentativo. Magari con più fumetti e meno ottimismo.',
  'Accesso negato. Apprezzo comunque l’entusiasmo, signore.'
];

/* Frasi per le risposte corrette */
const JARVIS_OK = [
  'Corretto. Procedo con la verifica successiva.',
  'Esatto, signore. Un livello di sicurezza in meno.',
  'Confermato. Il signor Stark approverebbe.'
];

/* Lettera (tab "Messaggio"). Gli a capo della template string vengono mantenuti.
   Scelta: data generica "Dicembre 2026" e firma "K." (dal testo "M & K" del segnalibro). */
const LETTERA = {
  data: 'Dicembre 2026',
  testo: `Caro Marco,

[SCRIVI QUI LA TUA LETTERA]`,
  firma: '— K.'
};

/* Box opzionale "Protocollo attivo / Buono regalo": metti attivo:false per nasconderlo */
const BUONO = {
  attivo: true,
  titolo: '[TITOLO DEL BUONO]',
  testo: '[DESCRIVI QUI IL BUONO: cosa comprende, come e quando "riscattarlo".]'
};

/* Il volume del Reading Companion */
const LIBRO = {
  titolo: 'Io sono Iron Man',
  dettagli: 'Ed. anniversario 60 anni · Panini Comics · 352 pagine'
};

/* LE 15 STORIE DEL VOLUME: un "dossier" per numero.
   img:  copertina o tavola del numero. Le immagini nuove vanno in assets/storie/ con il numero
         della lista: 01.webp, 02.webp, … (null = copertina disegnata in automatico).
   trama, curiosita (fatti reali verificati), film (collegamento ai film Marvel, se c'è). */
const STORIES = [
  {
    id: 's01', testata: 'Tales of Suspense', numero: '#39', titolo: 'Tales of Suspense #39',
    storia: 'Iron Man is Born!', anno: '1963', data: 'Marzo 1963',
    autori: 'Stan Lee, Larry Lieber, Don Heck, Jack Kirby',
    img: 'assets/storie/01.webp',
    trama: "Tony Stark, inventore geniale e fornitore di armi, viene ferito da una trappola esplosiva e catturato in Vietnam dal signore della guerra Wong-Chu. Con una scheggia vicina al cuore, costruisce in segreto un'armatura insieme al fisico prigioniero Yinsen, che si sacrifica per dargli il tempo di attivarla.",
    curiosita: [
      "Stan Lee si ispirò a Howard Hughes, aviatore miliardario e playboy, per l'aspetto e il carattere di Tony.",
      "Lee raccontava di aver voluto una sfida: rendere simpatico ai lettori degli anni '60 proprio un industriale delle armi.",
      "La prima armatura è grigia e massiccia: già nel numero successivo diventa dorata, per sembrare meno minacciosa. Il rosso e oro arriva solo con Tales of Suspense #48, disegnato da Steve Ditko."
    ],
    film: "Iron Man (2008) sposta la prigionia dal Vietnam all'Afghanistan ma tiene Yinsen, interpretato da Shaun Toub. È il film che ha aperto il Marvel Cinematic Universe."
  },
  {
    id: 's02', testata: 'Tales of Suspense', numero: '#91', titolo: 'Tales of Suspense #91',
    storia: 'The Uncanny Challenge of the Crusher!', anno: '1967', data: 'Luglio 1967',
    autori: 'Stan Lee, Gene Colan',
    img: 'assets/storie/02.webp',
    trama: "Iron Man affronta un avversario nuovo di zecca: il Crusher, alias El Profesor, di cui questo numero racconta debutto e origine.",
    curiosita: [
      "Tales of Suspense era un albo «diviso a metà»: dal 1964 ogni numero conteneva una storia di Iron Man e una di Capitan America.",
      "Nel 1968 la testata si sdoppiò: Iron Man ebbe la sua serie con un nuovo #1, mentre Capitan America ereditò la numerazione partendo dal #100.",
      "Gene Colan, quando iniziò a disegnare Iron Man nel 1965, firmava con lo pseudonimo «Adam Austin»."
    ],
    film: "Iron Man e Capitan America nello stesso albo: una convivenza (e una rivalità) che al cinema esploderà in Avengers e in Captain America: Civil War."
  },
  {
    id: 's03', testata: 'Iron Man', numero: '#54', titolo: 'Iron Man #54',
    storia: 'Sub-Mariner: Target for Death!', anno: '1973', data: 'Gennaio 1973',
    autori: 'Mike Friedrich, Bill Everett, George Tuska',
    img: 'assets/storie/03.webp',
    trama: "Uno scontro spettacolare tra Iron Man e Namor il Sub-Mariner, e il debutto di una donna misteriosa che si fa chiamare Madame MacEvil.",
    curiosita: [
      "Madame MacEvil è il primo travestimento di Moondragon, una delle telepati più potenti dell'universo Marvel.",
      "Bill Everett, co-autore del numero, era il creatore di Namor, nato nel 1939.",
      "Il numero successivo, Iron Man #55, fa debuttare un certo Thanos, creato da Jim Starlin."
    ],
    film: "Thanos, apparso per la prima volta proprio nel numero dopo questo, è il Titano che i film Marvel hanno portato fino ad Avengers: Infinity War ed Endgame."
  },
  {
    id: 's04', testata: 'Iron Man', numero: '#128', titolo: 'Iron Man #128',
    storia: 'Demon in a Bottle', anno: '1979', data: 'Novembre 1979',
    autori: 'David Michelinie, Bob Layton, John Romita Jr.',
    img: 'assets/storie/04.webp',
    trama: "Il capitolo finale della saga «Demon in a Bottle» (#120–128): Tony tocca il fondo con l'alcol, rischia di perdere azienda, amici e armatura, e trova la forza di smettere anche grazie a Bethany Cabe.",
    curiosita: [
      "Per molti critici è la storia di Iron Man per eccellenza.",
      "Fu tra le prime storie di supereroi a raccontare apertamente la dipendenza dall'alcol del protagonista.",
      "Il nome della saga viene proprio dal titolo di questo numero."
    ],
    film: "In Iron Man 2 (2010) la festa di compleanno con Tony ubriaco dentro l'armatura è un omaggio a questa saga, che però non è mai stata adattata davvero."
  },
  {
    id: 's05', testata: 'Iron Man', numero: '#215', titolo: 'Iron Man #215',
    storia: 'The Shattered Sky', anno: '1987', data: 'Febbraio 1987',
    autori: 'David Michelinie, Mark D. Bright, Bob Layton',
    img: 'assets/storie/05.webp',
    trama: "L'A.I.M. vuole vendetta: una squadra suicida dirotta lo shuttle di Tony e Rhodey e sabota la nuova stazione spaziale della Stark.",
    curiosita: [
      "Segna il ritorno di Michelinie e Layton sulla serie dopo cinque anni passati su altre testate.",
      "Apre il prologo (#215–224) che porterà dritto ad Armor Wars.",
      "Tony indossa l'armatura «Centurion», introdotta nel numero 200."
    ],
    film: "Tony e Rhodey insieme in armatura: al cinema diventano Iron Man e War Machine, con Terrence Howard e poi Don Cheadle nei panni di Rhodey."
  },
  {
    id: 's06', testata: 'Iron Man', numero: '#216', titolo: 'Iron Man #216',
    storia: 'Requiescat… and Revenge!', anno: '1987', data: 'Marzo 1987',
    autori: 'David Michelinie, Mark D. Bright, Bob Layton',
    img: 'assets/storie/06.webp',
    trama: "La battaglia finale contro l'A.I.M. Dietro il tradimento c'è Clytemnestra «Cly» Erwin, vecchia amica di Tony: lo incolpa della morte del fratello Morley, ucciso in un'esplosione. Per qualcuno, questa storia finirà con la morte.",
    curiosita: [
      "Cly Erwin muore proprio in questo numero: nel successivo è già citata come scomparsa.",
      "Muore anche Yorgon Tykkio, personaggio dal segreto mai svelato: si racconta che nemmeno Denny O'Neil, che l'aveva creato, ricordasse cosa avesse in mente.",
      "È il secondo e ultimo capitolo della storia con l'A.I.M. iniziata nel numero precedente."
    ],
    film: "L'A.I.M. (Advanced Idea Mechanics) arriva al cinema in Iron Man 3 (2013), come l'azienda di Aldrich Killian."
  },
  {
    id: 's07', testata: 'Iron Man', numero: '#232', titolo: 'Iron Man #232',
    storia: 'Intimate Enemies', anno: '1988', data: 'Luglio 1988',
    autori: 'David Michelinie, Barry Windsor-Smith, Bob Layton',
    img: 'assets/storie/07.webp',
    trama: "Epilogo di Armor Wars. Tony ha messo fuori uso tutte le armature costruite con la sua tecnologia rubata, ma ora è tormentato dagli incubi: la sua tecnologia scatena guerra e distruzione, e Rhodey gli mostra le vittime.",
    curiosita: [
      "In Armor Wars (#225–232) Tony scopre che Spymaster ha rubato i suoi progetti e li ha venduti a Justin Hammer.",
      "Barry Windsor-Smith, leggenda del Conan Marvel anni '70 e poi di Weapon X, firma testi, disegni e colori.",
      "È uno dei numeri più visionari e «d'autore» della serie classica."
    ],
    film: "Justin Hammer è il rivale di Tony in Iron Man 2 (Sam Rockwell). Marvel Studios ha annunciato un Armor Wars con Don Cheadle, prima come serie e poi come film."
  },
  {
    id: 's08', testata: 'Iron Man', numero: '#262', titolo: 'Iron Man #262',
    storia: 'Armor Wars II, parte 5: The Enemy Within', anno: '1990', data: 'Novembre 1990',
    autori: 'John Byrne',
    img: 'assets/storie/08.webp',
    trama: "Quinto dei nove capitoli di Armor Wars II (#258–266): la tecnologia di Tony gli si ritorce contro di nuovo, stavolta dall'interno. Sullo sfondo si muovono il Mandarino e il drago Fin Fang Foom.",
    curiosita: [
      "John Byrne arrivò su Iron Man dopo aver rilanciato Superman per la DC nel 1986.",
      "Le trame del Mandarino e di Fin Fang Foom esplodono più avanti nella «Dragon Seed Saga» (#272–275).",
      "Fin Fang Foom è un drago alieno nato nel 1961, in Strange Tales #89, disegnato da Jack Kirby."
    ],
    film: "Il Mandarino arriva al cinema due volte: quello «finto» di Ben Kingsley in Iron Man 3 e quello vero di Tony Leung in Shang-Chi (2021)."
  },
  {
    id: 's09', testata: 'Iron Man', numero: 'vol. 2 #1', titolo: 'Iron Man (1996) #1',
    storia: 'Heart of the Matter!', anno: '1996', data: 'Novembre 1996',
    autori: 'Scott Lobdell, Jim Lee, Whilce Portacio',
    img: 'assets/storie/09.webp',
    trama: "Heroes Reborn: dopo la battaglia contro Onslaught, Iron Man rinasce in un universo parallelo con un'origine riscritta per gli anni '90. Ospite d'onore: Hulk.",
    curiosita: [
      "Marvel affidò Iron Man, Avengers, Fantastici Quattro e Capitan America a Jim Lee e Rob Liefeld, due fondatori di Image Comics che l'avevano lasciata nel 1992.",
      "Il progetto si chiuse dopo circa un anno (13 numeri): gli eroi tornarono a casa con «Heroes Return».",
      "Il prezzo di copertina era di 2,95 dollari, e ne esiste anche una versione variant."
    ],
    film: null
  },
  {
    id: 's10', testata: 'Iron Man', numero: 'vol. 3 #50', titolo: 'Iron Man (1998) #50',
    storia: 'Il passato di un mercante d\u2019armi', anno: '2002', data: 'Marzo 2002',
    autori: 'Mike Grell (testi), Ryan e Parsons (disegni) · copertina di Greg Horn',
    img: 'assets/storie/10.webp',
    trama: "Tony fa i conti con il suo passato di costruttore e venditore di armi. Come Iron Man, può davvero rimediare a ciò che ha creato?",
    curiosita: [
      "È il numero 50 del volume 3, la serie ripartita nel 1998 con il ritorno degli eroi da Heroes Reborn.",
      "Il passato da mercante d'armi è un tema che la serie affronta a ondate fin dagli anni '70.",
      "Mike Grell è famoso soprattutto per Green Arrow: The Longbow Hunters (1987)."
    ],
    film: "In Iron Man (2008) Tony annuncia in conferenza stampa che la Stark Industries smetterà di produrre armi: la stessa crisi di coscienza di questo numero."
  },
  {
    id: 's11', testata: 'Civil War', numero: 'The Confession #1', titolo: 'Civil War: The Confession #1',
    storia: 'The Confession', anno: '2007', data: 'Maggio 2007',
    autori: 'Brian Michael Bendis, Alex Maleev',
    img: 'assets/storie/11.webp',
    trama: "Dopo la guerra civile tra supereroi, Tony parla con Capitan America due volte: prima nella sua cella, poi davanti al suo corpo. È una confessione: ne è valsa la pena?",
    curiosita: [
      "Si colloca tra la resa di Cap in Civil War #7 e la sua morte apparente in Captain America #25.",
      "È fatto quasi solo di dialoghi, eppure fu tra i fumetti più venduti del mese.",
      "Bendis e Maleev erano già una coppia celebre per il loro lungo ciclo su Daredevil."
    ],
    film: "Captain America: Civil War (2016) porta al cinema lo scontro tra Tony e Steve, anche se con motivi e finale diversi."
  },
  {
    id: 's12', testata: 'Invincible Iron Man', numero: '#500.1', titolo: 'Invincible Iron Man #500.1',
    storia: 'Una riunione degli Alcolisti Anonimi', anno: '2011', data: '2011',
    autori: 'Matt Fraction, Salvador Larroca',
    img: 'assets/storie/12.webp',
    trama: "Tony partecipa a una riunione degli Alcolisti Anonimi e racconta tutta la sua vita, senza mai dire di essere Iron Man.",
    curiosita: [
      "È il primo dei numeri «.1» di Marvel, pensati come porta d'ingresso per chi non ha mai letto la serie.",
      "Larroca disegna il presente nel suo stile e i flashback in uno stile volutamente più classico.",
      "Il ciclo di Fraction e Larroca, partito nel 2008, vinse nel 2009 l'Eisner Award come migliore nuova serie."
    ],
    film: "La serie Invincible Iron Man di Fraction e Larroca debuttò nel 2008, lo stesso anno del primo film con Robert Downey Jr."
  },
  {
    id: 's13', testata: 'Invincible Iron Man', numero: 'vol. 3 #1', titolo: 'Invincible Iron Man (2015) #1',
    storia: 'Nuova armatura, vecchi nemici', anno: '2015', data: 'Ottobre 2015',
    autori: 'Brian Michael Bendis, David Marquez',
    img: 'assets/storie/13.webp',
    trama: "Dopo Secret Wars Tony riparte da zero: un'armatura nuova, la Model Prime, che sta in un bracciale, un appuntamento con la biofisica Amara Perera e poi la Latveria, dove il castello del Dottor Destino è in rovina.",
    curiosita: [
      "La Model Prime si adatta a ogni situazione e si ripone in un bracciale al polso di Tony.",
      "FRIDAY, la nuova IA di Tony, gli ricorda che l'armatura va ricaricata e che ha un appuntamento tra un'ora.",
      "In questo ciclo Victor von Doom ricompare con il volto guarito: è l'inizio della strada che lo porterà a indossare l'armatura di Iron Man."
    ],
    film: "FRIDAY è anche nei film, da Avengers: Age of Ultron. E Robert Downey Jr. torna nell'MCU proprio come Dottor Destino in Avengers: Doomsday (2026)."
  },
  {
    id: 's14', testata: 'Invincible Iron Man', numero: '#593', titolo: 'Invincible Iron Man #593',
    storia: 'The Search for Tony Stark, parte 1', anno: '2017', data: 'Ottobre 2017',
    autori: 'Brian Michael Bendis, Stefano Caselli',
    img: 'assets/storie/14.webp',
    trama: "Tony Stark è scomparso. Amici, nemici e figure dal suo passato e dal suo futuro si mettono sulle sue tracce per ritrovarlo.",
    curiosita: [
      "Con l'iniziativa Marvel Legacy la serie recupera la numerazione storica: ecco perché si passa a #593.",
      "La copertina è di Adi Granov, che fece da concept designer per le armature del film Iron Man (2008).",
      "Alla domanda se Tony sarebbe tornato, Bendis rispose più o meno così: «Sì. Ma in che forma? E con quale armatura?»."
    ],
    film: "Riri Williams, che in questo periodo porta l'eredità di Tony, è la protagonista della serie Ironheart (2025) su Disney+."
  },
  {
    id: 's15', testata: 'Tony Stark: Iron Man', numero: '#1', titolo: 'Tony Stark: Iron Man #1',
    storia: 'Self-Made Man, parte 1', anno: '2018', data: 'Giugno 2018',
    autori: 'Dan Slott, Valerio Schiti',
    img: 'assets/storie/15.webp',
    trama: "Tony torna al centro della scena: rilancia l'azienda, si circonda di Jocasta e Machine Man e lavora a eScape, un mondo in realtà virtuale.",
    curiosita: [
      "Dan Slott arrivava da circa dieci anni passati a scrivere Amazing Spider-Man.",
      "Valerio Schiti, il disegnatore, è italiano.",
      "eScape avrà conseguenze pesanti: Jocasta lo usa per immaginarsi umana, e la storia porterà fino a Iron Man 2020."
    ],
    film: null
  }
];

/* Immagini extra per l'intro, oltre alle copertine dei numeri (es. 'assets/storie/extra-1.webp') */
const INTRO_EXTRA = [];

/* La tab "Stampa 3D" è momentaneamente sostituita da "Archivio": metti true per riattivarla */
const TAB_STAMPA_ATTIVA = false;

/* Percorso del file STL del segnalibro (da generare con OpenSCAD, vedi README) */
const STL_PATH = 'assets/segnalibro_marco.stl';

/* Chiavi di storage */
const KEY_INTRO = 'intro_vista';      // sessionStorage: intro già vista in questa sessione
const KEY_UNLOCKED = 'unlocked';      // localStorage: "true" se il terminale è stato superato
const KEY_READING = 'reading_v1';     // localStorage: progressi di lettura

/* Tempi dell'intro (ms). Durata totale = leaveAt + fade ≈ 4.8 s
   (più lunga dei 3.8 s iniziali, per avvicinarsi ai riferimenti "flip-book") */
const INTRO_TIMING = {
  flipEvery: 85,       // cambio pagina durante lo sfoglio veloce
  flipEveryLate: 150,  // cambio pagina (più lento) dietro al titolo
  titleAt: 2300,       // il titolo entra da 2× a 1×
  fillAt: 2900,        // il box si riempie di rosso e le lettere diventano piene
  leaveAt: 4350,       // inizio dissolvenza verso il terminale
  fade: 450,
  reducedHold: 1100    // versione statica: 1.1 s + 0.4 s di fade ≈ 1.5 s
};
const INTRO_PAGES = 12; // pagine a fumetto pre-generate (girano in ciclo)

/* =====================================================================
   UTILITÀ
   ===================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* Crea un elemento con attributi e figli: h('p', { class: 'x' }, 'testo') */
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === false || value == null) continue;
    if (key === 'class') el.className = value;
    else if (key === 'text') el.textContent = value;
    else if (key === 'html') el.innerHTML = value; // usato solo per SVG statici interni
    else if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children) {
    if (child != null) el.append(child);
  }
  return el;
}

/* Storage "sicuro": try/catch ovunque, con copia in memoria come ripiego
   (es. Safari in navigazione privata o storage disabilitato). */
const storage = (() => {
  const memory = { session: new Map(), local: new Map() };
  const area = (name) => (name === 'session' ? window.sessionStorage : window.localStorage);
  return {
    get(name, key) {
      try {
        const value = area(name).getItem(key);
        if (value !== null) return value;
      } catch (e) { /* storage non disponibile */ }
      return memory[name].has(key) ? memory[name].get(key) : null;
    },
    set(name, key, value) {
      memory[name].set(key, String(value));
      try { area(name).setItem(key, String(value)); } catch (e) { /* resta in memoria */ }
    },
    remove(name, key) {
      memory[name].delete(key);
      try { area(name).removeItem(key); } catch (e) { /* niente da fare */ }
    }
  };
})();

/* Normalizza una risposta: trim, minuscolo, senza accenti né punteggiatura, spazi singoli */
function normalizza(testo) {
  return String(testo)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')       // accenti
    .toLowerCase()
    .replace(/['’`]/g, ' ')                 // apostrofi → spazio ("l'arc" → "l arc")
    .replace(/[^\p{L}\p{N}\s]/gu, '')       // altra punteggiatura (#, ., -, …)
    .replace(/\s+/g, ' ')
    .trim();
}

/* Confronto tollerante, dopo la normalizzazione:
   1) uguale a una variante (anche ignorando gli spazi: "J. A. R. V. I. S." = "jarvis");
   2) oppure contiene la variante come sequenza di parole intere ("è dottor destino"). */
function rispostaCorretta(input, varianti) {
  const a = normalizza(input);
  if (!a) return false;
  const compatta = (s) => s.replace(/\s/g, '');
  return varianti.some((variante) => {
    const v = normalizza(variante);
    if (!v) return false;
    return a === v || compatta(a) === compatta(v) || ` ${a} `.includes(` ${v} `);
  });
}

/* SVG del reattore (stesso disegno originale del segnalibro 3D):
   anello esterno, 12 celle a cornice, anello con prese d'aria, nucleo con 3 razze. */
function reactorSvg(label = 'Reattore', segments = 12) {
  const c = 100;
  const pt = (r, deg) => {
    const rad = (deg - 90) * Math.PI / 180;
    return `${(c + r * Math.cos(rad)).toFixed(2)} ${(c + r * Math.sin(rad)).toFixed(2)}`;
  };
  const step = 360 / segments;
  const cell = (rOut, rIn, a0, a1) =>
    `M${pt(rOut, a0)} A${rOut} ${rOut} 0 0 1 ${pt(rOut, a1)} L${pt(rIn, a1)} A${rIn} ${rIn} 0 0 0 ${pt(rIn, a0)} Z`;
  let cells = '';
  let vents = '';
  for (let i = 0; i < segments; i++) {
    cells += `<path class="r-seg" d="${cell(78, 50, i * step + 3, (i + 1) * step - 3)}"/>`;
    const [x, y] = pt(36, (i + 0.5) * step).split(' ');
    vents += `<circle class="r-vent" cx="${x}" cy="${y}" r="3.6"/>`;
  }
  let spokes = '';
  for (let i = 0; i < 3; i++) {
    spokes += `<path class="r-spoke" d="M${pt(11, i * 120)} L${pt(28, i * 120)}"/>`;
  }
  const aria = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="reactor" viewBox="0 0 200 200" ${aria}>
    <circle class="r-outer" cx="100" cy="100" r="92"/>
    <circle class="r-groove" cx="100" cy="100" r="85"/>
    <g>${cells}</g>
    <circle class="r-inner" cx="100" cy="100" r="36" stroke-width="16"/>
    <g>${vents}</g>
    <g>${spokes}</g>
    <circle class="r-core-ring" cx="100" cy="100" r="19"/>
    <circle class="r-core" cx="100" cy="100" r="10"/>
  </svg>`;
}

/* Precarica le immagini dell'intro; risolve con quelle caricate (max ~1 s di attesa) */
function preloadImages(list, timeout = 1000) {
  if (!list.length) return Promise.resolve([]);
  return new Promise((resolve) => {
    const loaded = [];
    let pending = list.length;
    const done = () => resolve(loaded.slice());
    const timer = setTimeout(done, timeout);
    const settle = () => { if (--pending === 0) { clearTimeout(timer); done(); } };
    for (const src of list) {
      const img = new Image();
      img.decoding = 'async';
      img.alt = '';
      img.onload = () => { loaded.push(img); settle(); };
      img.onerror = settle;
      img.src = src;
    }
  });
}
/* Intro: le immagini dei numeri (in ordine) + eventuali extra; INTRO_IMAGES ha la precedenza se è un elenco */
const introImagesReady = preloadImages(Array.isArray(INTRO_IMAGES)
  ? INTRO_IMAGES
  : [...STORIES.map((s) => s.img).filter(Boolean), ...INTRO_EXTRA]);

/* =====================================================================
   NAVIGAZIONE TRA LE FASI
   ===================================================================== */
const views = {
  terminal: $('#terminal'),
  dashboard: $('#dashboard')
};

function showView(name) {
  for (const [key, el] of Object.entries(views)) el.hidden = key !== name;
  window.scrollTo(0, 0);
}

/* Dopo l'intro: dashboard se già sbloccato, altrimenti terminale */
function afterIntro() {
  if (storage.get('local', KEY_UNLOCKED) === 'true') Dashboard.show();
  else Terminal.start();
}

/* =====================================================================
   FASE 1 · INTRO "flip-book"
   Pagine a fumetto generate in CSS (nessuna immagine esterna) che sfogliano
   velocissime mentre la scena arretra; poi il titolo entra da 2× a 1×.
   ===================================================================== */
const Intro = (() => {
  const root = $('#intro');
  const book = $('#intro-book');
  const titleText = $('#intro-title-text');
  const subText = $('#intro-sub');
  let timers = [];
  let rafId = 0;
  let lastFlip = 0;
  let flipEvery = INTRO_TIMING.flipEvery;
  let pageIndex = 0;
  let running = false;
  let onDone = null;

  /* Impaginazioni possibili: aree della griglia 6×6 (colonna, riga, larghezza, altezza) */
  const LAYOUTS = [
    [[1, 1, 6, 2], [1, 3, 3, 2], [4, 3, 3, 2], [1, 5, 6, 2]],
    [[1, 1, 4, 3], [5, 1, 2, 3], [1, 4, 2, 3], [3, 4, 4, 3]],
    [[1, 1, 3, 6], [4, 1, 3, 3], [4, 4, 3, 3]],
    [[1, 1, 6, 3], [1, 4, 2, 3], [3, 4, 2, 3], [5, 4, 2, 3]],
    [[1, 1, 2, 2], [3, 1, 4, 2], [1, 3, 6, 2], [1, 5, 4, 2], [5, 5, 2, 2]]
  ];
  const INKS = ['#e23636', '#f2c230', '#2a8fd6', '#0d0d0f', '#b91c1c', '#d4af37'];
  const SFX = ['KRAK!', 'ZAP!', 'BOOM', 'WHAM!', 'FZZT', 'CLANG!'];
  const KINDS = ['dots', 'burst', 'hatch', 'word', 'reactor', 'flat', 'dots', 'word'];

  /* Contenuto di una vignetta: retino, linee cinetiche, tratteggio, parole o reattore */
  function panelContent(panel) {
    const kind = randomItem(KINDS);
    const ink = randomItem(INKS);
    const ink2 = randomItem(INKS.filter((c) => c !== ink));
    panel.classList.add(`p-${kind}`);
    panel.style.setProperty('--ink', ink);
    panel.style.setProperty('--ink2', ink2);
    panel.style.setProperty('--ox', `${Math.round(Math.random() * 100)}%`);
    panel.style.setProperty('--oy', `${Math.round(Math.random() * 100)}%`);
    if (kind === 'word') {
      const word = Math.random() < 0.6 ? INTRO_FLASH_WORDS[pageIndex++ % INTRO_FLASH_WORDS.length] : randomItem(SFX);
      panel.append(h('span', { class: 'p-text', text: word }));
      panel.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 16)}deg`);
    } else if (kind === 'reactor') {
      panel.append(h('span', { class: 'p-reactor', html: reactorSvg('', 12) }));
    }
  }

  function buildPage() {
    const page = h('div', { class: 'page' });
    for (const [c, r, w, hgt] of randomItem(LAYOUTS)) {
      const panel = h('div', { class: 'panel-c' });
      panel.style.gridArea = `${r} / ${c} / span ${hgt} / span ${w}`;
      panelContent(panel);
      page.append(panel);
    }
    return page;
  }

  /* Pagina da immagine: tavola intera (contain) sopra la stessa immagine ingrandita e scurita,
     così sul telefono verticale non si perde metà disegno */
  function imagePage(img) {
    const page = h('div', { class: 'page page-img' }, img.cloneNode());
    page.style.setProperty('--src', `url("${img.src}")`);
    return page;
  }

  /* Pre-genera le pagine una volta: durante l'animazione si cambiano solo classi.
     Con 6+ immagini usa solo quelle; altrimenti le mescola a pagine disegnate. */
  function buildBook(images) {
    book.textContent = '';
    pageIndex = 0;
    let pages = images.map(imagePage);
    if (images.length < 6) {
      while (pages.length < INTRO_PAGES) pages.push(buildPage());
      pages = pages.sort(() => Math.random() - 0.5);
    }
    while (pages.length < 8) pages = pages.concat(images.map(imagePage)); // ciclo abbastanza lungo
    book.append(...pages);
  }

  let current = 0;
  function flip() {
    const pages = book.children;
    const prev = pages[current];
    current = (current + 1) % pages.length;
    const next = pages[current];
    for (const p of pages) p.classList.remove('is-under', 'is-in');
    prev.classList.add('is-under');
    void next.offsetWidth; // riavvia l'animazione di girata pagina
    next.classList.add('is-in');
  }

  function loop(ts) {
    if (ts - lastFlip >= flipEvery) {
      flip();
      lastFlip = ts;
    }
    rafId = requestAnimationFrame(loop);
  }

  function stopLoop() {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function clearAll() {
    timers.forEach(clearTimeout);
    timers = [];
    stopLoop();
    root.removeEventListener('click', skip);
    document.removeEventListener('keydown', onKey);
  }

  function onKey(e) {
    if (e.key === 'Escape') skip();
  }

  function skip() { finish(true); }

  /* Fine (naturale o per salto): ripulisce tutto, mostra la fase successiva sotto
     e dissolve l'overlay sopra di essa */
  function finish(skipped = false) {
    if (!running) return;
    running = false;
    clearAll();
    storage.set('session', KEY_INTRO, '1');
    root.classList.toggle('is-skipping', skipped);
    root.classList.add('is-leaving');
    document.documentElement.classList.remove('no-scroll');
    if (onDone) onDone();
    const fade = skipped ? 250 : INTRO_TIMING.fade;
    setTimeout(() => {
      if (running) return; // l'intro è stata rilanciata nel frattempo
      root.hidden = true;
      root.className = 'intro';
      book.textContent = '';
    }, fade + 30);
  }

  function at(ms, fn) {
    timers.push(setTimeout(fn, ms));
  }

  function start(done) {
    clearAll();
    onDone = done;
    running = true;
    lastFlip = 0;
    current = 0;
    flipEvery = INTRO_TIMING.flipEvery;
    titleText.textContent = INTRO_TITLE;
    subText.textContent = INTRO_SUBTITLE;
    root.style.setProperty('--intro-total', `${INTRO_TIMING.leaveAt}ms`);
    root.className = 'intro';
    root.hidden = false;
    document.documentElement.classList.add('no-scroll');
    root.addEventListener('click', skip);
    document.addEventListener('keydown', onKey);

    if (prefersReducedMotion()) {
      // Versione statica: solo il titolo con dissolvenza (~1.5 s in tutto)
      root.classList.add('phase-title', 'phase-fill');
      at(INTRO_TIMING.reducedHold, () => finish(false));
      return;
    }

    // Attende le eventuali immagini (al massimo ~1 s), poi parte la sequenza
    const fontReady = document.fonts && document.fonts.load
      ? Promise.race([document.fonts.load('1em "Bebas Neue"'), new Promise((r) => setTimeout(r, 700))])
      : Promise.resolve();
    Promise.all([introImagesReady, fontReady]).then(([images]) => {
      if (!running) return; // saltata nel frattempo
      buildBook(images);
      book.firstChild.classList.add('is-in');
      root.classList.add('phase-flip');
      rafId = requestAnimationFrame(loop);
      at(INTRO_TIMING.titleAt, () => {
        root.classList.add('phase-title');
        flipEvery = INTRO_TIMING.flipEveryLate; // le pagine rallentano dietro al titolo
      });
      at(INTRO_TIMING.fillAt, () => root.classList.add('phase-fill'));
      at(INTRO_TIMING.leaveAt, () => finish(false));
    });
  }

  return { start };
})();

/* =====================================================================
   FASE 2 · TERMINALE J.A.R.V.I.S.
   ===================================================================== */
const Terminal = (() => {
  const el = {
    root: $('#terminal'),
    log: $('#jv-log'),
    orb: $('#jv-orb'),
    status: $('#jv-status'),
    counter: $('#q-counter'),
    steps: $('#q-steps'),
    form: $('#q-form'),
    field: $('#jv-field'),
    input: $('#q-input'),
    submit: $('#q-submit'),
    granted: $('#access-granted')
  };
  const GREETING = [
    'Protocollo attivo. Verifica conoscenza richiesta per accedere all\'archivio.',
    `${QUESTIONS.length} domande, tre livelli. Nessun limite di tentativi: prenda pure il tempo che le serve, signore.`
  ];

  let index = 0;
  let errors = 0;
  let lastError = -1;
  let busy = true;       // true mentre J.A.R.V.I.S. "parla" (niente invii)
  let typing = null;     // macchina da scrivere in corso
  let timers = [];
  let runId = 0;         // invalida le sequenze asincrone dopo un reset

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const sleep = (ms) => new Promise((resolve) => later(resolve, prefersReducedMotion() ? 0 : ms));

  function scrollToEnd() {
    el.log.scrollTo({ top: el.log.scrollHeight, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  function setStatus(text) { el.status.textContent = text; }
  function setSpeaking(on) { el.orb.classList.toggle('is-speaking', on); }

  function setInputEnabled(on) {
    el.input.disabled = !on;
    el.submit.disabled = !on;
    busy = !on;
  }

  /* Effetto macchina da scrivere; un tocco sulla chat lo completa subito */
  function typeText(target, text, speed) {
    completeTyping();
    return new Promise((resolve) => {
      if (prefersReducedMotion() || speed <= 0) {
        target.textContent = text;
        resolve();
        return;
      }
      let i = 0;
      target.textContent = '';
      const id = setInterval(() => {
        i += 1;
        target.textContent = text.slice(0, i);
        if (i % 6 === 0) el.log.scrollTop = el.log.scrollHeight;
        if (i >= text.length) typing.complete();
      }, speed);
      typing = {
        complete() {
          clearInterval(id);
          target.textContent = text;
          typing = null;
          resolve();
        }
      };
    });
  }

  function completeTyping() {
    if (typing) typing.complete();
  }

  /* --- Messaggi della chat --- */
  function addMessage(kind, { text = '', chip = '' } = {}) {
    const body = h('p', { class: 'msg-text', text });
    const msg = h('li', { class: `msg msg-${kind}` }, chip ? h('span', { class: 'msg-chip', text: chip }) : null, body);
    el.log.append(msg);
    scrollToEnd();
    return { msg, body };
  }

  /* J.A.R.V.I.S. "pensa" (tre puntini), poi scrive. Restituisce false se nel frattempo c'è stato un reset. */
  async function say(text, { chip = '', think = 550, speed = 16 } = {}) {
    const id = runId;
    const { msg, body } = addMessage('jarvis', { chip });
    msg.classList.add('is-thinking');
    body.append(h('span', { class: 'dots', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')));
    setSpeaking(true);
    await sleep(think);
    if (id !== runId) return false;
    msg.classList.remove('is-thinking');
    await typeText(body, text, speed);
    setSpeaking(false);
    scrollToEnd();
    return id === runId;
  }

  function addHint(text) {
    addMessage('hint', { chip: 'Suggerimento', text });
  }

  /* Segmenti di avanzamento: completati, corrente, da fare (uno per domanda) */
  function buildSteps() {
    el.steps.replaceChildren(...QUESTIONS.map(() => h('span')));
  }

  function renderSteps(current, currentDone) {
    [...el.steps.children].forEach((seg, n) => {
      seg.className = n < current || (n === current && currentDone) ? 'is-done' : n === current ? 'is-current' : '';
    });
  }

  function reset() {
    runId += 1;
    completeTyping();
    timers.forEach(clearTimeout);
    timers = [];
    index = 0;
    errors = 0;
    el.log.textContent = '';
    el.granted.hidden = true;
    el.input.value = '';
    setInputEnabled(false);
    setSpeaking(false);
  }

  async function start() {
    reset();
    showView('terminal');
    buildSteps();
    renderSteps(-1, false);
    el.counter.textContent = `0/${QUESTIONS.length}`;
    setStatus('Online · verifica identità');
    for (const line of GREETING) {
      if (!(await say(line, { think: 500 }))) return;
    }
    askQuestion(0);
  }

  async function askQuestion(i) {
    index = i;
    errors = 0;
    const q = QUESTIONS[i];
    el.counter.textContent = `Domanda ${i + 1}/${QUESTIONS.length}`;
    renderSteps(i, false);
    setStatus(`In ascolto · livello ${q.livello.toLowerCase()}`);
    const ok = await say(q.domanda, { chip: `Livello: ${q.livello}`, think: 650, speed: 14 });
    if (!ok) return;
    setInputEnabled(true);
    focusInput();
  }

  /* Sul touch il focus automatico apre e chiude la tastiera a ogni domanda: lo diamo solo
     se l'utente sta già scrivendo (tastiera aperta) o se c'è un mouse */
  function focusInput() {
    const touch = window.matchMedia('(hover: none)').matches;
    if (!touch || document.activeElement === el.input || el.input.dataset.used === '1') {
      el.input.focus({ preventScroll: true });
    }
  }

  function shake() {
    el.field.classList.remove('is-error');
    void el.field.offsetWidth; // riavvia l'animazione
    el.field.classList.add('is-error');
  }

  function nextErrorLine() {
    let n;
    do { n = Math.floor(Math.random() * JARVIS_ERRORI.length); } while (n === lastError && JARVIS_ERRORI.length > 1);
    lastError = n;
    return JARVIS_ERRORI[n];
  }

  async function wrongAnswer(bubble) {
    setInputEnabled(false);
    errors += 1;
    bubble.msg.classList.add('is-wrong');
    shake();
    setStatus(`Tentativi: ${errors}`);
    if (!(await say(nextErrorLine(), { think: 400 }))) return;
    const hint = QUESTIONS[index].hint;
    if (errors === 1 && hint) addHint(hint); // l'hint compare dopo il primo errore
    setInputEnabled(true);
    focusInput();
  }

  async function rightAnswer(bubble) {
    setInputEnabled(false);
    bubble.msg.classList.add('is-right');
    renderSteps(index, true);
    setStatus('Verificato');
    if (!(await say(randomItem(JARVIS_OK), { think: 350 }))) return;
    if (index + 1 < QUESTIONS.length) {
      await sleep(350);
      askQuestion(index + 1);
    } else {
      later(grantAccess, 600);
    }
  }

  /* "ACCESSO CONCESSO" per ~1 s, poi dashboard */
  function grantAccess() {
    storage.set('local', KEY_UNLOCKED, 'true');
    el.counter.textContent = `${QUESTIONS.length}/${QUESTIONS.length}`;
    el.granted.hidden = false;
    later(() => {
      el.granted.hidden = true;
      Dashboard.show();
    }, 1100);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (busy || typing) return;
    const value = el.input.value.trim();
    if (!normalizza(value)) {
      shake();
      return;
    }
    el.input.value = '';
    el.input.dataset.used = '1'; // da qui in poi la tastiera resta aperta tra una domanda e l'altra
    const bubble = addMessage('user', { text: value });
    if (rispostaCorretta(value, QUESTIONS[index].risposte)) rightAnswer(bubble);
    else wrongAnswer(bubble);
  }

  /* Tastiera su mobile: la chat usa l'altezza davvero visibile (visualViewport),
     così intestazione e campo di risposta restano sempre a schermo */
  function trackViewport() {
    const vv = window.visualViewport;
    if (!vv) return;
    const update = () => {
      document.documentElement.style.setProperty('--vvh', `${Math.round(vv.height)}px`);
      if (!views.terminal.hidden) {
        window.scrollTo(0, 0); // iOS sposta la pagina quando apre la tastiera: la riportiamo su
        el.log.scrollTop = el.log.scrollHeight;
      }
    };
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    update();
  }
  trackViewport();

  el.form.addEventListener('submit', onSubmit);
  el.field.addEventListener('animationend', () => el.field.classList.remove('is-error'));
  // Tocco sulla chat = completa la scrittura in corso
  el.log.addEventListener('pointerdown', () => completeTyping());
  document.addEventListener('keydown', (e) => {
    if (typing && !views.terminal.hidden && document.activeElement !== el.input && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      completeTyping();
    }
  });

  return { start, reset };
})();

/* =====================================================================
   FASE 3 · DASHBOARD
   ===================================================================== */
const Dashboard = (() => {
  // "lettura" è la tab Archivio (numeri + diario). Stampa 3D solo se TAB_STAMPA_ATTIVA è true
  const TABS = ['messaggio', 'lettura', ...(TAB_STAMPA_ATTIVA ? ['stampa'] : [])];
  let initialized = false;

  function show() {
    if (!initialized) init();
    showView('dashboard');
    selectTab(tabFromHash(), { updateHash: false });
  }

  function init() {
    initialized = true;
    $('#brand-mark').innerHTML = reactorSvg('', 12);
    renderLetter();
    Reading.init();
    Home.init();
    if (TAB_STAMPA_ATTIVA) Print.init();
    else { $('#tab-stampa').remove(); $('#panel-stampa').remove(); }
    initTabs();
    initHeader();
    $('#replay-intro').addEventListener('click', () => {
      storage.remove('session', KEY_INTRO);
      Intro.start(afterIntro);
    });
    $('#relock').addEventListener('click', () => {
      storage.set('local', KEY_UNLOCKED, 'false');
      Terminal.start();
    });
  }

  function renderLetter() {
    $('#letter-date').textContent = LETTERA.data;
    $('#letter-body').textContent = LETTERA.testo.trim();
    $('#letter-sign').textContent = LETTERA.firma;
    const voucher = $('#voucher');
    if (BUONO && BUONO.attivo) {
      $('#voucher-title').textContent = BUONO.titolo;
      $('#voucher-text').textContent = BUONO.testo;
      voucher.hidden = false;
    } else {
      voucher.hidden = true;
    }
  }

  /* --- Tab accessibili (pattern WAI-ARIA: frecce, Home, Fine) --- */
  function tabFromHash() {
    let name = location.hash.replace('#', '');
    if (name === 'archivio') name = 'lettura'; // vecchi link alla tab Archivio
    return TABS.includes(name) ? name : TABS[0];
  }

  /* Ogni tab ricorda il proprio punto di scroll; ritoccare la tab attiva riporta in cima */
  const scrollMemory = {};
  let activeTab = null;

  function selectTab(name, { focus = false, updateHash = true } = {}) {
    if (name === activeTab && !updateHash) return;
    if (name === activeTab) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return;
    }
    if (activeTab) scrollMemory[activeTab] = window.scrollY;
    activeTab = name;
    for (const tabName of TABS) {
      const tab = $(`#tab-${tabName}`);
      const panel = $(`#panel-${tabName}`);
      const active = tabName === name;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panel.hidden = !active;
      if (active && focus) tab.focus();
    }
    // replaceState: aggiorna l'hash senza salti di scroll né voci di cronologia
    if (updateHash && location.hash !== `#${name}`) history.replaceState(null, '', `#${name}`);
    window.scrollTo(0, scrollMemory[name] || 0);
    updateHeadTitle();
  }

  /* Intestazione compatta: quando il titolo grande della sezione esce dallo schermo,
     il suo nome compare piccolo nella barra in alto (come nelle app iOS) */
  function updateHeadTitle() {
    const head = $('#dash-head');
    const panel = activeTab && $(`#panel-${activeTab}`);
    const title = panel && panel.querySelector('.section-head h2');
    if (!title) return;
    const limit = head.getBoundingClientRect().bottom;
    const hidden = title.getBoundingClientRect().bottom < limit;
    $('#dash-head-title').textContent = title.textContent;
    head.classList.toggle('is-scrolled', hidden);
  }

  function initHeader() {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking || views.dashboard.hidden) return;
      ticking = true;
      requestAnimationFrame(() => { updateHeadTitle(); ticking = false; });
    }, { passive: true });
  }

  function initTabs() {
    const tablist = $('.tablist');
    tablist.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab) selectTab(tab.dataset.tab);
    });
    tablist.addEventListener('keydown', (e) => {
      const current = TABS.indexOf(document.activeElement.dataset.tab);
      if (current < 0) return;
      let next = null;
      if (e.key === 'ArrowRight') next = (current + 1) % TABS.length;
      if (e.key === 'ArrowLeft') next = (current - 1 + TABS.length) % TABS.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = TABS.length - 1;
      if (next !== null) {
        e.preventDefault();
        selectTab(TABS[next], { focus: true });
      }
    });
    window.addEventListener('hashchange', () => {
      if (!views.dashboard.hidden) selectTab(tabFromHash(), { updateHash: false });
    });
  }

  return { show };
})();

/* =====================================================================
   TAB 2 · READING COMPANION
   ===================================================================== */
const Reading = (() => {
  const STAR_PATH = 'M12 2.6l2.85 5.95 6.55.85-4.8 4.5 1.2 6.5L12 17.2l-5.8 3.2 1.2-6.5-4.8-4.5 6.55-.85z';
  let data = {};
  let filter = 'tutte';
  let current = -1;       // indice del numero aperto nel dossier
  let noteTimer = null;
  let typing = null;      // animazione "J.A.R.V.I.S. scrive" della trama
  const num = (i) => String(i + 1).padStart(2, '0');
  const dossier = $('#dossier');

  /* Porta qualunque oggetto alla forma attesa { s01:{letta,voto,nota}, ... } */
  function sanitize(raw) {
    const out = {};
    for (const s of STORIES) {
      const r = raw && typeof raw[s.id] === 'object' && raw[s.id] ? raw[s.id] : {};
      out[s.id] = {
        letta: r.letta === true,
        voto: Number.isInteger(r.voto) && r.voto >= 0 && r.voto <= 5 ? r.voto : 0,
        nota: typeof r.nota === 'string' ? r.nota.slice(0, 5000) : ''
      };
    }
    return out;
  }

  function load() {
    try {
      return sanitize(JSON.parse(storage.get('local', KEY_READING) || '{}'));
    } catch (e) {
      return sanitize({});
    }
  }

  function save() {
    try {
      storage.set('local', KEY_READING, JSON.stringify(data));
    } catch (e) { /* lo storage gestisce già il ripiego in memoria */ }
  }

  /* --- Riepilogo: indicatore circolare, conteggi, statistiche --- */
  function updateSummary() {
    const total = STORIES.length;
    const read = STORIES.filter((s) => data[s.id].letta).length;
    const pct = Math.round((read / total) * 100);
    $('#read-num').textContent = String(read);
    $('#read-total').textContent = `/ ${total} numeri letti`;
    $('#read-pct').textContent = `${pct}%`;
    $('#read-bar-fill').style.strokeDashoffset = String(100 - pct);
    const bar = $('#read-bar');
    bar.setAttribute('aria-valuemax', String(total));
    bar.setAttribute('aria-valuenow', String(read));
    bar.setAttribute('aria-valuetext', `${read} numeri letti su ${total}`);

    const votes = STORIES.map((s) => data[s.id].voto).filter((v) => v > 0);
    $('#stat-avg').textContent = votes.length
      ? `★ ${(votes.reduce((a, b) => a + b, 0) / votes.length).toFixed(1).replace('.', ',')}`
      : '—';
    let best = -1;
    STORIES.forEach((s, i) => { if (data[s.id].voto > (best < 0 ? 0 : data[STORIES[best].id].voto)) best = i; });
    $('#stat-fav').textContent = best >= 0 ? `N. ${num(best)}` : '—';
    $('#stat-notes').textContent = String(STORIES.filter((s) => data[s.id].nota.trim()).length);
    const next = STORIES.findIndex((s) => !data[s.id].letta);
    $('#stat-next').textContent = next === -1 ? 'Finito!' : `N. ${num(next)}`;

    $('#count-tutte').textContent = String(total);
    $('#count-da-leggere').textContent = String(total - read);
    $('#count-lette').textContent = String(read);
    document.dispatchEvent(new CustomEvent('reading:change'));
  }

  /* Per la home: quanti letti, il prossimo da leggere e il preferito */
  function stats() {
    const read = STORIES.filter((s) => data[s.id].letta).length;
    let fav = -1;
    STORIES.forEach((s, i) => { if (data[s.id].voto > (fav < 0 ? 0 : data[STORIES[fav].id].voto)) fav = i; });
    return { read, total: STORIES.length, next: STORIES.findIndex((s) => !data[s.id].letta), fav };
  }

  /* --- Filtro --- */
  function matches(id) {
    if (filter === 'lette') return data[id].letta;
    if (filter === 'da-leggere') return !data[id].letta;
    return true;
  }

  function applyFilter() {
    let visible = 0;
    const eraVisible = {};
    for (const li of $('#story-list').querySelectorAll('li[data-id]')) {
      const show = matches(li.dataset.id);
      li.hidden = !show;
      if (show) { visible += 1; eraVisible[li.dataset.era] = true; }
    }
    // un capitolo senza numeri visibili sparisce insieme al suo titolo
    for (const head of $('#story-list').querySelectorAll('.era-head')) head.hidden = !eraVisible[head.dataset.era];
    const empty = $('#story-empty');
    empty.hidden = visible > 0;
    empty.textContent = filter === 'lette'
      ? 'Nessun numero letto, per ora. Il Mark I è stato costruito in una grotta: si comincia sempre da qualche parte.'
      : 'Tutti letti. Archivio completato, signore.';
    for (const btn of $('#story-filter').children) btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter));
  }

  /* --- Copertina: immagine del numero, oppure copertina "disegnata" in CSS --- */
  function cover(story, i, big = false) {
    if (story.img) {
      return h('img', { class: 'cover-img', src: story.img, alt: big ? `Tavola da ${story.titolo}` : '', loading: big ? 'eager' : 'lazy', decoding: 'async' });
    }
    // copertina generata: testata, numero enorme, anno; il colore cambia con l'epoca
    const era = Number(story.anno) < 1980 ? 'classic' : Number(story.anno) < 2000 ? 'bronze' : 'modern';
    return h('div', { class: `cover-gen era-${era}`, 'aria-hidden': 'true' },
      h('span', { class: 'cg-corner' }, h('b', { text: 'IRON MAN' }), h('i', { text: story.anno })),
      h('span', { class: 'cg-series', text: story.testata }),
      h('span', { class: 'cg-num', text: story.numero }),
      h('span', { class: 'cg-story', text: story.storia })
    );
  }

  /* Epoche: dividono la griglia in capitoli */
  const ERE = [
    { fino: 1979, titolo: 'Le origini', anni: '1963 – 1979' },
    { fino: 1995, titolo: 'Gli anni di Armor Wars', anni: '1987 – 1990' },
    { fino: 2005, titolo: 'Rinascita', anni: '1996 – 2002' },
    { fino: 9999, titolo: "L'era moderna", anni: '2007 – 2018' }
  ];
  const eraOf = (story) => ERE.findIndex((e) => Number(story.anno) <= e.fino);

  function eraHead(e) {
    return h('li', { class: 'era-head', 'data-era': String(e), 'aria-hidden': 'true' },
      h('span', { class: 'era-title', text: ERE[e].titolo }),
      h('span', { class: 'era-years label', text: ERE[e].anni })
    );
  }

  function miniStars(voto) {
    return voto ? h('span', { class: 'cover-stars', 'aria-hidden': 'true', text: '★'.repeat(voto) }) : null;
  }

  function coverCard(story, i) {
    const st = data[story.id];
    const li = h('li', { 'data-id': story.id, 'data-era': String(eraOf(story)), class: st.letta ? 'is-read' : '' });
    li.append(h('button', {
      type: 'button',
      class: 'cover-card',
      'aria-label': `N. ${num(i)}, ${story.titolo}, ${story.anno}${st.letta ? ', letto' : ''}. Apri il dossier`,
      onclick: () => open(i)
    },
      h('span', { class: 'cover' },
        cover(story, i),
        st.letta ? h('span', { class: 'cover-read', html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Letto' }) : null
      ),
      h('span', { class: 'cover-info' },
        h('span', { class: 'cover-line' },
          h('span', { class: 'cover-num', text: `N.${num(i)} · ${story.anno}` }),
          st.nota.trim() ? h('span', { class: 'cover-note', title: 'Hai scritto una nota' }) : null
        ),
        h('span', { class: 'cover-title', text: story.titolo }),
        miniStars(st.voto)
      )
    ));
    return li;
  }

  function refreshCard(i) {
    const li = $(`#story-list li[data-id="${STORIES[i].id}"]`);
    if (li) li.replaceWith(Object.assign(coverCard(STORIES[i], i), { hidden: li.hidden }));
  }

  function render() {
    const list = $('#story-list');
    const items = [];
    STORIES.forEach((story, i) => {
      const e = eraOf(story);
      if (i === 0 || eraOf(STORIES[i - 1]) !== e) items.push(eraHead(e));
      items.push(coverCard(story, i));
    });
    list.replaceChildren(...items);
    updateSummary();
    applyFilter();
  }

  /* --- Dossier --- */
  function typeInto(el, text) {
    cancelAnimationFrame(typing);
    if (prefersReducedMotion()) { el.textContent = text; return; }
    let n = 0;
    let last = 0;
    const step = (t) => {
      if (t - last > 14) { n = Math.min(text.length, n + 3); el.textContent = text.slice(0, n); last = t; }
      if (n < text.length) typing = requestAnimationFrame(step);
      else el.classList.remove('is-typing');
    };
    el.classList.add('is-typing');
    el.textContent = '';
    typing = requestAnimationFrame(step);
  }

  function renderStars() {
    const voto = data[STORIES[current].id].voto;
    [...$('#dos-stars').children].forEach((btn, i) => {
      btn.classList.toggle('is-on', i < voto);
      btn.setAttribute('aria-pressed', String(i + 1 === voto));
    });
  }

  function fill(i) {
    flushNote();
    current = (i + STORIES.length) % STORIES.length;
    const story = STORIES[current];
    const st = data[story.id];

    $('#dos-file').textContent = `File N.${num(current)} / ${STORIES.length}`;
    const hero = $('#dos-hero');
    hero.className = `dossier-hero${story.img ? '' : ' is-gen'}`;
    hero.replaceChildren(cover(story, current, true), h('span', { class: 'hud-scan', 'aria-hidden': 'true' }),
      h('span', { class: 'hero-tag label', text: `Stark Archive // N.${num(current)}` }));
    $('#dos-series').textContent = `${story.testata} ${story.numero}`;
    $('#dos-title').textContent = story.storia;
    $('#dos-date').textContent = story.data;
    $('#dos-authors').textContent = story.autori || 'Da confermare';
    typeInto($('#dos-plot'), story.trama);
    $('#dos-intel').replaceChildren(...story.curiosita.map((c) => h('li', { text: c })));
    $('#dos-film-wrap').hidden = !story.film;
    $('#dos-film').textContent = story.film || '';

    $('#dos-read').checked = st.letta;
    $('#dos-note').value = st.nota;
    $('#dos-saved').textContent = '';
    $('#dos-stars').setAttribute('aria-label', `Voto per ${story.titolo}`);
    renderStars();
    $('#dos-scroll').scrollTop = 0;
  }

  function open(i) {
    fill(i);
    if (typeof dossier.showModal === 'function') dossier.showModal();
    else dossier.setAttribute('open', '');
    document.documentElement.classList.add('no-scroll');
  }

  function close() {
    if (dossier.open) dossier.close();
  }

  /* La nota si salva 400 ms dopo l'ultima battuta; chiudendo o cambiando numero si salva subito */
  function flushNote() {
    if (noteTimer === null || current < 0) return;
    clearTimeout(noteTimer);
    noteTimer = null;
    data[STORIES[current].id].nota = $('#dos-note').value;
    save();
    updateSummary();
    refreshCard(current);
  }

  function initDossier() {
    const stars = $('#dos-stars');
    for (let i = 1; i <= 5; i++) {
      stars.append(h('button', {
        type: 'button',
        class: 'star',
        'aria-label': `${i} ${i === 1 ? 'stella' : 'stelle'}`,
        html: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR_PATH}"/></svg>`,
        onclick: () => {
          const st = data[STORIES[current].id];
          st.voto = st.voto === i ? 0 : i; // ritoccare la stella scelta azzera il voto
          renderStars();
          save();
          updateSummary();
          refreshCard(current);
        }
      }));
    }
    $('#dos-read').addEventListener('change', (e) => {
      data[STORIES[current].id].letta = e.target.checked;
      save();
      updateSummary();
      refreshCard(current);
    });
    $('#dos-note').addEventListener('input', () => {
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        flushNote();
        const saved = $('#dos-saved');
        saved.textContent = 'Nota salvata';
        saved.classList.add('is-visible');
        setTimeout(() => saved.classList.remove('is-visible'), 1600);
      }, 400);
    });

    $('#dos-close').addEventListener('click', close);
    $('#dos-prev').addEventListener('click', () => fill(current - 1));
    $('#dos-next').addEventListener('click', () => fill(current + 1));
    dossier.addEventListener('close', () => {
      flushNote();
      cancelAnimationFrame(typing);
      document.documentElement.classList.remove('no-scroll');
      // riporta il focus sulla copertina appena chiusa
      const btn = $(`#story-list li[data-id="${STORIES[current].id}"] .cover-card`);
      if (btn) btn.focus({ preventScroll: true });
    });
    dossier.addEventListener('click', (e) => { if (e.target === dossier) close(); });
    dossier.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') fill(current + 1);
      if (e.key === 'ArrowLeft') fill(current - 1);
    });
    // tocco sulla trama mentre "scrive" = mostra subito tutto
    $('#dos-plot').addEventListener('click', () => {
      cancelAnimationFrame(typing);
      $('#dos-plot').textContent = STORIES[current].trama;
      $('#dos-plot').classList.remove('is-typing');
    });

    // scorrimento orizzontale sull'immagine = numero precedente/successivo
    let startX = null;
    const hero = $('#dos-hero');
    hero.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) fill(current + (dx < 0 ? 1 : -1));
    });

    // trascinare la barra in alto verso il basso = chiudi
    const bar = $('.dossier-bar');
    let dragY = null;
    bar.addEventListener('touchstart', (e) => { dragY = e.touches[0].clientY; dossier.style.transition = 'none'; }, { passive: true });
    bar.addEventListener('touchmove', (e) => {
      if (dragY === null) return;
      dossier.style.transform = `translateY(${Math.max(0, e.touches[0].clientY - dragY)}px)`;
    }, { passive: true });
    bar.addEventListener('touchend', (e) => {
      if (dragY === null) return;
      const dy = e.changedTouches[0].clientY - dragY;
      dragY = null;
      dossier.style.transition = 'transform 0.25s ease';
      if (dy > 90) {
        dossier.style.transform = 'translateY(100%)';
        setTimeout(() => { close(); dossier.style.transform = ''; dossier.style.transition = ''; }, 220);
      } else {
        dossier.style.transform = '';
      }
    });
  }

  /* --- Backup JSON --- */
  function message(text, isError = false) {
    const msg = $('#backup-msg');
    msg.textContent = text;
    msg.classList.toggle('is-error', isError);
  }

  function exportBackup() {
    flushNote();
    const payload = { app: 'stark-os-reading', versione: 1, esportato: new Date().toISOString(), dati: data };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = h('a', { href: url, download: `reading-backup-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    message('Backup esportato.');
  }

  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const raw = parsed && parsed.dati ? parsed.dati : parsed;
        if (!raw || typeof raw !== 'object' || !STORIES.some((s) => s.id in raw)) throw new Error('formato');
        data = sanitize(raw);
        save();
        render();
        message('Backup importato. Progressi ripristinati.');
      } catch (e) {
        message('File non valido: nessun progresso riconosciuto.', true);
      }
    };
    reader.onerror = () => message('Impossibile leggere il file.', true);
    reader.readAsText(file);
  }

  function init() {
    $('#book-title').textContent = LIBRO.titolo;
    $('#book-meta').textContent = LIBRO.dettagli;
    data = load();
    render();
    initDossier();
    $('#story-filter').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      filter = btn.dataset.filter;
      applyFilter();
    });
    $('#export-btn').addEventListener('click', exportBackup);
    const fileInput = $('#import-file');
    $('#import-btn').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
      if (fileInput.files && fileInput.files[0]) importBackup(fileInput.files[0]);
      fileInput.value = '';
    });
  }

  return { init, open, stats };
})();

/* =====================================================================
   HOME · benvenuto di J.A.R.V.I.S. e "Riprendi da qui"
   ===================================================================== */
const Home = (() => {
  let typedOnce = false;

  function greeting(hour) {
    if (hour >= 5 && hour < 12) return 'Buongiorno';
    if (hour >= 12 && hour < 18) return 'Buon pomeriggio';
    return 'Buonasera';
  }

  function jarvisLine({ read, total, next }) {
    if (read === 0) return `Ho preparato l'archivio: ${total} numeri, sessant'anni di armature. Quando vuole, signore.`;
    if (read === total) return 'Archivio completato. Devo ammettere, signore, che sono impressionato.';
    return `Ha letto ${read} numeri su ${total}. Il prossimo la aspetta: ${STORIES[next].titolo}.`;
  }

  function typeLine(el, text) {
    if (typedOnce || prefersReducedMotion()) { el.textContent = text; return; }
    typedOnce = true;
    let n = 0;
    el.textContent = '';
    el.classList.add('is-typing');
    const tick = () => {
      n += 2;
      el.textContent = text.slice(0, n);
      if (n < text.length) setTimeout(tick, 22);
      else el.classList.remove('is-typing');
    };
    setTimeout(tick, 350);
  }

  function refresh() {
    const st = Reading.stats();
    const now = new Date();
    $('#welcome-time').textContent = `J.A.R.V.I.S. · ${now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}`;
    $('#welcome-title').textContent = `${greeting(now.getHours())}, Marco.`;
    typeLine($('#welcome-line'), jarvisLine(st));
    $('#chip-read').textContent = `${st.read}/${st.total} numeri letti`;

    // Riprendi da qui: il prossimo da leggere, o il preferito se sono finiti
    const done = st.next === -1;
    const i = done ? Math.max(st.fav, 0) : st.next;
    const story = STORIES[i];
    const resume = $('#resume');
    resume.dataset.index = String(i);
    $('#resume-kicker').textContent = done ? `Da rileggere · N.${String(i + 1).padStart(2, '0')}` : `Riprendi da qui · N.${String(i + 1).padStart(2, '0')}`;
    $('#resume-title').textContent = story.titolo;
    $('#resume-meta').textContent = `${story.storia} · ${story.anno}`;
    $('#resume-bar').style.width = `${Math.round((st.read / st.total) * 100)}%`;
    const cover = $('#resume-cover');
    cover.replaceChildren(story.img ? h('img', { src: story.img, alt: '', decoding: 'async' }) : h('span', { class: 'resume-num', text: story.numero }));
    resume.setAttribute('aria-label', `${$('#resume-kicker').textContent}: ${story.titolo}. Apri il dossier`);
  }

  function init() {
    $('#welcome-orb').innerHTML = reactorSvg('', 12);
    $('#resume').addEventListener('click', (e) => {
      const i = Number(e.currentTarget.dataset.index);
      location.hash = 'lettura';
      setTimeout(() => Reading.open(i), 80);
    });
    document.addEventListener('reading:change', refresh);
    refresh();
  }

  return { init };
})();

/* =====================================================================
   TAB 3 · STAMPA 3D
   ===================================================================== */
const Print = (() => {
  const DOWNLOAD_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>';

  function showDownload() {
    const name = STL_PATH.split('/').pop();
    const link = h('a', {
      class: 'btn btn-primary btn-block',
      href: STL_PATH,
      download: name,
      html: `${DOWNLOAD_ICON}<span>Scarica segnalibro (.STL)</span>`
    });
    $('#stl-action').replaceChildren(link);
  }

  function showPending() {
    $('#stl-action').replaceChildren(
      h('p', { class: 'stl-pending', html: '<strong>File in arrivo</strong><span>Il modello è ancora in officina</span>' })
    );
  }

  /* Controllo con HEAD: se il file non c'è (o il server risponde con una pagina HTML,
     tipico dei fallback 404), mostra "File in arrivo" invece di un download rotto.
     Nota: aprendo index.html da file:// il fetch fallisce → "File in arrivo". */
  async function checkStl() {
    try {
      const res = await fetch(STL_PATH, { method: 'HEAD', cache: 'no-store' });
      const type = res.headers.get('content-type') || '';
      if (res.ok && !type.includes('text/html')) showDownload();
      else showPending();
    } catch (e) {
      showPending();
    }
  }

  function init() {
    $('#reactor-big').innerHTML = reactorSvg('Reattore del segnalibro', 12);
    checkStl();
  }

  return { init };
})();

/* =====================================================================
   AVVIO
   ===================================================================== */
function boot() {
  if (storage.get('session', KEY_INTRO)) afterIntro();
  else Intro.start(afterIntro);
}

boot();
