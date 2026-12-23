/* =====================================================================
   STARK OS — logica dell'app (JavaScript vanilla, nessuna dipendenza)
   Flusso: Intro "MARKVEL" → Terminale J.A.R.V.I.S. → Dashboard a 3 tab
   ===================================================================== */
'use strict';

/* =====================================================================
   CONFIGURAZIONE — tutti i contenuti si modificano da qui
   ===================================================================== */

/* Le tre scritte che passano in trasparenza sul montaggio, una per fase (inchiostro, seppia, colore).
   Sono appena visibili: il protagonista resta il montaggio delle tavole */
const INTRO_FLASH_WORDS = ['1963', 'Sessant\'anni di storie', 'In un solo volume'];

/* Pagine dell'intro da immagini TUE (foto o scansioni delle pagine del volume).
   Copiale in assets/intro/ ed elencale qui, ad esempio:
     'assets/intro/pagina-01.jpg', 'assets/intro/pagina-02.jpg', …
   Consigliate 6–12 immagini verticali, JPG da ~150–300 KB l'una.
   Se la lista è vuota (o i file mancano), l'intro usa pagine a fumetto disegnate in CSS;
   con meno di 6 immagini le due cose vengono mescolate. */
const INTRO_IMAGES = null; // null = tavole (INTRO_TAVOLE) + copertine dei numeri (STORIES); oppure un elenco di file

/* Titolo dell'intro e riga sottostante */
const INTRO_TITLE = 'MARKVEL';
/* Sotto il logo, su due righe: "IO SONO" e sotto "MARK", che glitcha e diventa "IRON MAN" */
const INTRO_SUBTITLE = { prima: 'IO SONO', da: 'MARK', a: 'IRON MAN' };

/* Domande di J.A.R.V.I.S. (il numero si adatta da solo: aggiungine o toglile liberamente).
   - livello: BASE / AVANZATO / ESPERTO
   - domanda: testo mostrato
   - risposte: varianti accettate. Maiuscole, accenti, punteggiatura e piccoli errori di battitura
     vengono ignorati; vale anche una frase che contiene la variante ("è il dottor destino")
   - soluzione: come J.A.R.V.I.S. scrive la risposta giusta (se Marco chiede di vederla)
   - quasi: parole che indicano "ci sei quasi" (risposta incompleta)
   - indizi: dal più vago al più esplicito, uno per volta
   - spiegazione: breve scheda mostrata dopo la risposta */
const QUESTIONS = [
  {
    livello: 'BASE',
    domanda: 'Partiamo dalle origini. In quale rivista a fumetti è comparso Iron Man per la prima volta, nel 1963?',
    risposte: ['tales of suspense', 'tales of suspense 39', 'tales of suspense #39', 'tales of suspence'],
    soluzione: 'Tales of Suspense #39',
    img: 'assets/storie/01.webp',
    quasi: ['tales', 'suspense', 'suspence'],
    indizi: [
      'Era una rivista Marvel di racconti da brivido: il titolo, in inglese, promette tensione.',
      'Due parole in inglese: «Tales of …». Numero 39.'
    ],
    spiegazione: 'Tales of Suspense #39, marzo 1963. Tony Stark, ferito e fatto prigioniero, costruisce in una grotta la prima armatura: grigia, enorme, tutt\'altro che elegante. Iron Man avrà una testata tutta sua solo nel 1968.'
  },
  {
    livello: 'BASE',
    domanda: 'Domanda facile: come si chiama l\'intelligenza artificiale che ti sta parlando in questo momento?',
    risposte: ['jarvis', 'j.a.r.v.i.s.', 'j.a.r.v.i.s', 'giarvis'],
    soluzione: 'J.A.R.V.I.S.',
    quasi: ['friday', 'ultron', 'visione', 'vision'],
    indizi: [
      'Guarda in alto, sopra questa chat. Cercherò di non offendermi.',
      'Sei lettere, tutte puntate: J.A.…'
    ],
    spiegazione: 'J.A.R.V.I.S. sta per «Just A Rather Very Intelligent System». Nei fumetti Jarvis è Edwin Jarvis, il maggiordomo umano degli Avengers. Nei film è diventato un\'IA con la voce di Paul Bettany, che poi ha interpretato Visione.'
  },
  {
    livello: 'BASE',
    domanda: 'Come si chiama il dispositivo circolare, sul petto di Tony, che alimenta l\'armatura?',
    risposte: ['reattore arc', 'arc reactor', 'reattore ark', 'reattore'],
    soluzione: 'Il reattore arc',
    quasi: ['arc', 'ark', 'batteria', 'cuore', 'nucleo'],
    indizi: [
      'Piccolo, rotondo e luminoso: lo vedi in mezzo al petto di Tony in ogni film.',
      'In italiano è «reattore …», in inglese «… reactor». Tre lettere.'
    ],
    spiegazione: 'Il reattore arc è un\'invenzione dei film. Nei fumetti degli anni \'60 Tony aveva una piastra magnetica che teneva le schegge lontane dal cuore. Nel primo film il reattore viene costruito in una grotta «con una scatola di rottami».'
  },
  {
    livello: 'AVANZATO',
    domanda: 'Qual è la canzone rock simbolo del primo film di Iron Man, uscito nel 2008?',
    risposte: ['back in black', 'iron man', 'black sabbath iron man', 'acdc back in black', 'ac dc back in black'],
    soluzione: '«Back in Black» degli AC/DC',
    quasi: ['acdc', 'ac dc', 'black sabbath', 'black', 'highway to hell', 'shoot to thrill'],
    indizi: [
      'Suona nella primissima scena, sul convoglio in Afghanistan. Rock australiano.',
      'È degli AC/DC: «Back in …».'
    ],
    spiegazione: '«Back in Black» degli AC/DC apre il film, sull\'Humvee in Afghanistan, e «Iron Man» dei Black Sabbath chiude i titoli di coda: valgono entrambe. Per Iron Man 2 gli AC/DC hanno firmato l\'intera colonna sonora.'
  },
  {
    livello: 'AVANZATO',
    domanda: 'Robert Downey Jr. torna nel Marvel Cinematic Universe in Avengers: Doomsday. Ma non come Iron Man: quale personaggio interpreta?',
    risposte: ['doctor doom', 'dottor destino', 'victor von doom', 'dr doom', 'doom', 'destino', 'dottor doom'],
    soluzione: 'Il Dottor Destino (Victor von Doom)',
    quasi: ['victor', 'von', 'villain', 'cattivo'],
    indizi: [
      'Stavolta sta dall\'altra parte: un sovrano con la maschera di metallo, nemico storico dei Fantastici Quattro.',
      'Il nome è già nel titolo del film: Dooms-day. Dottor D…'
    ],
    spiegazione: 'L\'annuncio è arrivato al Comic-Con di San Diego nel luglio 2024: Robert Downey Jr., l\'Iron Man del cinema dal 2008 al 2019, torna nei panni di Victor von Doom, re della Latveria. Alla regia ci sono di nuovo i fratelli Russo.'
  },
  {
    livello: 'ESPERTO',
    // Risposta basata su leak e concept art pre-uscita: da ricontrollare dopo la visione del film.
    domanda: 'Ultima, per veri esperti. Prima dell\'uscita di Doomsday giravano leak sull\'armatura bianca e argento di Doom. A quale versione di Iron Man dei fumetti sembrava ispirata?',
    risposte: ['superior iron man', 'superior'],
    soluzione: 'Superior Iron Man',
    quasi: ['bianca', 'argento', 'extremis', 'iron man'],
    indizi: [
      'Una serie del 2014: armatura bianco-argento e un Tony più arrogante del solito.',
      'Un aggettivo inglese che vuol dire «superiore»: S… Iron Man.'
    ],
    spiegazione: 'Superior Iron Man (2014–2015), di Tom Taylor e Yildiray Çınar. Dopo l\'evento «AXIS» Tony ha la morale invertita: indossa un\'armatura bianca e argento e a San Francisco vende Extremis come se fosse un\'app.'
  }
];

/* Benvenuto di J.A.R.V.I.S. {natale} diventa "Oggi è Natale", "È la vigilia di Natale"… secondo la data */
const JARVIS_BENVENUTO = [
  'Benvenuto, Marco!',
  '{natale}: i server sono pieni e, prima di farti entrare, devo verificare che tu sia davvero tu… e non Ultron, tornato a provare a distruggere il mondo.',
  'Kiril mi ha programmato per farti alcune domande molto specifiche. Sei pronto?'
];

/* Le risposte rapide del benvenuto */
const JARVIS_ULTRON = 'Un\'intelligenza artificiale nata per proteggere il mondo, che ha deciso che il modo migliore fosse eliminare l\'umanità. Nei fumetti lo crea Hank Pym; nei film, Tony Stark e Bruce Banner. Diciamo che non siamo parenti stretti.';
const JARVIS_REGOLE = `Sono ${QUESTIONS.length} domande su tre livelli: base, avanzato ed esperto. Scrivi come ti viene: maiuscole, accenti e piccoli errori di battitura non contano. Se ti blocchi, tocca «Indizio» oppure scrivi «aiuto».`;

/* Frasi di J.A.R.V.I.S. per le risposte errate (ne viene scelta una a caso) */
const JARVIS_ERRORI = [
  'Temo che questo non sia nei miei archivi.',
  'Risposta registrata. E archiviata subito alla voce «tentativi creativi».',
  'Con tutto il rispetto, nemmeno il Mark I era così fuori bersaglio.',
  'Ho ricontrollato tre volte: purtroppo è sbagliata.',
  'Interessante teoria. La realtà, però, non è d\'accordo.',
  'Ultron avrebbe risposto così. Riprova, per favore.',
  'Accesso negato. Apprezzo comunque l\'entusiasmo.'
];

/* Risposta incompleta: c'è una parola giusta, ma manca qualcosa */
const JARVIS_QUASI = [
  'Ci sei quasi! Manca ancora un pezzo.',
  'Fuochino. La direzione è giusta, completa la risposta.',
  'Mi piace dove stai andando. Ancora uno sforzo.'
];

/* Risposte corrette: senza indizi / dopo un indizio o qualche errore */
const JARVIS_OK = [
  'Esatto! Un livello di sicurezza in meno.',
  'Corretto. Il signor Stark approverebbe.',
  'Perfetto. Ultron non l\'avrebbe mai saputo.'
];
const JARVIS_OK_AIUTATO = [
  'Esatto! Con un piccolo aiuto, ma conta lo stesso.',
  'Corretto. Lavoro di squadra, come gli Avengers.',
  'Ci siamo arrivati. Procediamo.'
];

/* Chiusura, prima dell'accesso */
const JARVIS_FINALE = [
  'Identità confermata: sei proprio Marco. Ultron può tornarsene nel suo cloud.',
  'Buon Natale, Marco. Ti apro l\'archivio.'
];

/* Il fumetto che si apre col regalo: Iron Man parla a Marco, una vignetta alla volta.
   Puoi cambiare le battute qui; l'immagine è assets/ironman-vignetta.webp */
const FUMETTO = {
  didascalia: 'Mattina di Natale. Laboratorio Stark, situato nei pressi del giardino di casa Frau.',
  vignette: [
    'Marco! Hai superato i controlli imposti da J.A.R.V.I.S. e Kiril, complimenti!',
    'Kiril ha affidato a me una missione importante… ti devo recapitare una lettera.',
    'Leggila per bene questa lettera: Kiril non sapeva se fartela avere o meno.'
  ],
  // sopra i buoni, nell'ultima pagina
  sorpresa: 'Missione compiuta. E adesso… la sorpresa!'
};

/* La lettera: i frammenti sono separati da una riga con soli trattini (---).
   Gli a capo dentro un frammento vengono mantenuti. */
const LETTERA = {
  mittente: 'Kiril',
  testo: `Caro Marco,
questa lettera non lettera voglio scriverla a spezzoni, perché voglio scrivertela solo nei momenti in cui sono contento, non voglio forzarmi nello scriverla quando ci sono paranoie e insicurezze che mi rattristano.
---
Sono in giro, sto scrivendo queste parole mentre cammino. Ho apprezzato un sacco la serata di ieri, c'eri tu che mi sorridevi e non mi parlavi apertamente, eravamo nel letto sdraiati faccia a faccia, ti esprimevi tramite versi e suoni cercando di farmi capire cosa volessi dirmi, ho percepito per la prima volta dopo tanto tempo una sorta di intimità che mi mancava, è stato bello.
---
Mi hai regalato due fumetti, perché? Non lo capisco, ma sei stato carino, non sono riuscito ad esprimertelo, ero a disagio davanti agli altri, però l'ho apprezzato, vorrei potertelo dire ma mi vergogno e sarebbe fuori contesto così buttato a caso, mi dispiace solo non avertelo fatto capire subito.
---
Siamo in camera tua, io sto giocando, o lo stavo facendo fino ad adesso, sei seduto sulla tua sedia, stai giocando, sembri rilassato, il monitor ti illumina i capelli, le guance, gli occhi e le labbra, il tuo viso è bello, tu sei bello.
---
Sono passati un paio di giorni, non sono stati giorni felici, continuamente penso che qualcosa possa rompersi, però vorrei non pensarci più, non mi piace pensarci.
Mi piace invece guardarti dormire, come ho fatto diverse volte stanotte mentre eravamo insieme. Non riuscivo a prendere sonno, per nulla, e forse volerti vicino non ha aiutato molto il tuo riposo. Se ti ho vicino nel letto mi piace abbracciarti, perché mi piace sentire il tuo calore e la tua pelle nuda sulla mia. Dicevo, mi piace guardarti perché sei tranquillo, non stai pensando a niente e sei sereno.
Dormire con te è scomodissimo, ma aprire gli occhi e ritrovarti accanto a me supera qualsiasi scomodità esistente.
---
Non è stato un giorno felice… ti scrivo lo stesso, perché forse dimenticarsi delle cose che ci fanno star male è sbagliato, in fondo non le dimentichiamo mai.
Ho pianto davanti a te come uno scemo, non mi piace piangere davanti alle persone, mi fa sentire vulnerabile, in pericolo.
Però tu eri davanti a me e hai reagito in una maniera che mi ha fatto pensare tanto, mi hai abbracciato in silenzio, mi hai dato conforto e affetto senza dire nulla, senza che te lo chiedessi, è bastata la tua presenza, la tua vicinanza, il mio respiro si è calmato e il mio battito ha rallentato.
Mi hai tranquillizzato.
Mi hai aiutato.
---
Rileggendo tutto non so se possa essere una vera letterina di Natale, però qualcosa mi dice di lasciarla così, non posso sempre cancellare ciò che voglio dire, o che volevo dire. E anche se alcune frasi sono un po' vecchiotte, ti raccontano quello che vedo!
Spero che tu possa passare una giornata felice, per ogni cosa bella e buona che fai e pensi!
Buon Natale <3`,
  firma: 'Kiril'
};

/* I buoni: tre "Buoni Felicità". attivo: false toglie l'ultima pagina */
const BUONI = {
  attivo: true,
  presenta: 'Stark Industries presenta',
  titolo: 'Buoni Felicità',
  lista: [
    {
      titolo: 'Colazione a letto',
      testo: 'Una mattina a tua scelta ti porto la colazione a letto, Nutella, caffè e tutto quello che vuoi tu!'
    },
    {
      titolo: 'Maratona film',
      testo: 'Una serata sul divano con tutti i film di Iron Man, coperta e popcorn.'
    },
    {
      titolo: 'Abbracci illimitati',
      testo: 'Abbracci senza scadenza, da riscattare quando vuoi. Valida anche la richiesta di qualsiasi altra forma di affetto fisico o emotivo.'
    }
  ],
  firma: 'Kiril'
};

/* =====================================================================
   MEDIA · armature, canzoni e film (tab "Media")
   ===================================================================== */
/* Armature: img in assets/armature/, pos = punto da tenere quando l'immagine viene ritagliata
   (solo per le vignette dei fumetti), nota = in breve, aneddoto = la curiosità.
   colori: servono a disegnare un elmetto se manca l'immagine (elmo, maschera, occhi). */
/* Le armature con `file` non hanno ancora l'immagine: per aggiungerla basta mettere
   assets/armature/<file>.webp e cambiare `file: 'nome'` in `img: 'assets/armature/nome.webp'`.
   Finché manca, la scheda disegna un elmetto con i tre `colori` (testa, maschera, occhi);
   `forma` ne cambia il disegno: 'pesante', 'ragno', 'destino'. */
const ARMATURE = {
  fumetti: [
    { nome: 'Armatura grigia', dove: 'Tales of Suspense #39', anno: 1963, img: 'assets/armature/grigia.webp',
      nota: 'La prima: costruita in prigionia con il professor Yinsen, pesante e massiccia.',
      aneddoto: 'L\'armatura la disegnò Jack Kirby, che firmò la copertina del numero; la storia invece è di Don Heck.',
      colori: ['#8d9399', '#6f757b', '#f4f1d0'] },
    { nome: 'Armatura dorata', dove: 'Tales of Suspense #40', anno: 1963, img: 'assets/armature/dorata.webp', pos: 'center 30%',
      nota: 'Stessa armatura del debutto, ma dipinta d\'oro.',
      aneddoto: 'Il grigio spaventava la gente, così Tony la dipinge d\'oro per sembrare meno minaccioso. Durò poco: otto numeri dopo arriva il rosso e oro.',
      colori: ['#d9a92b', '#c4921b', '#fff6c9'] },
    { nome: 'Rosso e oro', dove: 'Tales of Suspense #48', anno: 1963, img: 'assets/armature/rosso-oro.webp', pos: '80% center',
      nota: 'Steve Ditko disegna la prima armatura rossa e oro: nasce l\'Iron Man classico.',
      aneddoto: 'Era così sottile che Tony la portava piegata in una valigetta. E la maschera lasciava vedere le espressioni del viso, «per mettere paura ai nemici».',
      colori: ['#c41e1e', '#e0b23a', '#fff6c9'] },
    { nome: 'Silver Centurion', dove: 'Iron Man #200', anno: 1985, img: 'assets/armature/silver-centurion.webp', pos: 'center 25%',
      nota: 'Argento e rosso, linee spigolose: l\'armatura simbolo degli anni Ottanta.',
      aneddoto: 'Tony la indossa al suo ritorno dopo la lotta contro l\'alcol, e con questa affronta Obadiah Stane, chiuso nell\'Iron Monger, nello scontro finale del numero 200.',
      colori: ['#b9c0c8', '#a3141c', '#fff6c9'] },
    { nome: 'Modular', dove: 'Iron Man #300', anno: 1994, img: 'assets/armature/modular.webp',
      nota: 'A pezzi intercambiabili: Tony la monta in modo diverso per ogni missione.',
      aneddoto: 'È la prima che può trasformarsi in una Hulkbuster: basta aggiungere i pezzi giusti. Un\'idea che arriverà fino al cinema, in Avengers: Age of Ultron.',
      colori: ['#c41e1e', '#e0b23a', '#fff6c9'] },
    { nome: 'Extremis', dove: 'Iron Man (2005)', anno: 2005, img: 'assets/armature/extremis.webp', pos: 'center 15%',
      nota: 'Warren Ellis e Adi Granov: Tony si fonde con l\'armatura e la controlla col pensiero.',
      aneddoto: 'Adi Granov, che la disegnò, lavorò poi come concept artist per il film del 2008: molto dell\'armatura di Robert Downey Jr. nasce da qui.',
      colori: ['#b3161c', '#e7b93c', '#e6fbff'] },
    { nome: 'Bleeding Edge', dove: 'Invincible Iron Man #25', anno: 2010, img: 'assets/armature/bleeding-edge.webp',
      nota: 'Nascosta dentro il corpo di Tony: esce quando lui la chiama.',
      aneddoto: 'Per Tony non è un\'Extremis migliorata, è «quello che viene dopo». Al cinema l\'idea ritorna con il Mark L di Avengers: Infinity War.',
      colori: ['#a8141b', '#e0b23a', '#e6fbff'] }
  ],
  // armature costruite per uno scopo preciso
  missioni: [
    { nome: 'Space Armor', dove: 'Iron Man #142', anno: 1981, img: 'assets/armature/space.webp',
      nota: 'Fatta per volare fuori dall\'atmosfera.',
      aneddoto: 'Tony la costruisce per scoprire da dove arrivano delle misteriose microonde dallo spazio. Lassù trova un avversario, Sunturion.',
      colori: ['#c41e1e', '#e0b23a', '#fff6c9'] },
    { nome: 'Stealth', dove: 'Iron Man #152', anno: 1981, img: 'assets/armature/stealth.webp',
      nota: 'Nera, pensata per non farsi vedere dai radar.',
      aneddoto: 'È la prima armatura di Iron Man senza nessuna arma. Tony la usa per entrare di nascosto a Berlino e salvare la donna che ama.',
      colori: ['#23262b', '#3a3f47', '#ff5a4d'] },
    { nome: 'Telepresence', dove: 'Iron Man #290', anno: 1993, img: 'assets/armature/telepresence.webp',
      nota: 'Dentro non c\'è nessuno: Tony la guida a distanza.',
      aneddoto: 'Il suo sistema nervoso era troppo danneggiato per combattere. Così costruisce un\'armatura vuota, e nello spazio rimasto libero mette altre armi.',
      colori: ['#c41e1e', '#e0b23a', '#fff6c9'] },
    { nome: 'Hulkbuster', dove: 'Iron Man #304', anno: 1994, img: 'assets/armature/hulkbuster-fumetto.webp',
      nota: 'L\'originale: un rinforzo enorme da montare sopra la Modular.',
      aneddoto: 'Arriva nei fumetti ventuno anni prima di Avengers: Age of Ultron, dove Tony la usa contro Hulk a Johannesburg.',
      colori: ['#a8141b', '#d9a92b', '#fff6c9'] },
    { nome: 'Arctic', dove: 'Iron Man #318', anno: 1995, img: 'assets/armature/arctic.webp',
      nota: 'Bianca e blu, per il freddo estremo.',
      aneddoto: 'Tony la usa per raggiungere la sua base segreta tra i ghiacci. La luce sul petto non è rotonda, è un esagono.',
      colori: ['#e8eef3', '#a9bccb', '#8fe3ff'] },
    { nome: 'Thorbuster', dove: 'Iron Man vol. 3 #64', anno: 2003, img: 'assets/armature/thorbuster.webp',
      nota: 'Costruita per tenere testa a Thor.',
      aneddoto: 'La alimenta un cristallo asgardiano che Thor stesso gli aveva regalato. Thor non la prende bene, e la distrugge.',
      colori: ['#8d9399', '#d9a92b', '#ffb03a'] },
    { nome: 'Armatura di Uru', dove: 'Fear Itself', anno: 2011, img: 'assets/armature/uru.webp',
      nota: 'Forgiata dai nani nel metallo del martello di Thor.',
      aneddoto: 'Tony la chiama «Iron Destroyer», perché ricorda il Distruttore, il gigante di metallo di Odino. La prepara a Svartalfheim, il regno dei nani.',
      colori: ['#b9c0c8', '#e0b23a', '#ffb03a'] }
  ],
  // chi altro ha indossato un'armatura, e il Tony «sbagliato»
  speciali: [
    { nome: 'Iron Man 2020', dove: 'Machine Man #2', anno: 1984, img: 'assets/armature/iron-man-2020.webp',
      nota: 'Arno Stark, un parente di Tony che nel futuro fa il mercenario, con due ingranaggi sulle spalle.',
      aneddoto: 'Nel 1984 il 2020 sembrava lontanissimo. Quando è arrivato davvero, la Marvel gli ha dedicato una serie intera, chiamata proprio Iron Man 2020.',
      colori: ['#b3161c', '#d9a92b', '#fff6c9'] },
    { nome: 'Iron Monger', dove: 'Iron Man #200', anno: 1985, img: 'assets/armature/iron-monger.webp',
      nota: 'L\'armatura di Obadiah Stane, enorme e nata per battere Iron Man.',
      aneddoto: 'Stane la fa costruire partendo da alcuni appunti incompleti di Tony. Compare nello stesso numero della Silver Centurion, quella che Tony usa per fermarlo.',
      colori: ['#6f7f92', '#4f5c6b', '#ffd23a'] },
    { nome: 'War Machine', dove: 'Iron Man #281', anno: 1992, img: 'assets/armature/war-machine.webp',
      nota: 'Nera, bianca e piena di armi: la costruisce Tony, poi diventa di Rhodey.',
      aneddoto: 'Due mitragliatrici, un lanciarazzi e una lama laser. In una storia le hanno montato persino due motoseghe.',
      colori: ['#3b4046', '#b9c0c8', '#ff5a4d'] },
    { nome: 'Iron Spider', dove: 'Amazing Spider-Man #529', anno: 2006, img: 'assets/armature/iron-spider.webp',
      nota: 'Rossa e oro, fatta da Tony per Peter Parker.',
      aneddoto: 'Nei fumetti le zampe meccaniche sono tre. Al cinema, in Avengers: Infinity War, sono diventate quattro.',
      colori: ['#b3161c', '#e0b23a', '#ffe9a8'] },
    { nome: 'Rescue', dove: 'Invincible Iron Man #10', anno: 2009, img: 'assets/armature/rescue.webp',
      nota: 'L\'armatura che Tony prepara di nascosto per Pepper.',
      aneddoto: 'Pepper la scopre in un laboratorio segreto mentre sfascia l\'ufficio. Non è fatta per combattere ma per salvare le persone, e infatti Rescue vuol dire «soccorso».',
      colori: ['#b3161c', '#c9ced3', '#8fe3ff'] },
    { nome: 'Superior Iron Man', dove: 'Superior Iron Man #1', anno: 2014, img: 'assets/armature/superior.webp',
      nota: 'Bianca e liquida: un incantesimo ha rovesciato il carattere di Tony, che ora pensa solo a sé.',
      aneddoto: 'Si chiama Endo-Sym ed è ispirata ai simbionti, come Venom. Obbedisce al pensiero e si accende di rosso quando Tony si arrabbia.',
      colori: ['#eef1f4', '#c7ced6', '#4db8ff'] },
    { nome: 'Infamous Iron Man', dove: 'Infamous Iron Man #1', anno: 2016, img: 'assets/armature/infamous.webp',
      nota: 'Dopo Civil War II è il Dottor Destino a prendere il posto di Tony.',
      aneddoto: 'Anche da Iron Man resta Destino: armatura grigia, dettagli verdi e mantello nero col cappuccio. E al cinema, in Avengers: Doomsday, Destino ha il volto di Robert Downey Jr.',
      colori: ['#1c2320', '#9aa3a8', '#7dff9a'] },
    { nome: 'Ironheart', dove: 'Invincible Iron Man #7', anno: 2016, img: 'assets/armature/ironheart.webp',
      nota: 'Riri Williams, quindici anni, ne costruisce una studiando una vecchia armatura di Iron Man.',
      aneddoto: 'Il nome glielo suggerisce Tony, o meglio la sua copia digitale: un\'intelligenza artificiale che le fa da maestro.',
      colori: ['#c02a4a', '#e0b23a', '#ffd9f0'] }
  ],
  film: [
    { nome: 'Mark I', dove: 'Iron Man', anno: 2008, img: 'assets/armature/mark-01.webp',
      nota: 'Costruita in una grotta in Afghanistan, con i pezzi dei missili Stark.',
      aneddoto: 'Non era un effetto digitale: lo Stan Winston Studio la costruì davvero, in metallo e gomma, come costume da indossare sul set.',
      colori: ['#7d8287', '#5f6469', '#ffe9a8'] },
    { nome: 'Mark III', dove: 'Iron Man', anno: 2008, img: 'assets/armature/mark-03.webp',
      nota: 'La prima rossa e oro del cinema, in lega d\'oro e titanio.',
      aneddoto: 'Il Mark II si ghiacciava in quota, da qui la nuova lega. Tony chiede «un po\' di rosso hot rod» e J.A.R.V.I.S. ironizza: così passerà inosservato.',
      colori: ['#c41e1e', '#e0b23a', '#e6fbff'] },
    { nome: 'Mark V', dove: 'Iron Man 2', anno: 2010, img: 'assets/armature/mark-05.webp',
      nota: 'L\'armatura valigetta.',
      aneddoto: 'Happy gliela porta in pista al Gran Premio di Monaco mentre Whiplash attacca: si apre come una valigetta e si monta addosso a Tony in pochi secondi.',
      colori: ['#c9ced3', '#b3161c', '#e6fbff'] },
    { nome: 'Mark VII', dove: 'The Avengers', anno: 2012, img: 'assets/armature/mark-07.webp',
      nota: 'L\'armatura della battaglia di New York.',
      aneddoto: 'Loki scaraventa Tony giù dalla Stark Tower: l\'armatura lo insegue grazie ai bracciali che porta ai polsi e lo avvolge in volo, prima che tocchi terra.',
      colori: ['#c41e1e', '#e0b23a', '#e6fbff'] },
    { nome: 'Mark XLII', dove: 'Iron Man 3', anno: 2013, img: 'assets/armature/mark-42.webp',
      nota: 'Modulare: ogni pezzo vola da solo verso Tony.',
      aneddoto: 'Si aggancia a chiunque Tony scelga: durante l\'attacco alla villa di Malibu la indossa Pepper. Alla fine del film Tony fa esplodere tutte le armature.',
      colori: ['#b3161c', '#e7b93c', '#e6fbff'] },
    { nome: 'Hulkbuster', dove: 'Avengers: Age of Ultron', anno: 2015, img: 'assets/armature/hulkbuster.webp', pos: 'center 62%',
      nota: 'Mark XLIV: costruita con Bruce Banner per fermare Hulk.',
      aneddoto: 'Arriva a pezzi da un satellite in orbita chiamato Veronica. Lo scontro con Hulk a Johannesburg è uno dei più distruttivi dei film Marvel.',
      colori: ['#a8141b', '#d9a92b', '#e6fbff'] },
    { nome: 'Mark L', dove: 'Avengers: Infinity War', anno: 2018, img: 'assets/armature/mark-50.webp',
      nota: 'Nanotecnologia: l\'armatura esce dal reattore sul petto.',
      aneddoto: 'Si forma in un istante e crea armi su misura, perfino uno scudo o un razzo. È ispirata all\'armatura «Bleeding Edge» dei fumetti.',
      colori: ['#9e0f16', '#d9a92b', '#e6fbff'] },
    { nome: 'Mark LXXXV', dove: 'Avengers: Endgame', anno: 2019, img: 'assets/armature/mark-85.webp',
      nota: 'L\'ultima armatura di Tony, quella dello schiocco finale.',
      aneddoto: 'Il suo «Io sono Iron Man» finale fu aggiunto nelle riprese aggiuntive, su idea del montatore Jeffrey Ford: la stessa frase che chiudeva il primo film.',
      colori: ['#b3161c', '#e7b93c', '#e6fbff'] }
  ]
};

/* Canzoni: il link apre la ricerca di Spotify (funziona sempre, anche se cambiano gli album) */
const CANZONI = [
  // ogni brano è nel film, nella scena indicata (controllato su più fonti, dicembre 2026)
  { titolo: 'Back in Black', artista: 'AC/DC', film: 'Iron Man (2008)', scena: 'Apre il film, a bordo dell\'Humvee in Afghanistan.' },
  { titolo: 'Driving with the Top Down', artista: 'Ramin Djawadi', film: 'Iron Man (2008)', scena: 'Dalla colonna sonora originale del primo film.' },
  { titolo: 'Iron Man', artista: 'Black Sabbath', film: 'Iron Man (2008)', scena: 'Sui titoli di coda del primo film.' },
  { titolo: 'Shoot to Thrill', artista: 'AC/DC', film: 'Iron Man 2 (2010)', scena: 'Tony atterra sul palco della Stark Expo. In The Avengers la fa partire dalle casse del Quinjet.' },
  { titolo: 'Another One Bites the Dust', artista: 'Queen', film: 'Iron Man 2 (2010)', scena: 'La festa di compleanno: Tony e Rhodey si sfidano in armatura.' },
  { titolo: 'Robot Rock', artista: 'Daft Punk', film: 'Iron Man 2 (2010)', scena: 'Alla stessa festa, dalla consolle di DJ AM.' },
  { titolo: 'Blue (Da Ba Dee)', artista: 'Eiffel 65', film: 'Iron Man 3 (2013)', scena: 'La festa di Capodanno del 1999 in Svizzera.' },
  { titolo: 'Jingle Bells', artista: 'Joe Williams', film: 'Iron Man 3 (2013)', scena: 'Tony prova per la prima volta l\'armatura Mark 42.', cerca: 'Jingle Bells Bombay Dub Orchestra Joe Williams' },
  { titolo: 'Dear Mr. Fantasy', artista: 'Traffic', film: 'Avengers: Endgame (2019)', scena: 'Sul logo Marvel all\'inizio, e quando Tony e Nebula sono alla deriva nello spazio.' },
  { titolo: 'Portals', artista: 'Alan Silvestri', film: 'Avengers: Endgame (2019)', scena: 'Gli eroi arrivano dai portali per la battaglia finale.' }
];

/* Film: il link apre la pagina del film su Disney+ Italia.
   fumetto: il numero dell'archivio da cui il film prende (lo dice il campo «Al cinema» di quella storia)
   poster: locandina in assets/film/ (senza, si vede una locandina disegnata col numero) */
const FILM = [
  { titolo: 'Iron Man', anno: 2008, fumetto: 1, ruolo: 'Tony costruisce la prima armatura e dice al mondo: «Io sono Iron Man».', id: '6aM2a8mZATiu', poster: 'assets/film/iron-man.webp', saga: true },
  { titolo: 'Iron Man 2', anno: 2010, fumetto: 4, ruolo: 'Il reattore lo sta avvelenando, e arriva Whiplash.', id: 'lXjCr9QmGGQJ', poster: 'assets/film/iron-man-2.webp', saga: true },
  { titolo: 'The Avengers', anno: 2012, fumetto: 2, ruolo: 'Nasce la squadra: la battaglia di New York.', id: '2h6PcHFDbsPy', poster: 'assets/film/avengers.webp' },
  { titolo: 'Iron Man 3', anno: 2013, fumetto: 8, ruolo: 'Natale, il Mandarino e Tony senza armatura.', id: '3s4Ihq7P2c6e', poster: 'assets/film/iron-man-3.webp', saga: true },
  { titolo: 'Avengers: Age of Ultron', anno: 2015, fumetto: 13, ruolo: 'Tony crea Ultron, e deve rimediare.', id: '76IUxY0rNHzt', poster: 'assets/film/age-of-ultron.webp' },
  { titolo: 'Captain America: Civil War', anno: 2016, fumetto: 11, ruolo: 'Tony contro Steve: gli Avengers si dividono.', id: '4ovfyKnnIBCg', poster: 'assets/film/civil-war.webp' },
  { titolo: 'Avengers: Infinity War', anno: 2018, fumetto: 3, ruolo: 'Su Titano, contro Thanos.', id: '1WEuZ7H6y39v', poster: 'assets/film/infinity-war.webp' },
  { titolo: 'Avengers: Endgame', anno: 2019, fumetto: 3, ruolo: 'L\'ultima battaglia: «Io sono Iron Man».', id: 'aRbVJUb2h2Rf', poster: 'assets/film/endgame.webp' },
  // al cinema da dicembre 2026, non ancora su Disney+: niente id → al posto del link compare «Al cinema».
  // spoiler: testo coperto, si legge solo toccando il riquadro
  { titolo: 'Avengers: Doomsday', anno: 2026, fumetto: 13, ruolo: 'Gli Avengers contro il Dottor Destino, che ha il volto di Robert Downey Jr.', id: null, poster: 'assets/film/doomsday.webp',
    spoiler: 'Nell\'ultima scena atterra una capsula della Stark Solutions, e dentro c\'è un altro Tony Stark, arrivato da un universo parallelo.' }
];
const DISNEY_URL = (id) => `https://www.disneyplus.com/it-it/movies/-/${id}`;
const SPOTIFY_URL = (song) => `https://open.spotify.com/search/${encodeURIComponent(song.cerca || `${song.titolo} ${song.artista}`)}`;

/* Curiosità della Home: una scheda alla volta, toccando il nucleo di J.A.R.V.I.S. o scorrendo.
   Ogni voce è stata controllata su più fonti (dicembre 2026); fonte = da dove viene, in breve.
   cat: Fumetti · MCU · Dietro le quinte · Team-up · Bizzarro */
const CURIOSITA = [
  { domanda: "Chi ha disegnato la prima armatura di Iron Man?", cat: 'Fumetti', titolo: 'Nato in quattro', testo: "Iron Man esordisce su Tales of Suspense #39, con copertina datata marzo 1963. Trama di Stan Lee, testi di Larry Lieber, disegni di Don Heck, copertina e armatura di Jack Kirby.", fonte: 'Marvel.com' },
  { domanda: "A chi si ispirò Stan Lee per creare Tony Stark?", cat: 'Fumetti', titolo: 'Un miliardario vero', testo: "Per Tony Stark, Stan Lee si ispirò a Howard Hughes: inventore, aviatore, miliardario e playboy. E il padre di Tony, non a caso, si chiama Howard.", fonte: 'Interviste a Stan Lee' },
  { domanda: "Quando arrivano Pepper e Happy?", cat: 'Fumetti', titolo: 'Arrivano insieme', testo: "Pepper Potts e Happy Hogan debuttano nello stesso numero: Tales of Suspense #45, settembre 1963. Pepper finisce subito anche in copertina.", fonte: 'Marvel.com' },
  { domanda: "Quando compare per la prima volta il Mandarino?", cat: 'Fumetti', titolo: 'Il nemico storico', testo: "Il Mandarino, l'avversario più famoso di Iron Man, compare per la prima volta su Tales of Suspense #50, nel 1964.", fonte: 'Marvel.com' },
  { domanda: "Chi ha indossato l'armatura al posto di Tony?", cat: 'Fumetti', titolo: "L'altro Iron Man", testo: "James Rhodes appare in una sola vignetta su Iron Man #118, nel 1979. Nel 1983 è lui a indossare l'armatura, mentre Tony combatte di nuovo contro l'alcol.", fonte: 'Marvel.com' },
  { domanda: "Tony Stark è mai stato a capo dello S.H.I.E.L.D.?", cat: 'Fumetti', titolo: 'Capo dello S.H.I.E.L.D.', testo: "Dopo Civil War, Tony Stark prende il posto di Nick Fury e diventa direttore dello S.H.I.E.L.D., da The Invincible Iron Man #15 (2007).", fonte: 'Marvel.com' },
  { domanda: "Chi ha disegnato le armature del primo film?", cat: 'Fumetti', titolo: 'Dal fumetto al set', testo: "Adi Granov, il disegnatore di Extremis (2005), fu chiamato come concept artist del film del 2008: progettò le armature Mark II e Mark III. Il suo fumetto fece da guida di stile.", fonte: 'Marvel.com' },
  { domanda: "Chi ha fondato i Vendicatori insieme a Iron Man?", cat: 'Team-up', titolo: 'Vendicatore fondatore', testo: "Iron Man fonda i Vendicatori in Avengers #1 (1963) con Thor, Hulk, Ant-Man e Wasp. Capitan America arriva solo nel #4.", fonte: 'Marvel.com' },
  { domanda: "Chi ha costruito l'Iron Spider nei fumetti?", cat: 'Team-up', titolo: 'Iron Spider', testo: "Nel 2006, su The Amazing Spider-Man #529, Tony costruisce per Peter Parker l'Iron Spider: rossa e oro, con tre zampe meccaniche e la possibilità di planare.", fonte: 'Marvel.com' },
  { domanda: "Quando Tony dà a Peter l'Iron Spider al cinema?", cat: 'Team-up', titolo: 'Il mentore', testo: "Al cinema il legame torna: in Spider-Man: Homecoming (2017) Tony fa da mentore a Peter, e in Avengers: Infinity War gli dà finalmente l'Iron Spider.", fonte: 'Film Marvel Studios' },
  { domanda: "Cosa succede dopo i titoli di coda del primo Iron Man?", cat: 'MCU', titolo: "L'inizio di tutto", testo: "Iron Man (2008) è il primo film del Marvel Cinematic Universe. Dopo i titoli di coda arriva Nick Fury, con Samuel L. Jackson, a parlare dell'Iniziativa Vendicatori.", fonte: 'Marvel Studios' },
  { domanda: "In quanti film Robert Downey Jr. è Tony Stark?", cat: 'MCU', titolo: 'Dieci film', testo: "Robert Downey Jr. è Tony Stark in dieci film: tre Iron Man, quattro Avengers, Civil War, Homecoming e il cameo finale di L'incredibile Hulk (2008).", fonte: 'Filmografia Marvel Studios' },
  { domanda: "Cosa vuol dire J.A.R.V.I.S.?", cat: 'MCU', titolo: 'J.A.R.V.I.S.', testo: "Sta per «Just A Rather Very Intelligent System». La voce è di Paul Bettany, che in Avengers: Age of Ultron (2015) diventa Visione.", fonte: 'Marvel Studios' },
  { domanda: "Qual è l'ultima armatura di Tony al cinema?", cat: 'MCU', titolo: "L'ultima armatura", testo: "L'armatura dello schiocco di dita in Avengers: Endgame (2019) è la Mark 85, l'ultima indossata da Tony al cinema.", fonte: 'Marvel Studios' },
  { domanda: "Da dove viene «Ti amo 3000»?", cat: 'MCU', titolo: 'Ti amo 3000', testo: "Nel copione Tony diceva «Ti voglio bene tantissimo». Downey raccontò ai registi che i suoi figli gli dicevano «Ti amo 3000», e la frase entrò nel film.", fonte: 'Fratelli Russo e sceneggiatori' },
  { domanda: "«Io sono Iron Man» era nel copione?", cat: 'Dietro le quinte', titolo: 'Io sono Iron Man', testo: "La battuta finale del 2008 non era nel copione: Downey la improvvisò. Kevin Feige la tenne, e da lì decise che nel MCU gli eroi non avrebbero avuto identità segrete.", fonte: 'Kevin Feige' },
  { domanda: "Le armature del primo film erano vere?", cat: 'Dietro le quinte', titolo: 'Armature vere', testo: "Per il primo film lo studio di Stan Winston, quello di Terminator e Jurassic Park, costruì armature vere, più un Iron Monger animatronico alto tre metri e pesante 360 chili.", fonte: 'Stan Winston Studio' },
  { domanda: "Perché Capitan America non mangia lo shawarma?", cat: 'Dietro le quinte', titolo: 'Shawarma', testo: "La scena dopo i titoli di The Avengers (2012) fu girata dopo la prima. Chris Evans aveva la barba per Snowpiercer: la nasconde con una protesi sul mento, ed è per questo che non mangia.", fonte: 'Produzione Marvel' },
  { domanda: "Con quali canzoni si apre e si chiude il primo film?", cat: 'Dietro le quinte', titolo: 'Colonna sonora', testo: "Il film del 2008 si apre con «Back in Black» degli AC/DC e si chiude con «Iron Man» dei Black Sabbath, una canzone del 1970 che col personaggio non c'entra nulla.", fonte: 'Crediti del film' },
  { domanda: "Chi è Jarvis nei fumetti?", cat: 'Bizzarro', titolo: 'Il maggiordomo', testo: "Nei fumetti Jarvis non è un'intelligenza artificiale: è Edwin Jarvis, il maggiordomo in carne e ossa di Tony e dei Vendicatori.", fonte: 'Marvel.com' },
  { domanda: "Come chiama Tony Stan Lee nel primo film?", cat: 'Bizzarro', titolo: 'Ciao, Hef', testo: "Nel cameo di Stan Lee in Iron Man (2008), Tony lo saluta scambiandolo per Hugh Hefner. In Iron Man 2 lo scambia per Larry King.", fonte: 'Film Marvel Studios' },
  { domanda: "Com'era animato il cartone del 1966?", cat: 'Bizzarro', titolo: 'Fumetto fotocopiato', testo: "Nel cartone del 1966, The Marvel Super-Heroes, l'animazione era quasi assente: si usavano le tavole originali dei fumetti fotocopiate, muovendo solo una bocca o un braccio.", fonte: 'Grantray-Lawrence, 1966' },
  { domanda: "Perché Tony chiede un cheeseburger?", cat: 'Bizzarro', titolo: 'Il cheeseburger', testo: "Appena tornato dalla prigionia Tony chiede un cheeseburger, ed è un Burger King. Non è solo pubblicità: Downey ha raccontato che fu una sosta da Burger King a convincerlo a smettere con la droga.", fonte: 'Empire, 2008' }
];

/* Il volume del Reading Companion */
const LIBRO = {
  titolo: 'Io sono Iron Man',
  dettagli: 'Edizione 60 anni · Panini Comics · 352 pagine',
  copertina: 'assets/libro.webp',
  copertinaAlt: 'Copertina di «Io sono Iron Man – 60 anni»: Iron Man a braccia conserte, dipinto da Alex Ross',
  // il retro del volume (quarta di copertina); {n} diventa il numero di storie dell'archivio
  retro: 'Sessant\'anni di Iron Man in {n} storie scelte. Dal debutto su Tales of Suspense #39 nel 1963 al Tony Stark di oggi, passando per «Demon in a Bottle», le Armor Wars e Civil War. Da queste pagine il cinema ha preso quasi tutto. In copertina, l\'Iron Man dipinto da Alex Ross.',
  // {n} diventa il numero di storie dell'archivio
  cosa: 'Un\'antologia celebrativa per i sessant\'anni di Iron Man: {n} storie scelte, dal debutto su Tales of Suspense #39 nel 1963 fino al Tony Stark di oggi, per raccontare come è nato e come è cambiato l\'uomo dentro l\'armatura. In copertina, l\'Iron Man dipinto da Alex Ross.',
  perche: 'Sono sessant\'anni di fumetti in un solo volume: le origini nella Guerra fredda, la lotta contro l\'alcol di «Demon in a Bottle», le Armor Wars, Civil War. Da queste storie il cinema ha preso quasi tutto, a partire dal film del 2008. Qui c\'è l\'originale.'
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
      "Gene Colan, arrivato in Marvel nel 1965, firmava «Adam Austin»: lavorava ancora anche per la DC e temeva di essere licenziato."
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
      "Da qui parte la seconda gestione di Michelinie e Layton (#215–250), quella che porterà ad Armor Wars.",
      "Tony indossa ancora l'armatura argentata «Silver Centurion», debuttata in Iron Man #200 (1985)."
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
      "Cly Erwin muore proprio in questo numero, dopo aver ucciso con un colpo alle spalle lo scienziato dell'A.I.M. Yorgon Tykkio.",
      "Il fratello Morley era morto in Iron Man #198 per una bomba piazzata da Obadiah Stane, ma Cly ha sempre dato la colpa a Tony.",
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
      "Barry Windsor-Smith, leggenda del Conan Marvel anni '70 (e più tardi di Weapon X), scrive la storia con Michelinie e ne cura disegni e colori.",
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
      "La prima serie si era chiusa al #332, nel settembre 1996: è la prima volta che Iron Man riparte da un nuovo #1."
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
      "È fatto quasi solo di dialoghi, eppure nel mese di uscita entrò tra i dieci fumetti più venduti, con circa 112.000 copie.",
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
      "È quasi un monologo: alla riunione parla solo Tony, e i suoi ricordi diventano le vignette del numero.",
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
      "A IGN, che gli chiedeva se Tony sarebbe tornato, Bendis rispose di sì, ma senza dire come: «In che forma? Di che taglia? Con quale armatura?»."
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

/* Tavole interne per la prima parte dell'intro (primi piani a inchiostro e in seppia).
   Le copertine dei numeri servono invece per i personaggi e per le immagini dentro le lettere. */
const INTRO_TAVOLE = [
  'assets/archivio/01-iron-man-is-born.webp',
  'assets/archivio/09-tony-cavi.webp',
  'assets/archivio/04-extremis.webp',
  'assets/archivio/08-maschera.webp',
  'assets/archivio/06-go-for-flight.webp',
  'assets/archivio/05-armatura-nera.webp',
  'assets/archivio/10-volo-caccia.webp'
];

/* La tab "Stampa 3D" è momentaneamente sostituita da "Archivio": metti true per riattivarla */
const TAB_STAMPA_ATTIVA = false;

/* Percorso del file STL del segnalibro (da generare con OpenSCAD, vedi README) */
const STL_PATH = 'assets/segnalibro_marco.stl';

/* Chiavi di storage */
const KEY_INTRO = 'intro_vista';      // sessionStorage: intro già vista in questa sessione
const KEY_UNLOCKED = 'unlocked';      // localStorage: "true" se il terminale è stato superato
const KEY_READING = 'reading_v1';     // localStorage: progressi di lettura

/* Tempi dell'intro (ms), ricalcati sull'intro Marvel Studios (2016), in versione corta:
   montaggio velocissimo (tavole a inchiostro rosso → seppia → personaggi a colori) mentre la camera
   arretra → il titolo, una lastra di metallo spessa con le lettere bucate, arriva in 3D e ruota piano →
   lampo e logo rosso a lettere bianche → dissolvenza al buio → l'interfaccia di J.A.R.V.I.S. si compone. Durata ≈ 15 s
   (il tasto "Salta intro" resta sempre disponibile). */
const INTRO_TIMING = {
  sepiaAt: 1700,       // le tavole virano in seppia/oro
  colorAt: 3400,       // i personaggi a colori, in doppia esposizione
  titleAt: 5300,       // fine dello zoom out: la lastra di metallo entra in 3D
  brandAt: 7700,       // lampo: la lastra d'acciaio diventa rossa (lettere sempre bucate)
  glitchAt: 10900,     // "IO SONO MARK" resta leggibile ~2 s, poi MARK glitcha e diventa "IRON MAN"
  outAt: 13600,        // dopo la pausa sul logo (sfondo nero), il logo sparisce (0.9 s)
  darkAt: 14400,       // poi tutto sfuma al buio (0.9 s)
  leaveAt: 15400,      // buio → l'interfaccia di J.A.R.V.I.S. si compone
  cutEvery: [150, 85], // ritmo del montaggio: da 150 ms a 85 ms per immagine (accelera)
  fade: 600,
  reducedHold: 1100    // versione statica: 1.1 s + 0.4 s di fade ≈ 1.5 s
};

/* =====================================================================
   UTILITÀ
   ===================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Gesto col dito: dopo pochi pixel decide l'asse (orizzontale o verticale) e da lì segue solo quello.
   move(asse, dx, dy) → true per bloccare lo scroll della pagina; end(asse, dx, dy, velocità px/ms) */
function onSwipe(el, { ignore = '', move, end }) {
  let s = null;
  el.addEventListener('touchstart', (e) => {
    s = null;
    if (e.touches.length !== 1 || (ignore && e.target.closest(ignore))) return;
    const t = e.touches[0];
    s = { x: t.clientX, y: t.clientY, t: performance.now(), axis: null };
  }, { passive: true });
  el.addEventListener('touchmove', (e) => {
    if (!s) return;
    const t = e.touches[0];
    const dx = t.clientX - s.x, dy = t.clientY - s.y;
    if (!s.axis) {
      if (Math.hypot(dx, dy) < 10) return;
      s.axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y';
    }
    if (move && move(s.axis, dx, dy) === true && e.cancelable) e.preventDefault();
  }, { passive: false });
  el.addEventListener('touchend', (e) => {
    if (!s) return;
    const st = s; s = null;
    const t = e.changedTouches[0];
    const dx = t.clientX - st.x, dy = t.clientY - st.y;
    const v = (st.axis === 'x' ? dx : dy) / Math.max(1, performance.now() - st.t);
    if (end) end(st.axis, dx, dy, v);
  });
  el.addEventListener('touchcancel', () => { if (s && end) end(null, 0, 0, 0); s = null; });
}

/* Posizione in una fila che scorre di lato: solo i segmenti, quanti sono è già scritto nel titolo (Media) */
function railPos(rail, items) {
  const segs = items.map(() => h('i'));
  const pos = h('div', { class: 'rail-pos', 'aria-hidden': 'true' }, h('span', { class: 'rail-segs' }, ...segs));
  let cur = -1;
  const upd = () => {
    const atEnd = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
    const step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : 1;
    const k = atEnd ? items.length - 1 : Math.min(items.length - 1, Math.max(0, Math.round(rail.scrollLeft / (step || 1))));
    if (k === cur) return;
    cur = k;
    segs.forEach((sg, j) => { sg.classList.toggle('is-on', j === k); sg.classList.toggle('is-past', j < k); });
  };
  rail.addEventListener('scroll', upd, { passive: true });
  requestAnimationFrame(upd);
  // ricalcolo quando la fila diventa visibile (sezioni nascoste all'avvio)
  if ('ResizeObserver' in window) new ResizeObserver(() => { cur = -1; upd(); }).observe(rail);
  return items.length > 1 ? pos : null;
}
/* Un oggetto da tenere in mano (il volume, un fumetto): fluttua piano, si inclina sotto il dito
   o verso il mouse e la luce gli scorre sopra (--rx, --ry). flip() lo gira con una molla;
   grab/turn/release servono a girarlo trascinando: al rilascio si ferma sul lato più vicino */
function livingObject(obj, stage) {
  let back = false;
  const side = (on) => { back = on; obj.classList.toggle('is-back', on); obj.dispatchEvent(new CustomEvent('side', { detail: on })); };
  if (prefersReducedMotion()) {
    const flip = (on) => { obj.classList.toggle('is-flipped', on); side(on); };
    return { flip, toggle: () => flip(!back), isBack: () => back, grab() {}, turn() {}, release(dx) { if (Math.abs(dx) > 60) flip(!back); } };
  }
  const p = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, f: 0, vf: 0, tf: 0, kf: 70, from: 0 };
  let mode = 'idle', lastMouse = 0, lastT = 0, raf = 0, visible = false;
  const toTarget = (cx, cy, reach) => {
    const r = obj.getBoundingClientRect();
    p.tx = Math.max(-1, Math.min(1, (cx - (r.left + r.width / 2)) / reach));
    p.ty = Math.max(-1, Math.min(1, (cy - (r.top + r.height / 2)) / reach));
  };
  const frame = (now) => {
    raf = 0;
    const dt = Math.min(0.05, (now - (lastT || now)) / 1000);
    lastT = now;
    if (mode === 'mouse' && now - lastMouse > 3000) mode = 'idle';
    if (mode === 'idle') { p.tx = Math.sin(now / 2300) * 0.35; p.ty = Math.sin(now / 3100) * 0.2; }
    // a passi piccoli: la molla resta stabile anche quando il telefono perde qualche fotogramma
    for (let left = dt; left > 0; left -= 0.012) {
      const d = Math.min(left, 0.012);
      const k = mode === 'touch' ? 140 : 40, c = 2 * Math.sqrt(k) * 0.7;
      p.vx += (k * (p.tx - p.x) - c * p.vx) * d; p.vy += (k * (p.ty - p.y) - c * p.vy) * d;
      p.x += p.vx * d; p.y += p.vy * d;
      // il giro: una molla un po' morbida, che arriva con un piccolo rimbalzo
      const cf = 2 * Math.sqrt(p.kf) * 0.62;
      p.vf += (p.kf * (p.tf - p.f) - cf * p.vf) * d; p.f += p.vf * d;
    }
    obj.style.setProperty('--flip', `${p.f.toFixed(2)}deg`);
    const nowBack = Math.cos(p.f * Math.PI / 180) < 0;
    if (nowBack !== back) side(nowBack);
    obj.style.setProperty('--rx', p.x.toFixed(3));
    obj.style.setProperty('--ry', p.y.toFixed(3));
    obj.style.setProperty('--fy', `${(Math.sin(now / 1700) * 5).toFixed(2)}px`);
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const run = () => { if (!raf && visible && !document.hidden) { lastT = 0; raf = requestAnimationFrame(frame); } };
  obj.classList.add('is-live');
  // se arrivano più avvisi insieme vale l'ultimo: il primo può essere già vecchio
  new IntersectionObserver((all) => { visible = all[all.length - 1].isIntersecting; run(); }).observe(obj);
  document.addEventListener('visibilitychange', run);
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || mode === 'touch' || !visible) return;
    mode = 'mouse'; lastMouse = performance.now(); toTarget(e.clientX, e.clientY, 500);
  }, { passive: true });
  // col dito: si inclina sotto il dito finché lo si tiene, poi torna a fluttuare
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    mode = 'touch'; toTarget(e.clientX, e.clientY, obj.offsetWidth / 1.4);
  });
  stage.addEventListener('pointermove', (e) => { if (mode === 'touch') toTarget(e.clientX, e.clientY, obj.offsetWidth / 1.4); });
  const letGo = () => { if (mode === 'touch') mode = 'idle'; };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => stage.addEventListener(t, letGo));
  const half = (deg) => Math.round(deg / 180) * 180;
  return {
    isBack: () => back,
    flip(on) { p.kf = 70; const base = Math.round(p.tf / 360) * 360; p.tf = base + (on ? 180 : 0); run(); },
    toggle() { p.kf = 70; p.tf = half(p.tf) + 180; run(); },
    reset() { p.f = p.tf = p.vf = 0; obj.style.setProperty('--flip', '0deg'); side(false); },
    grab() { p.from = p.f; p.kf = 320; },
    turn(dx) { p.tf = p.from + dx * 0.62; run(); },
    // un colpetto veloce basta a girarlo, altrimenti torna sul lato più vicino
    release(dx, v) {
      p.kf = 70;
      const start = half(p.from);
      const go = Math.abs(v) > 0.45 ? Math.sign(v) * 180 : 0;
      p.tf = go ? start + go : half(p.from + dx * 0.62);
      run();
    },
  };
}
/* RILIEVO · le immagini dei fumetti su due livelli: dietro la tavola senza la figura, davanti la figura
   ritagliata, un po' più grande, che esce dal riquadro. I file stanno in assets/rilievo/ (<nome>-dietro e
   <nome>-davanti; le copertine dell'Archivio sono n01…n15). Un'immagine che non è qui si vede piatta, come prima.
   [larghezza, altezza, origine x %, origine y %, ingrandimento, lati dove la figura è già tagliata dalla tavola] */
const RILIEVO = {
  'n01': [732, 1060, 71, 56, 1.15, ''],
  'n02': [900, 1312, 10, 80, 1.07, ''],
  'n03': [400, 586, 89, 25, 1.133, ''],
  'n04': [258, 397, 0, 100, 1.07, 'blr'],
  'n05': [400, 615, 46, 17, 1.15, ''],
  'n06': [400, 615, 0, 24, 1.15, 'l'],
  'n07': [323, 500, 33, 16, 1.104, ''],
  'n08': [399, 501, 52, 100, 1.15, 'b'],
  'n09': [323, 500, 50, 100, 1.07, 'blr'],
  'n10': [900, 1384, 100, 100, 1.098, 'br'],
  'n11': [839, 1280, 100, 14, 1.098, 'r'],
  'n12': [550, 835, 100, 100, 1.07, 'br'],
  'n13': [323, 500, 0, 42, 1.15, 'l'],
  'n14': [650, 1000, 54, 100, 1.08, ''],
  'n15': [665, 1000, 40, 70, 1.08, ''],
  'arctic': [900, 591, 50, 45, 1.05, ''],
  'bleeding-edge': [593, 900, 13, 67, 1.07, ''],
  'dorata': [399, 501, 50, 55, 1.118, ''],
  'extremis': [593, 900, 85, 100, 1.072, 'b'],
  'grigia': [250, 356, 60, 69, 1.101, ''],
  'hulkbuster-fumetto': [658, 1000, 55, 100, 1.092, 'b'],
  'infamous': [657, 892, 60, 100, 1.07, 'b'],
  'iron-man-2020': [653, 1000, 52, 9, 1.07, ''],
  'iron-monger': [671, 1000, 100, 10, 1.07, 'r'],
  'iron-spider': [656, 1000, 38, 17, 1.129, ''],
  'ironheart': [650, 1000, 53, 24, 1.123, ''],
  'modular': [363, 550, 46, 100, 1.15, 'b'],
  'rescue': [660, 1000, 60, 95, 1.15, ''],
  'rosso-oro': [612, 603, 0, 100, 1.139, 'bl'],
  'silver-centurion': [495, 619, 50, 40, 1.06, ''],
  'space': [661, 1000, 100, 100, 1.07, 'br'],
  'stealth': [756, 1000, 93, 28, 1.07, ''],
  'superior': [633, 801, 0, 100, 1.07, 'b'],
  'telepresence': [359, 557, 54, 100, 1.128, 'b'],
  'thorbuster': [506, 780, 26, 100, 1.07, 'b'],
  'uru': [595, 795, 100, 100, 1.079, 'br'],
  'war-machine': [695, 1000, 0, 100, 1.07, 'bl']
};
const rilievoOf = (src) => {
  const m = /(storie|armature)\/([\w-]+)\.webp$/.exec(src || '');
  const key = m && (m[1] === 'storie' ? `n${m[2]}` : m[2]);
  return key && RILIEVO[key] ? { key, data: RILIEVO[key] } : null;
};
/* I due livelli: { dietro, davanti, ar } oppure null. Se un file manca torna l'immagine intera */
function rilievo(src, { alt = '', loading = 'lazy', cls = '' } = {}) {
  const r = rilievoOf(src);
  if (!r) return null;
  const [w, ht, ox, oy, sc, cut] = r.data;
  // dove la tavola taglia la figura, il taglio resta fermo sul bordo; sugli altri lati è libera di uscire
  const side = (k) => (cut.includes(k) ? '0' : '-30%');
  const slack = (a, b) => (cut.includes(a) === cut.includes(b) ? '0%' : cut.includes(b) ? '1.5%' : '-1.5%');
  const amp = (a, b) => (cut.includes(a) || cut.includes(b) ? '1.4%' : '2.6%');
  const file = (k) => `assets/rilievo/${r.key}-${k}.webp`;
  const dietro = h('img', { class: cls, src: file('dietro'), alt, loading, decoding: 'async', draggable: 'false' });
  const fig = h('img', { class: 'ril-fig', src: file('davanti'), alt: '', loading, decoding: 'async', draggable: 'false',
    style: `transform-origin:${ox}% ${oy}%;--s:${sc};--sx:${slack('l', 'r')};--sy:${slack('t', 'b')};--ax:${amp('l', 'r')};--ay:${amp('t', 'b')}` });
  const davanti = h('span', { class: 'ril-clip', 'aria-hidden': 'true', style: `clip-path:inset(${side('t')} ${side('r')} ${side('b')} ${side('l')})` }, fig);
  const flat = () => { davanti.remove(); if (!dietro.src.endsWith(src)) dietro.src = src; };
  dietro.addEventListener('error', flat, { once: true });
  fig.addEventListener('error', flat, { once: true });
  return { dietro, davanti, ar: (w / ht).toFixed(4) };
}
/* Un riquadro intero in rilievo, grande quanto dice il CSS */
function rilievoBox(src, opts) {
  const r = rilievo(src, opts);
  return r && h('span', { class: 'ril', style: `--ar:${r.ar}` }, r.dietro, r.davanti);
}
/* Scorrendo la fila (o passandoci col mouse) lo sfondo e la figura si spostano in modo diverso: è questo che dà la profondità.
   --px, --py vanno da -1 a 1 */
function rilievoRail(rail) {
  if (prefersReducedMotion()) return;
  let raf = 0;
  const upd = () => {
    raf = 0;
    const R = rail.getBoundingClientRect();
    if (!R.width || R.bottom < -100 || R.top > window.innerHeight + 100) return;
    for (const li of rail.children) {
      const b = li.getBoundingClientRect();
      if (b.right < R.left - 60 || b.left > R.right + 60) continue;
      li.style.setProperty('--px', Math.max(-1, Math.min(1, ((b.left + b.width / 2) - (R.left + R.width / 2)) / (R.width * 0.5))).toFixed(3));
    }
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(upd); };
  rail.addEventListener('scroll', ask, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(ask).observe(rail);
  ask();
  let over = null;
  const leave = () => { if (over) { over.classList.remove('is-tilt'); over.style.removeProperty('--py'); over = null; ask(); } };
  rail.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const li = e.target.closest('li');
    if (li !== over) { leave(); over = li; li?.classList.add('is-tilt'); }
    if (!li) return;
    const b = li.getBoundingClientRect();
    li.style.setProperty('--px', (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3));
    li.style.setProperty('--py', (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3));
  });
  rail.addEventListener('pointerleave', leave);
}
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

/* Distanza di Levenshtein: quante lettere cambiare per passare da a a b */
function distanza(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

/* Confronto tollerante, dopo la normalizzazione:
   1) uguale a una variante (anche ignorando gli spazi: "J. A. R. V. I. S." = "jarvis");
   2) contiene la variante come sequenza di parole intere ("è dottor destino");
   3) piccoli errori di battitura: 1 lettera fino a 7 caratteri, 2 lettere oltre ("tales of suspanse"). */
function rispostaCorretta(input, varianti) {
  const a = normalizza(input);
  if (!a) return false;
  const compatta = (s) => s.replace(/\s/g, '');
  return varianti.some((variante) => {
    const v = normalizza(variante);
    if (!v) return false;
    if (a === v || compatta(a) === compatta(v) || ` ${a} `.includes(` ${v} `)) return true;
    const tolleranza = v.length >= 8 ? 2 : v.length >= 4 ? 1 : 0;
    return tolleranza > 0 && distanza(compatta(a), compatta(v)) <= tolleranza;
  });
}

/* Risposta incompleta: contiene una delle parole "quasi" */
function rispostaQuasi(input, parole = []) {
  const a = ` ${normalizza(input)} `;
  return parole.some((p) => a.includes(` ${normalizza(p)} `));
}

/* Richieste di aiuto scritte nella chat */
function chiedeAiuto(input) {
  const a = normalizza(input);
  return !a.replace(/\s/g, '') || /^(aiuto|help|indizio|suggerimento|hint|non lo so|non so|boh|mah|non ricordo|dammi un indizio|un indizio|aiutami)$/.test(a);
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

/* Immagini dell'intro: prima le tavole (aprono il montaggio), poi le copertine, che servono qualche
   secondo dopo. Con una rete lenta si aspetta il minimo per partire bene; le altre entrano strada facendo. */
const introImages = (() => {
  const first = Array.isArray(INTRO_IMAGES) ? INTRO_IMAGES : INTRO_TAVOLE;
  const second = Array.isArray(INTRO_IMAGES) ? [] : STORIES.map((s) => s.img).filter(Boolean);
  const need = Math.min(5, first.length) + Math.min(3, second.length);
  const loaded = [];
  const subs = new Set();
  let started = false;
  let pending = first.length + second.length;

  const load = (src) => new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.alt = '';
    const settle = (ok) => {
      pending -= 1;
      if (ok) loaded.push(img);
      subs.forEach((f) => f(ok ? img : null));
      resolve();
    };
    img.onload = () => settle(true);
    img.onerror = () => settle(false);
    img.src = src;
  });

  return {
    /* risolve quando ce n'è abbastanza (o sono finite, o è passato troppo tempo) con quelle già arrivate */
    ready(onProgress, timeout = 15000) {
      if (!started) {
        started = true;
        Promise.all(first.map(load)).then(() => second.forEach(load));
      }
      return new Promise((resolve) => {
        const done = () => { clearTimeout(timer); subs.delete(check); resolve(loaded.slice()); };
        const check = () => {
          onProgress(Math.min(1, loaded.length / need));
          if (loaded.length >= need || pending <= 0) done();
        };
        const timer = setTimeout(done, timeout);
        subs.add(check);
        check();
      });
    },
    /* chiama f per ogni immagine che arriva dopo; restituisce la funzione per smettere */
    onLate(f) {
      const g = (img) => { if (img) f(img); };
      subs.add(g);
      return () => subs.delete(g);
    }
  };
})();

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

/* Dopo l'intro: dashboard se già sbloccato, altrimenti terminale.
   fromIntro: l'intro è appena finita (sito appena aperto) → la Home si carica pezzo per pezzo */
function afterIntro(fromIntro = false) {
  if (storage.get('local', KEY_UNLOCKED) === 'true') Dashboard.show({ boot: fromIntro });
  else Terminal.start();
}
const afterIntroPlayed = () => afterIntro(true);

/* =====================================================================
   FASE 1 · INTRO "Marvel Studios"
   Una sequenza di inquadrature (tavole e copertine) con la camera che arretra,
   poi il titolo (lettere bucate: dentro si vede il montaggio) e la dissolvenza al buio.
   ===================================================================== */
const Intro = (() => {
  const root = $('#intro');
  const stage = $('#intro-stage');
  const fx = $('#intro-fx');
  const logoHost = $('#intro-logo');
  const subText = $('#intro-sub');
  let timers = [];
  let running = false;
  let onDone = null;
  let runNo = 0;

  const rnd = (a, b) => a + Math.random() * (b - a);
  let reel = null;   // { panels: [el], heroes: [el] } inquadrature già pronte nel DOM
  let stopLate = () => {};
  let rafId = 0;
  let t0 = 0;
  let lastCut = 0;
  let shown = null;
  let ghost = null;
  let pi = 0;
  let hi = 0;
  let swap = null; // la parola del sottotitolo che glitcha (MARK → IRON MAN)

  /* Prepara una volta tutte le inquadrature: durante l'animazione si cambiano solo classi
     (niente elementi creati al volo = niente scatti) */
  function buildReel(images) {
    const isTavola = (i) => INTRO_TAVOLE.some((t) => i.src.endsWith(t));
    const tavole = images.filter(isTavola);
    const cover = images.filter((i) => !tavole.includes(i));
    const make = (img) => {
      const el = h('div', { class: 'shot' }, img.cloneNode());
      stage.append(el);
      return el;
    };
    reel = {
      panels: (tavole.length >= 3 ? tavole : images).map(make),
      heroes: (cover.length ? cover : images).map(make)
    };
    // quelle arrivate a montaggio già partito si aggiungono in coda, quando sono pronte da mostrare
    const mine = reel;
    stopLate();
    stopLate = introImages.onLate((img) => {
      const add = () => { if (running && reel === mine) (isTavola(img) ? mine.panels : mine.heroes).push(make(img)); };
      if (img.decode) img.decode().then(add, add); else add();
    });
  }

  /* Uno stacco di montaggio: nuova inquadratura con un'inquadratura leggermente diversa ogni volta */
  function cut(el, double) {
    if (ghost) ghost.classList.remove('is-ghost');
    if (shown) {
      shown.classList.remove('is-on');
      if (double) { ghost = shown; ghost.classList.add('is-ghost'); } else ghost = null;
    }
    el.style.transform = `translate(${rnd(-4, 4).toFixed(1)}%, ${rnd(-4, 4).toFixed(1)}%) scale(${rnd(1.05, 1.25).toFixed(2)})`;
    el.classList.add('is-on');
    shown = el;
  }

  function loop(ts) {
    if (!t0) t0 = ts;
    const t = ts - t0;
    const T = INTRO_TIMING;
    const k = Math.min(1, t / T.titleAt);
    if (t >= T.darkAt) return; // al buio il montaggio si ferma
    const every = t >= T.titleAt ? 180 : T.cutEvery[0] - (T.cutEvery[0] - T.cutEvery[1]) * k * (2 - k);
    if (ts - lastCut >= every) {
      lastCut = ts;
      if (t < T.colorAt) cut(reel.panels[pi++ % reel.panels.length], false);
      else cut(reel.heroes[hi++ % reel.heroes.length], t < T.titleAt && Math.random() < 0.6);
    }
    rafId = requestAnimationFrame(loop);
  }

  /* Scritte da tavola che passano in trasparenza (come le didascalie nell'intro Marvel) */
  function caption(word, top) {
    if (!word) return;
    const el = h('span', { class: 'intro-caption', text: word });
    el.style.cssText = `top:${top}%;--cx:${rnd(-6, 6).toFixed(0)}%`;
    fx.append(el);
    at(1800, () => el.remove());
  }

  function play() {
    const T = INTRO_TIMING;
    root.classList.add('look-ink');
    rafId = requestAnimationFrame(loop);
    at(400, () => caption(INTRO_FLASH_WORDS[0], 30));
    at(T.sepiaAt, () => {
      root.classList.replace('look-ink', 'look-sepia');
      caption(INTRO_FLASH_WORDS[1], 62);
    });
    at(T.colorAt, () => {
      root.classList.replace('look-sepia', 'look-color');
      caption(INTRO_FLASH_WORDS[2], 38);
    });
  }

  /* --- Logo: una lastra di metallo spazzolato con le lettere bucate, con uno spessore vero ---
     Davanti la faccia (SVG), dietro una pila di copie sempre più scure che fanno da fianchi.
     Le lettere sono buchi veri: attraverso si vede il montaggio, come nel resto dello sfondo. */
  /* Logo alla Marvel: Anton maiuscolo, spaziatura strettissima (-0,05 em), allungato in altezza del 112%,
     poco rosso intorno (margine ≈ 7% dell'altezza). cap = altezza delle maiuscole, misurata col font vero. */
  const LOGO = { fs: 100, stretch: 1.12, pad: 0.07, padXk: 1.3, depth: 26, spacing: -0.05 };
  function logoMetrics() {
    let ascent = 73.5; // altezza maiuscole di Anton a 100px, se la misura non è disponibile
    let width = 346;   // larghezza del titolo senza spaziatura
    try {
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.font = `${LOGO.fs}px Anton`;
      const m = ctx.measureText(INTRO_TITLE);
      if (m.actualBoundingBoxAscent > 0) ascent = m.actualBoundingBoxAscent;
      if (m.width > 0) width = m.width;
    } catch (_) { /* resta il valore di riserva */ }
    const cap = ascent * LOGO.stretch;
    const H = cap / (1 - LOGO.pad * 2);
    const padY = H * LOGO.pad;
    const padX = padY * LOGO.padXk;
    // la spaziatura la contiamo noi: Safari e Chrome la misurano in modo diverso dentro l'SVG
    const W = Math.ceil(width + LOGO.spacing * LOGO.fs * (INTRO_TITLE.length - 1) + padX * 2);
    return { cap, H, padY, padX, W };
  }
  /* Anton può arrivare tardi: se le misure non sono più quelle usate, la lastra si rifà */
  let builtW = 0;
  function refitLogo() {
    if (running && logoMetrics().W !== builtW) buildLogo();
  }
  const svgEl = (tag, attrs = {}) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
    return e;
  };

  function buildLogo() {
    const { fs, stretch, depth } = LOGO;
    const { cap, H, padY, padX, W } = logoMetrics();
    builtW = W;
    const base = padY + cap; // linea di base: le lettere si allungano verso l'alto da qui
    const text = (attrs = {}) => {
      const t = svgEl('text', {
        x: padX, y: base, 'font-size': fs, class: 'logo-text',
        transform: `matrix(1 0 0 ${stretch} 0 ${(-(stretch - 1) * base).toFixed(2)})`,
        ...attrs,
      });
      t.textContent = INTRO_TITLE;
      return t;
    };
    // una lastra: rettangolo bucato dalle lettere (id diversi per ogni copia)
    const plate = (id, cls, fill, extra = []) => {
      const svg = svgEl('svg', { class: cls, viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' });
      svg.style.aspectRatio = `${W} / ${H}`;
      const defs = svgEl('defs');
      const mask = svgEl('mask', { id: `cut-${id}`, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H });
      mask.append(svgEl('rect', { width: W, height: H, fill: '#fff' }), text({ fill: '#000' }));
      defs.append(mask);
      svg.append(defs, svgEl('rect', { width: W, height: H, fill, mask: `url(#cut-${id})` }), ...extra);
      return svg;
    };

    // faccia: acciaio spazzolato, smusso sul bordo e dentro le lettere, riflesso che passa
    const face = plate('face', 'intro-logo', 'url(#logo-metal)');
    face.setAttribute('role', 'img');
    face.setAttribute('aria-label', INTRO_TITLE);
    face.removeAttribute('aria-hidden');
    const defs = face.querySelector('defs');
    const metal = svgEl('linearGradient', { id: 'logo-metal', x1: 0, y1: 0, x2: 0.25, y2: 1 });
    [[0, '#f2f3f5'], [0.22, '#b4b9bf'], [0.45, '#e8eaec'], [0.52, '#8d939a'], [0.78, '#c5c9ce'], [1, '#7a8087']]
      .forEach(([o, c]) => metal.append(svgEl('stop', { offset: o, 'stop-color': c })));
    const bevel = svgEl('linearGradient', { id: 'logo-bevel', x1: 0, y1: 0, x2: 0, y2: 1 });
    [[0, '#ffffff'], [0.5, '#9aa0a6'], [1, '#2e3135']]
      .forEach(([o, c]) => bevel.append(svgEl('stop', { offset: o, 'stop-color': c })));
    const sheenGrad = svgEl('linearGradient', { id: 'logo-sheen-grad', x1: 0, x2: 1, y1: 0, y2: 0 });
    [[0, 0], [0.5, 0.75], [1, 0]].forEach(([o, a]) =>
      sheenGrad.append(svgEl('stop', { offset: o, 'stop-color': '#fff', 'stop-opacity': a })));
    defs.append(metal, bevel, sheenGrad);
    const sheen = svgEl('g', { mask: 'url(#cut-face)' });
    sheen.append(svgEl('rect', { class: 'logo-sheen', width: W * 0.35, height: H, fill: 'url(#logo-sheen-grad)' }));
    face.append(
      svgEl('rect', { class: 'logo-edge', x: 1.5, y: 1.5, width: W - 3, height: H - 3 }),
      text({ class: 'logo-text logo-inner' }),
      // il logo finale: la lastra diventa rossa, le lettere restano bucate (dentro, il montaggio)...
      svgEl('rect', { class: 'logo-red', width: W, height: H, mask: 'url(#cut-face)' }),
      sheen,
      // ...finché lo sfondo non è diventato nero: allora le lettere si riempiono di bianco
      text({ class: 'logo-text logo-white' }),
      text({ class: 'logo-text logo-measure' })
    );

    // spessore: copie dal grigio acciaio al quasi nero, ognuna un po' più indietro.
    // Il primo strato dietro la faccia è chiaro (lo spigolo che prende luce), poi si scurisce.
    const layers = [];
    for (let i = depth; i >= 1; i--) {
      const k = (i - 1) / (depth - 1);
      const light = i === 1 ? 70 : Math.round(54 - k * 38);
      const l = plate(`d${i}`, 'logo-depth', `hsl(212 7% ${light}%)`);
      // al lampo i fianchi passano dal grigio acciaio al rosso scuro (stessa luce, altra tinta)
      l.lastChild.style.fill = `hsl(var(--dh, 212) var(--ds, 7%) calc(${light}% * var(--dk, 1)))`;
      l.style.transform = `translateZ(calc(var(--lh) * ${(-i * 0.019).toFixed(3)}))`;
      layers.push(l);
    }
    logoHost.replaceChildren(...layers, face);
  }

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function clearAll() {
    clearTimers();
    cancelAnimationFrame(rafId);
    stopLate();
    cancelHold();
    document.removeEventListener('keydown', onKey);
  }

  function onKey(e) {
    if (e.key === 'Escape') skip();
  }

  function skip() { finish(true); }

  /* "Salta intro" va tenuto premuto ~0,8 s: un tocco per sbaglio non interrompe niente.
     Da tastiera (Invio/Spazio sul bottone, o Esc) salta subito. */
  const skipBtn = $('#intro-skip');
  const HOLD_MS = 800;
  let holdTimer = 0;
  function cancelHold() {
    clearTimeout(holdTimer);
    skipBtn.classList.remove('is-holding');
  }
  skipBtn.style.setProperty('--hold-ms', `${HOLD_MS}ms`);
  skipBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    try { skipBtn.setPointerCapture(e.pointerId); } catch (_) { /* puntatore già rilasciato */ }
    skipBtn.classList.add('is-holding');
    holdTimer = setTimeout(skip, HOLD_MS);
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => skipBtn.addEventListener(t, cancelHold));
  skipBtn.addEventListener('contextmenu', (e) => e.preventDefault()); // niente menu del tocco lungo
  skipBtn.addEventListener('click', (e) => { if (e.detail === 0) skip(); }); // solo da tastiera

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
      stage.textContent = '';
      fx.textContent = '';
    }, fade + 30);
  }

  function at(ms, fn) {
    timers.push(setTimeout(fn, ms));
  }

  function start(done) {
    clearAll();
    onDone = done;
    running = true;
    reel = null;
    shown = ghost = null;
    t0 = lastCut = 0;
    pi = hi = 0;
    stage.textContent = '';
    fx.textContent = '';

    // "IO SONO" fisso + la parola che cambia (larga quanto la più lunga, così niente salta)
    const S = INTRO_SUBTITLE;
    swap = h('span', { class: 'sub-swap', 'data-text': S.da, text: S.da });
    subText.replaceChildren(
      h('span', { class: 'sub-fixed', text: S.prima }),
      swap
    );
    subText.setAttribute('aria-label', `${S.prima} ${S.a}`);
    root.style.setProperty('--intro-total', `${INTRO_TIMING.leaveAt}ms`);
    root.style.setProperty('--pull', `${INTRO_TIMING.titleAt + 400}ms`);
    root.style.setProperty('--drift', `${INTRO_TIMING.outAt - INTRO_TIMING.titleAt - 2400 + 900}ms`);
    root.className = 'intro';
    root.hidden = false;
    buildLogo();
    document.documentElement.classList.add('no-scroll');
    document.addEventListener('keydown', onKey);

    if (prefersReducedMotion()) {
      // Versione statica: solo il titolo con dissolvenza (~1.5 s in tutto)
      root.classList.add('phase-title', 'phase-brand');
      swap.textContent = INTRO_SUBTITLE.a;
      at(INTRO_TIMING.reducedHold, () => finish(false));
      return;
    }

    // Attende le immagini e il font del titolo, poi parte la sequenza.
    // Se ci vuole più di un attimo compare una riga sottile che si riempie
    const bar = $('#intro-load');
    bar.style.setProperty('--p', '0');
    at(500, () => root.classList.add('is-loading'));
    const fontReady = document.fonts && document.fonts.load
      ? Promise.race([Promise.all([document.fonts.load('1em Anton'), document.fonts.load('1em "Bebas Neue"')]), new Promise((r) => setTimeout(r, 700))])
      : Promise.resolve();
    const myRun = ++runNo;
    Promise.all([introImages.ready((p) => bar.style.setProperty('--p', p.toFixed(3))), fontReady]).then(([images]) => {
      if (!running || myRun !== runNo) return; // saltata o rilanciata nel frattempo
      buildLogo(); // di nuovo, ora che Anton è caricato: misure esatte
      if (!images.length) { clearTimers(); root.classList.remove('is-loading'); root.classList.add('is-running', 'phase-title'); at(INTRO_TIMING.reducedHold * 2, () => finish(false)); return; }
      buildReel(images);
      // decodifica in anticipo tutte le inquadrature: il primo stacco non deve aspettare
      const decoding = [...stage.querySelectorAll('img')].map((i) => (i.decode ? i.decode().catch(() => {}) : null));
      Promise.race([Promise.all(decoding), new Promise((r) => setTimeout(r, 600))]).then(() => {
        if (!running || myRun !== runNo) return;
        clearTimers();
        root.classList.remove('is-loading');
        root.classList.add('is-running');
        play();
        schedule();
      });
    });
  }

  /* MARK si guasta per mezzo secondo (lettere a caso, colori sfasati) e diventa IRON MAN */
  function glitch() {
    const { da, a } = INTRO_SUBTITLE;
    const chars = 'ABCDEFGHIKLMNORSTUVXZ0123456789#%&';
    const steps = 11;
    swap.classList.add('is-glitching');
    for (let k = 1; k <= steps; k++) {
      at(k * 48, () => {
        if (k === steps) {
          swap.textContent = a;
          swap.dataset.text = a;
          at(140, () => swap.classList.remove('is-glitching'));
          return;
        }
        // la lunghezza passa da quella di MARK a quella di IRON MAN, le lettere "vere" emergono man mano
        const len = Math.round(da.length + (a.length - da.length) * (k / steps));
        let out = '';
        for (let i = 0; i < len; i++) {
          const real = a[i] || ' ';
          out += Math.random() < k / steps ? real : (real === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]);
        }
        swap.textContent = out;
        swap.dataset.text = out;
      });
    }
  }

  /* Titolo, buio e uscita, a partire dall'inizio del montaggio */
  function schedule() {
    // la misura si ricontrolla appena prima che la lastra entri in scena
    at(INTRO_TIMING.titleAt - 250, refitLogo);
    at(INTRO_TIMING.titleAt, () => root.classList.add('phase-title'));
    at(INTRO_TIMING.brandAt, () => root.classList.add('phase-brand'));
    at(INTRO_TIMING.glitchAt, glitch);
    at(INTRO_TIMING.outAt, () => root.classList.add('phase-out'));
    at(INTRO_TIMING.darkAt, () => root.classList.add('phase-dark'));
    // a schermo già nero: via montaggio e lastra 3D, così il passaggio alla chat non scatta
    at(INTRO_TIMING.leaveAt - 120, () => {
      cancelAnimationFrame(rafId);
      root.classList.add('phase-black');
    });
    at(INTRO_TIMING.leaveAt, () => finish(false));
  }

  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', refitLogo);

  return { start };
})();

/* =====================================================================
   FASE 2 · TERMINALE J.A.R.V.I.S.
   ===================================================================== */
const Terminal = (() => {
  const el = {
    root: $('#terminal'),
    jv: $('#terminal .jv'),
    log: $('#jv-log'),
    orb: $('#jv-orb'),
    status: $('#jv-status'),
    counter: $('#q-counter'),
    steps: $('#q-steps'),
    quick: $('#jv-quick'),
    form: $('#q-form'),
    field: $('#jv-field'),
    input: $('#q-input'),
    submit: $('#q-submit'),
    granted: $('#access-granted')
  };

  let mode = 'welcome';  // welcome → question → explain → done
  let index = 0;
  let errors = 0;
  let hintsGiven = 0;
  let rulesSaid = false;
  let results = [];      // esito per domanda: 'clean' | 'helped' | 'revealed'
  const lastLine = new Map();
  let busy = true;       // true mentre J.A.R.V.I.S. "parla" (niente invii)
  let typing = null;     // macchina da scrivere in corso
  let timers = [];
  let runId = 0;         // invalida le sequenze asincrone dopo un reset

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const sleep = (ms) => new Promise((resolve) => later(resolve, prefersReducedMotion() ? 0 : ms));

  /* Una frase a caso dalla lista, mai la stessa due volte di fila */
  function pick(list) {
    let n;
    do { n = Math.floor(Math.random() * list.length); } while (n === lastLine.get(list) && list.length > 1);
    lastLine.set(list, n);
    return list[n];
  }

  function natale() {
    const d = new Date();
    const m = d.getMonth();
    const g = d.getDate();
    if (m === 11 && g === 25) return 'Oggi è Natale';
    if (m === 11 && g === 24) return 'È la vigilia di Natale';
    if ((m === 11 && g > 25) || (m === 0 && g <= 6)) return 'Siamo ancora in pieno Natale';
    return 'Natale è alle porte';
  }

  function scrollToEnd() {
    el.log.scrollTo({ top: el.log.scrollHeight, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  function setStatus(text) { el.status.textContent = text; }
  function setSpeaking(on) {
    el.orb.classList.toggle('is-speaking', on);
    el.jv.classList.toggle('is-speaking', on);
  }

  /* Il campo è sempre scrivibile, anche mentre J.A.R.V.I.S. parla: si blocca solo l'invio.
     Mai "disabled" o "readonly": su iPhone un campo toccato mentre è bloccato non apre più la tastiera */
  function setInputEnabled(on) {
    el.form.classList.toggle('is-waiting', !on);
    el.submit.setAttribute('aria-disabled', String(!on));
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
      target.classList.add('is-typing');
      const id = setInterval(() => {
        i += 2;
        target.textContent = text.slice(0, i);
        if (i % 12 === 0) el.log.scrollTop = el.log.scrollHeight;
        if (i >= text.length) typing.complete();
      }, speed);
      typing = {
        complete() {
          clearInterval(id);
          target.textContent = text;
          target.classList.remove('is-typing');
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
  const SIDE = (kind) => (kind === 'user' ? 'user' : 'jarvis');
  function addMessage(kind, { text = '', chip = '', level = '', img = '' } = {}) {
    const body = h('p', { class: 'msg-text', text });
    const head = chip
      ? h('span', { class: 'msg-chip' }, h('span', { text: chip }), level ? h('b', { class: 'msg-level', 'data-level': level, text: level.toLowerCase() }) : null)
      : null;
    const pic = img ? h('img', { class: 'msg-img', src: img, alt: '', decoding: 'async' }) : null;
    const msg = h('li', { class: `msg msg-${kind}${img ? ' has-img' : ''}`, 'data-side': SIDE(kind) }, pic, h('div', { class: 'msg-body' }, head, body));
    // messaggi consecutivi dello stesso lato: l'avatar compare solo sul primo
    const prev = el.log.lastElementChild;
    if (prev && prev.dataset.side === SIDE(kind)) msg.classList.add('is-grouped');
    el.log.append(msg);
    scrollToEnd();
    return { msg, body };
  }

  /* J.A.R.V.I.S. "pensa" (tre puntini), poi scrive. Restituisce false se nel frattempo c'è stato un reset. */
  async function say(text, { chip = '', level = '', think = 520, speed = 22, kind = 'jarvis' } = {}) {
    const id = runId;
    const { msg, body } = addMessage(kind, { chip, level });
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

  /* Scheda informativa (indizio o spiegazione): compare intera, con un'etichetta */
  async function card(kind, label, text, img = '') {
    const id = runId;
    await sleep(250);
    if (id !== runId) return false;
    addMessage(kind, { chip: label, text, img });
    return true;
  }

  /* --- Risposte rapide sopra il campo di testo --- */
  function setQuick(items = []) {
    el.quick.replaceChildren(...items.map((it) => h('button', {
      type: 'button',
      class: `quick${it.primary ? ' is-primary' : ''}`,
      html: it.icon ? `${it.icon}<span>${it.label}</span>` : `<span>${it.label}</span>`,
      onclick: () => { if (!busy || it.always) it.run(); }
    })));
    el.quick.hidden = items.length === 0;
    if (items.length) scrollToEnd();
  }
  const ICON_HINT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"/></svg>';
  const ICON_EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const ICON_NEXT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* Segmenti di avanzamento: completati, corrente, da fare (uno per domanda) */
  function buildSteps() {
    el.steps.replaceChildren(...QUESTIONS.map((_, i) => {
      const seg = h('span');
      seg.style.setProperty('--i', i);
      return seg;
    }));
  }

  function renderSteps(current, currentDone) {
    [...el.steps.children].forEach((seg, n) => {
      const done = n < current || (n === current && currentDone);
      seg.className = done ? `is-done is-${results[n] || 'clean'}` : n === current ? 'is-current' : '';
    });
  }

  function reset() {
    runId += 1;
    completeTyping();
    timers.forEach(clearTimeout);
    timers = [];
    index = 0;
    errors = 0;
    hintsGiven = 0;
    rulesSaid = false;
    results = [];
    mode = 'welcome';
    el.log.textContent = '';
    el.granted.hidden = true;
    el.input.value = '';
    setQuick();
    setInputEnabled(false);
    setSpeaking(false);
  }

  /* ================= BENVENUTO ================= */
  // aspetta la fine della sequenza di caricamento, seguendo le animazioni vere (non un tempo fisso)
  function bootDone() {
    if (prefersReducedMotion()) return Promise.resolve();
    const segs = el.root.querySelectorAll('.jv-steps > span');
    const lastSeg = segs[segs.length - 1];
    const send = $('.jv-send', el.root);
    return new Promise((resolve) => {
      let done = false;
      const online = (e) => {
        if (e.target !== lastSeg) return;
        setStatus('Online · verifica identità');
        el.root.removeEventListener('animationend', online);
      };
      const end = (e) => {
        if (e && (e.target !== send || e.animationName !== 'boot-pop')) return;
        if (done) return;
        done = true;
        send.removeEventListener('animationend', end);
        el.root.removeEventListener('animationend', online);
        setStatus('Online · verifica identità');
        resolve();
      };
      el.root.addEventListener('animationend', online);
      send.addEventListener('animationend', end);
      setTimeout(() => end(), 5000); // riserva: se un'animazione non parte, si va avanti lo stesso
    });
  }
  async function start() {
    reset();
    showView('terminal');
    // l'interfaccia si compone pezzo per pezzo (dopo il buio dell'intro), poi J.A.R.V.I.S. parla
    el.root.classList.remove('is-booting');
    void el.root.offsetWidth;
    el.root.classList.add('is-booting');
    buildSteps();
    renderSteps(-1, false);
    el.counter.textContent = '';
    setStatus('Avvio dei sistemi…');
    // J.A.R.V.I.S. parla solo quando l'ultimo pezzo (il tasto invia) si è acceso
    const id = runId;
    await bootDone();
    if (id !== runId) return; // nel frattempo la chat è ripartita: questa sequenza non parla più
    el.root.classList.remove('is-booting');
    for (const line of JARVIS_BENVENUTO) {
      if (!(await say(line.replace('{natale}', natale()), { think: 480 }))) return;
    }
    welcomeChoices();
  }

  function welcomeChoices(asked = {}) {
    setQuick([
      { label: 'Sono pronto!', primary: true, run: () => userSays('Sono pronto!', begin) },
      !asked.ultron && { label: 'Chi è Ultron?', run: () => userSays('Chi è Ultron?', async () => {
        if (await say(JARVIS_ULTRON)) { await say('Allora, sei pronto?', { think: 300 }); welcomeChoices({ ...asked, ultron: true }); }
      }) },
      !asked.regole && { label: 'Come funziona?', run: () => userSays('Come funziona?', async () => {
        rulesSaid = true;
        if (await say(JARVIS_REGOLE)) welcomeChoices({ ...asked, regole: true });
      }) }
    ].filter(Boolean));
    mode = 'welcome';
    setInputEnabled(true);
    el.input.placeholder = 'Scrivi «sì» o scegli qui sopra…';
  }

  /* Marco "dice" qualcosa con un tocco: la bolla compare come se l'avesse scritta */
  function userSays(text, then) {
    setQuick();
    setInputEnabled(false);
    addMessage('user', { text });
    then();
  }

  async function begin() {
    const ok = await say(pick(['Perfetto. Avvio la scansione.', 'Ottimo. Iniziamo.', 'Così mi piace. Si parte.']), { think: 350 });
    if (!ok) return;
    if (!rulesSaid && !(await say(`Sono ${QUESTIONS.length} domande, dalla più semplice alla più difficile. Se ti blocchi, tocca «Indizio».`, { think: 300 }))) return;
    await sleep(250);
    askQuestion(0);
  }

  /* ================= DOMANDE ================= */
  async function askQuestion(i) {
    index = i;
    errors = 0;
    hintsGiven = 0;
    mode = 'question';
    const q = QUESTIONS[i];
    el.counter.textContent = `${i + 1}/${QUESTIONS.length}`;
    renderSteps(i, false);
    setStatus(`Domanda ${i + 1} di ${QUESTIONS.length} · livello ${q.livello.toLowerCase()}`);
    const ok = await say(q.domanda, { kind: 'question', chip: `Domanda ${i + 1} di ${QUESTIONS.length}`, level: q.livello, think: 600 });
    if (!ok) return;
    questionChoices();
    el.input.placeholder = 'Scrivi la tua risposta…';
    setInputEnabled(true);
    focusInput();
  }

  function questionChoices() {
    const q = QUESTIONS[index];
    const items = [];
    if (hintsGiven < (q.indizi || []).length) {
      items.push({ label: hintsGiven ? 'Un altro indizio' : 'Indizio', icon: ICON_HINT, run: () => userSays(hintsGiven ? 'Un altro indizio, per favore.' : 'Mi dai un indizio?', giveHint) });
    }
    if (errors >= 3 || hintsGiven >= (q.indizi || []).length) {
      items.push({ label: 'Mostra la risposta', icon: ICON_EYE, run: () => userSays('Mi arrendo: qual è la risposta?', reveal) });
    }
    setQuick(items);
  }

  async function giveHint() {
    const q = QUESTIONS[index];
    const indizi = q.indizi || [];
    if (hintsGiven >= indizi.length) {
      if (await say('Ho finito gli indizi. Se vuoi, posso mostrarti la risposta.', { think: 300 })) resume();
      return;
    }
    const text = indizi[hintsGiven];
    hintsGiven += 1;
    const intro = hintsGiven === 1 ? 'Certo, ecco un aiuto.' : 'Va bene, sarò più diretto.';
    if (!(await say(intro, { think: 300 }))) return;
    if (!(await card('hint', `Indizio ${hintsGiven} di ${indizi.length}`, text))) return;
    resume();
  }

  function resume() {
    questionChoices();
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

  async function wrongAnswer(bubble, nearly) {
    setQuick();
    setInputEnabled(false);
    errors += 1;
    bubble.msg.classList.add(nearly ? 'is-near' : 'is-wrong');
    if (!nearly) shake();
    setStatus(nearly ? 'Quasi…' : `Tentativi: ${errors}`);
    if (!(await say(pick(nearly ? JARVIS_QUASI : JARVIS_ERRORI), { think: 380 }))) return;
    const q = QUESTIONS[index];
    // al secondo errore senza indizi, l'indizio arriva da solo
    if (errors === 2 && hintsGiven === 0 && (q.indizi || []).length) {
      if (!(await say('Ti do una mano.', { think: 250 }))) return;
      hintsGiven = 1;
      if (!(await card('hint', `Indizio 1 di ${q.indizi.length}`, q.indizi[0]))) return;
    } else if (errors === 3) {
      if (!(await say('Se preferisci, posso mostrarti la risposta. Nessun giudizio. Quasi.', { think: 300 }))) return;
    }
    setStatus(`Domanda ${index + 1} di ${QUESTIONS.length}`);
    resume();
  }

  async function rightAnswer(bubble) {
    setQuick();
    setInputEnabled(false);
    bubble.msg.classList.add('is-right');
    results[index] = errors > 0 || hintsGiven > 0 ? 'helped' : 'clean';
    renderSteps(index, true);
    setStatus('Verificato');
    const helped = errors > 0 || hintsGiven > 0;
    if (!(await say(pick(helped ? JARVIS_OK_AIUTATO : JARVIS_OK), { think: 320 }))) return;
    explain();
  }

  async function reveal() {
    results[index] = 'revealed';
    renderSteps(index, true);
    const q = QUESTIONS[index];
    if (!(await say(`Nessun problema. La risposta era: ${q.soluzione}.`, { think: 400 }))) return;
    explain();
  }

  /* Breve scheda sulla risposta, poi si va avanti quando Marco è pronto */
  async function explain() {
    mode = 'explain';
    const q = QUESTIONS[index];
    if (q.spiegazione && !(await card('info', 'Dal mio archivio', q.spiegazione, q.img))) return;
    const last = index + 1 >= QUESTIONS.length;
    setQuick([{ label: last ? 'Concludi la verifica' : 'Prossima domanda', icon: ICON_NEXT, primary: true, run: next }]);
    el.input.placeholder = last ? 'Premi invio per concludere…' : 'Premi invio per continuare…';
    setInputEnabled(true);
    el.input.value = '';
  }

  function next() {
    setQuick();
    setInputEnabled(false);
    if (index + 1 < QUESTIONS.length) askQuestion(index + 1);
    else finale();
  }

  async function finale() {
    mode = 'done';
    el.input.placeholder = 'Verifica completata';
    el.counter.textContent = `${QUESTIONS.length}/${QUESTIONS.length}`;
    setStatus('Identità confermata');
    if (!(await report())) return;
    for (const line of JARVIS_FINALE) {
      if (!(await say(line, { think: 420 }))) return;
    }
    // niente uscita automatica: Marco legge con calma e decide lui quando entrare
    mode = 'ready';
    setQuick([{ label: 'Entra nell\'archivio', icon: ICON_NEXT, primary: true, run: enter }]);
    el.input.placeholder = 'Premi invio per entrare…';
    setInputEnabled(true);
    el.input.value = '';
  }

  function enter() {
    if (mode !== 'ready') return;
    mode = 'done';
    setQuick();
    setInputEnabled(false);
    el.input.placeholder = 'Verifica completata';
    grantAccess();
  }

  /* Rapporto di verifica: una riga per domanda, con l'esito */
  async function report() {
    const id = runId;
    await sleep(300);
    if (id !== runId) return false;
    // al primo colpo basta una spunta (il totale è già sopra); a parole solo le eccezioni
    const label = { clean: 'Al primo colpo', helped: 'Con un aiuto', revealed: 'Mostrata' };
    const tick = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
    const clean = results.filter((r) => r === 'clean').length;
    const rows = QUESTIONS.map((q, i) => {
      const r = results[i] || 'clean';
      return h('li', { class: `rep-row is-${r}` },
        h('span', { class: 'rep-n', text: String(i + 1).padStart(2, '0') }),
        h('span', { class: 'rep-a', text: q.soluzione }),
        r === 'clean'
          ? h('span', { class: 'rep-r rep-tick', role: 'img', 'aria-label': label.clean, html: tick })
          : h('span', { class: 'rep-r', text: label[r] }));
    });
    const msg = h('li', { class: 'msg msg-report', 'data-side': 'jarvis' },
      h('div', { class: 'msg-body' },
        h('span', { class: 'msg-chip' }, h('span', { text: 'Rapporto di verifica' })),
        h('p', { class: 'rep-score' }, h('b', { text: String(clean) }), ` su ${QUESTIONS.length} al primo colpo`),
        h('ol', { class: 'rep-list' }, ...rows)));
    if (el.log.lastElementChild && el.log.lastElementChild.dataset.side === 'jarvis') msg.classList.add('is-grouped');
    el.log.append(msg);
    scrollToEnd();
    await sleep(900);
    return id === runId;
  }

  /* "ACCESSO CONCESSO", poi dashboard */
  function grantAccess() {
    storage.set('local', KEY_UNLOCKED, 'true');
    // righe di sistema: si accendono una dopo l'altra mentre l'anello si chiude
    let read = 0;
    try { read = Reading.stats().read; } catch (err) { read = 0; } // l'archivio può non essere ancora pronto
    const lines = [
      ['Identità', 'Marco · confermata'],
      ['Archivio', `${STORIES.length} numeri · ${read ? `${read} letti` : 'da aprire'}`],
      ['Messaggio di Kiril', 'In attesa'],
      ['Protocollo', natale()]
    ];
    $('#access-log').replaceChildren(...lines.map(([k, v], i) => h('li', { style: `--i:${i}` }, h('span', { text: k }), h('b', { text: v }))));
    // lo schermo d'accesso vive fuori dalla chat: così resta visibile mentre sotto si apre la dashboard
    if (el.granted.parentElement !== document.body) document.body.append(el.granted);
    el.granted.hidden = false;
    el.granted.classList.remove('is-leaving');
    // la dashboard si prepara SOTTO lo schermo d'accesso, che poi si dissolve su di lei
    // (prima si dissolveva sulla chat, e per un attimo si vedevano le due cose sovrapposte)
    const leaveAt = prefersReducedMotion() ? 1200 : 4300;
    later(() => {
      Dashboard.show();
      el.granted.classList.add('is-leaving');
    }, leaveAt);
    later(() => {
      el.granted.hidden = true;
      el.granted.classList.remove('is-leaving');
    }, leaveAt + 600);
  }

  function onSubmit(e) {
    e.preventDefault();
    // Invio mentre J.A.R.V.I.S. scrive: completa la frase, senza perdere ciò che è stato digitato
    if (busy || typing) { completeTyping(); return; }
    const value = el.input.value.trim();

    if (mode === 'explain') { next(); return; }
    if (mode === 'ready') { enter(); return; }

    if (mode === 'welcome') {
      if (!normalizza(value)) { shake(); return; }
      el.input.value = '';
      const no = /^(no|non ancora|aspetta|un attimo)\b/.test(normalizza(value));
      userSays(value, no
        ? async () => { if (await say('Prenditi il tempo che ti serve. Io sono qui: è letteralmente il mio lavoro.')) welcomeChoices(); }
        : begin);
      return;
    }

    if (mode !== 'question') return;
    el.input.value = '';
    el.input.dataset.used = '1'; // da qui in poi la tastiera resta aperta tra una domanda e l'altra
    if (chiedeAiuto(value)) {
      userSays(value || 'Mi dai un indizio?', giveHint);
      return;
    }
    const q = QUESTIONS[index];
    const bubble = addMessage('user', { text: value });
    if (rispostaCorretta(value, q.risposte)) rightAnswer(bubble);
    else wrongAnswer(bubble, rispostaQuasi(value, q.quasi));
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
  // il tasto invia non ruba il focus (la tastiera resta aperta); tutta la barra porta al campo
  el.submit.addEventListener('mousedown', (e) => e.preventDefault());
  el.field.addEventListener('click', (e) => { if (e.target === el.field) el.input.focus(); });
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
/* Barra a segmenti: un trattino per numero, acceso se letto */
function renderSegbar(el, flags) {
  if (el.children.length !== flags.length) {
    el.style.setProperty('--n', String(flags.length));
    el.replaceChildren(...flags.map((_, k) => h('i', { style: `--k:${k}` })));
  }
  flags.forEach((on, k) => el.children[k].classList.toggle('on', on));
}

const Dashboard = (() => {
  // "lettura" è la tab Archivio (numeri + diario). Stampa 3D solo se TAB_STAMPA_ATTIVA è true
  const TABS = ['messaggio', 'lettura', 'media', ...(TAB_STAMPA_ATTIVA ? ['stampa'] : [])];
  let initialized = false;

  function show({ boot = false } = {}) {
    if (!initialized) init();
    showView('dashboard');
    selectTab(tabFromHash(), { updateHash: false });
    // il primo benvenuto ha già la sua comparsa: la sequenza di caricamento solo se non parte quello
    const welcomeDue = storage.get('local', KEY_WELCOME) !== 'true';
    Welcome.maybePlay();
    if (boot && !welcomeDue) bootUi();
  }

  /* Avvio dell'interfaccia (solo subito dopo l'intro): i pezzi si accendono uno alla volta,
     con lo stesso stile della schermata di J.A.R.V.I.S. */
  let bootTimer = 0;
  function bootUi() {
    if (prefersReducedMotion()) return;
    const b = document.body;
    clearTimeout(bootTimer);
    b.classList.remove('home-boot');
    void b.offsetWidth;
    b.classList.add('home-boot');
    document.dispatchEvent(new CustomEvent('home:reveal'));
    bootTimer = setTimeout(() => b.classList.remove('home-boot'), 4000);
  }

  function init() {
    initialized = true;
    Gift.init();
    Reading.init();
    Home.init();
    Media.init();
    if (TAB_STAMPA_ATTIVA) Print.init();
    else { $('#tab-stampa').remove(); $('#panel-stampa').remove(); }
    initTabs();
    initSwipeTabs();
    initHeader();
    window.addEventListener('resize', moveIndicator);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
    $('#replay-intro').addEventListener('click', () => {
      storage.remove('session', KEY_INTRO);
      Intro.start(afterIntroPlayed);
    });
    $('#relock').addEventListener('click', () => {
      storage.set('local', KEY_UNLOCKED, 'false');
      Terminal.start();
    });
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
      panel.classList.remove('swipe-in-l', 'swipe-in-r'); // l'entrata col dito vale una volta sola
      if (active && focus) tab.focus();
    }
    // replaceState: aggiorna l'hash senza salti di scroll né voci di cronologia
    if (updateHash && location.hash !== `#${name}`) history.replaceState(null, '', `#${name}`);
    window.scrollTo(0, scrollMemory[name] || 0);
    moveIndicator();
    updateHeadTitle();
    document.dispatchEvent(new CustomEvent('dashboard:tab', { detail: name }));
  }

  /* Scorrere di lato sulla pagina = sezione accanto (Home ↔ Archivio ↔ Media).
     Il contenuto segue il dito; alle estremità fa resistenza. Le file che scorrono già di lato
     (copertine, armature, curiosità) tengono il loro gesto. */
  function initSwipeTabs() {
    const IGNORE = '.rail, .voice, .tabbar, .mx-switch, .kiril-pop, .core-btn, .book-stage, .hangar, input, textarea, [data-noswipe]';
    let panel = null;
    const release = () => {
      if (!panel) return;
      const p = panel; panel = null;
      p.classList.remove('is-dragging');
      p.classList.add('is-settling');
      p.style.setProperty('--drag', '0px');
      setTimeout(() => p.classList.remove('is-settling'), 320);
    };
    onSwipe(views.dashboard, {
      ignore: IGNORE,
      move(axis, dx) {
        if (axis !== 'x' || document.querySelector('dialog[open]')) return false;
        const i = TABS.indexOf(activeTab);
        const edge = (dx > 0 && i === 0) || (dx < 0 && i === TABS.length - 1);
        panel = $(`#panel-${activeTab}`);
        panel.classList.remove('is-settling');
        panel.classList.add('is-dragging');
        panel.style.setProperty('--drag', `${(edge ? Math.sign(dx) * Math.sqrt(Math.abs(dx)) * 2 : dx * 0.4).toFixed(1)}px`);
        return true;
      },
      end(axis, dx, dy, v) {
        release();
        if (axis !== 'x' || document.querySelector('dialog[open]')) return;
        if (Math.abs(dx) < 70 && Math.abs(v) < 0.45) return;
        const i = TABS.indexOf(activeTab) + (dx < 0 ? 1 : -1);
        if (i < 0 || i >= TABS.length) return;
        selectTab(TABS[i]);
        // aggiunta nello stesso fotogramma in cui la sezione compare: parte questa entrata al posto della solita
        $(`#panel-${TABS[i]}`).classList.add(dx < 0 ? 'swipe-in-r' : 'swipe-in-l');
      }
    });
  }

  /* La pastiglia luminosa della barra scivola sotto la tab attiva */
  function moveIndicator() {
    const tab = activeTab && $(`#tab-${activeTab}`);
    const ind = $('.tab-indicator');
    if (!tab || !ind || !tab.offsetWidth) return;
    ind.style.setProperty('--x', `${tab.offsetLeft}px`);
    ind.style.setProperty('--w', `${tab.offsetWidth}px`);
  }

  /* Intestazione compatta: quando il titolo grande della sezione esce dallo schermo,
     il suo nome compare piccolo nella barra in alto (come nelle app iOS) */
  function updateHeadTitle() {
    const head = $('#dash-head');
    const panel = activeTab && $(`#panel-${activeTab}`);
    const title = panel && panel.querySelector('[data-title]');
    if (!title) return;
    const limit = head.getBoundingClientRect().bottom;
    const hidden = title.getBoundingClientRect().bottom < limit;
    $('#dash-head-title').textContent = activeTab === 'messaggio' ? 'Home' : title.textContent;
    head.classList.toggle('is-scrolled', hidden);
    // su desktop il volume resta fermo e il titolo non esce mai: la barra si vela appena si scorre
    head.classList.toggle('is-over', hidden || (window.innerWidth >= 1024 && window.scrollY > 40));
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

  return { show, moveIndicator };
})();

/* =====================================================================
   TAB 2 · READING COMPANION
   ===================================================================== */
const Reading = (() => {
  const STAR_PATH = 'M12 2.6l2.85 5.95 6.55.85-4.8 4.5 1.2 6.5L12 17.2l-5.8 3.2 1.2-6.5-4.8-4.5 6.55-.85z';
  let data = {};
  const collapsed = new Set(); // fasi chiuse
  let readingEra = -1;         // la fase del prossimo numero da leggere
  let current = -1;       // indice del numero aperto nel dossier
  let noteTimer = null;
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

  /* --- Il tuo percorso: anello, fase in corso, prossimo numero, statistiche --- */
  function updateSummary() {
    // avanzamento di ogni fase, nella sua intestazione
    for (const head of document.querySelectorAll('#story-list .phase')) {
      const k = Number(head.dataset.era);
      const inEra = STORIES.filter((s) => eraOf(s) === k);
      const done = inEra.filter((s) => data[s.id].letta).length;
      const all = done === inEra.length;
      const tag = head.querySelector('.phase-status');
      tag.textContent = all ? 'Completata' : done ? `${done} di ${inEra.length} letti` : `${inEra.length} da leggere`;
      tag.classList.toggle('is-done', all);
    }
    // la prossima storia da leggere ha il bordo azzurro
    const next = STORIES.findIndex((s) => !data[s.id].letta);
    for (const li of document.querySelectorAll('#story-list li[data-id]')) {
      li.classList.toggle('is-next', next >= 0 && li.dataset.id === STORIES[next].id);
    }
    // finita una fase, si apre da sola quella dopo
    const era = next >= 0 ? eraOf(STORIES[next]) : -1;
    if (era !== readingEra) {
      readingEra = era;
      if (era >= 0 && collapsed.has(era)) togglePhase(era, true);
    }
    document.dispatchEvent(new CustomEvent('reading:change'));
  }

  /* Per la home: quanti letti, il prossimo da leggere e il preferito */
  function stats() {
    const read = STORIES.filter((s) => data[s.id].letta).length;
    let fav = -1;
    STORIES.forEach((s, i) => { if (data[s.id].voto > (fav < 0 ? 0 : data[STORIES[fav].id].voto)) fav = i; });
    return { read, total: STORIES.length, next: STORIES.findIndex((s) => !data[s.id].letta), fav, flags: STORIES.map((s) => data[s.id].letta) };
  }

  /* La carta invecchia: 1 per un albo del 1963, quasi 0 per uno di oggi (bordi ingialliti, angoli consumati) */
  const age = (story) => Math.max(0.12, Math.min(1, (2022 - Number(story.anno)) / 59)).toFixed(2);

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
    { fino: 1979, titolo: 'Le origini', breve: 'Origini',
      testo: "Nasce in piena Guerra fredda: un industriale delle armi, ferito e prigioniero, costruisce un'armatura per salvarsi. In sedici anni passa dalla latta grigia al rosso e oro, fino al nemico più difficile: l'alcol di «Demon in a Bottle»." },
    { fino: 1995, titolo: 'Gli anni di Armor Wars', breve: 'Armor Wars',
      testo: "Michelinie e Layton tornano sulla serie. Tony scopre che la sua tecnologia è stata rubata e venduta, e riprendersela gli costa amici e reputazione. Il tema diventa la responsabilità di chi inventa." },
    { fino: 2005, titolo: 'Rinascita', breve: 'Rinascita',
      testo: "Anni di ripartenze: con Heroes Reborn Iron Man rinasce da capo in un universo parallelo, poi torna a casa e deve fare i conti con il mercante d'armi che è stato." },
    { fino: 9999, titolo: "L'era moderna", breve: 'Era moderna',
      testo: "Tony diventa il centro dell'universo Marvel: Civil War lo mette contro Capitan America, poi arrivano la confessione davanti agli Alcolisti Anonimi, un'armatura che sta in un bracciale, la scomparsa e il ritorno da protagonista." }
  ];
  const eraOf = (story) => ERE.findIndex((e) => Number(story.anno) <= e.fino);
  // anni e quantità di ogni epoca calcolati dai numeri veri, così restano sempre giusti
  ERE.forEach((e, k) => {
    const anni = STORIES.filter((s) => eraOf(s) === k).map((s) => Number(s.anno));
    e.n = anni.length;
    e.anni = anni.length ? (Math.min(...anni) === Math.max(...anni) ? String(anni[0]) : `${Math.min(...anni)} – ${Math.max(...anni)}`) : '';
  });

  /* Una fase: intestazione richiudibile, descrizione, copertine che scorrono in orizzontale */
  const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function phase(e, items) {
    const bodyId = `phase-body-${e}`;
    // chiusa: a destra un ventaglio delle sue copertine; aperta: le copertine sono nella fila sotto
    const fan = STORIES.map((st, i) => ({ st, i })).filter(({ st }) => eraOf(st) === e).slice(0, 3);
    const head = h('button', {
      type: 'button',
      class: 'phase-head',
      'aria-expanded': String(!collapsed.has(e)),
      'aria-controls': bodyId,
      onclick: () => togglePhase(e)
    },
      h('span', { class: 'phase-id' },
        h('span', { class: 'phase-num', text: `Fase ${e + 1} · ${ERE[e].anni}` }),
        h('span', { class: 'phase-name', text: ERE[e].titolo }),
        h('span', { class: 'phase-line' },
          h('span', { class: 'phase-status' }),
          h('span', { class: 'phase-chev', html: CHEV }))),
      h('span', { class: `phase-fan n${fan.length}`, 'aria-hidden': 'true' },
        ...fan.map(({ st, i }) => h('span', { class: 'paper', style: `--age:${age(st)}` }, cover(st, i))))
    );
    const rail = h('ol', { class: 'rail', 'aria-label': `Numeri della fase ${ERE[e].titolo}` }, ...items);
    const arrows = h('div', { class: 'rail-arrows', 'aria-hidden': 'true' },
      h('button', { type: 'button', class: 'rail-btn', tabindex: '-1', html: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>', onclick: () => rail.scrollBy({ left: -rail.clientWidth * 0.8, behavior: 'smooth' }) }),
      h('button', { type: 'button', class: 'rail-btn', tabindex: '-1', html: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>', onclick: () => rail.scrollBy({ left: rail.clientWidth * 0.8, behavior: 'smooth' }) })
    );
    const updateArrows = () => {
      const [prev, nextBtn] = arrows.children;
      prev.disabled = rail.scrollLeft < 4;
      nextBtn.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
    };
    rail.addEventListener('scroll', updateArrows, { passive: true });
    requestAnimationFrame(updateArrows);
    items.forEach((li, k) => li.style.setProperty('--k', k));
    rilievoRail(rail);
    return h('section', {
      class: `phase${collapsed.has(e) ? ' is-collapsed' : ''}`,
      'data-era': String(e)
    },
      // dietro, sfocata, la copertina davanti nel ventaglio: ogni fase prende il suo colore
      fan.length && fan[fan.length - 1].st.img ? h('span', { class: 'phase-bg', 'aria-hidden': 'true', style: `background-image:url('${fan[fan.length - 1].st.img}')` }) : null,
      head,
      h('div', { class: 'phase-body', id: bodyId },
        h('div', { class: 'phase-inner' },
          h('p', { class: 'phase-text', text: ERE[e].testo }),
          h('div', { class: 'rail-wrap' }, rail, arrows)
        )
      )
    );
  }

  function togglePhase(e, force) {
    const open = force !== undefined ? force : collapsed.has(e);
    if (open) collapsed.delete(e); else collapsed.add(e);
    const sec = $(`#story-list .phase[data-era="${e}"]`);
    sec.classList.toggle('is-collapsed', !open);
    sec.querySelector('.phase-head').setAttribute('aria-expanded', String(open));
  }

  function miniStars(voto) {
    return voto ? h('span', { class: 'cover-stars', 'aria-hidden': 'true', text: '★'.repeat(voto) }) : null;
  }

  function coverCard(story, i) {
    const st = data[story.id];
    const ril = rilievo(story.img, { cls: 'cover-img' });
    const li = h('li', { 'data-id': story.id, 'data-era': String(eraOf(story)), class: st.letta ? 'is-read' : '', style: `--d:${Math.min(i, 10)}` });
    li.append(h('button', {
      type: 'button',
      class: 'cover-card',
      'aria-label': `N. ${num(i)}, ${story.storia}, ${story.titolo}, ${story.anno}${st.letta ? ', letto' : ''}. Apri il dossier`,
      onclick: () => open(i)
    },
      h('span', { class: 'cover-box' },
        h('span', { class: 'cover paper', style: `--age:${age(story)}` }, ril ? ril.dietro : cover(story, i)),
        ril?.davanti,
        st.letta ? h('span', { class: 'cover-read', html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>' }) : null
      ),
      h('span', { class: 'cover-info' },
        h('span', { class: 'cover-line' },
          h('span', { class: 'cover-num', text: `N.${num(i)} · ${story.anno}` }),
          st.nota.trim() ? h('span', { class: 'cover-note', title: 'Hai scritto una nota' }) : null
        ),
        h('span', { class: 'cover-title', text: story.storia }),
        miniStars(st.voto)
      )
    ));
    return li;
  }

  function refreshCard(i) {
    const li = $(`#story-list li[data-id="${STORIES[i].id}"]`);
    if (!li) return;
    const fresh = coverCard(STORIES[i], i);
    fresh.style.animation = 'none';
    li.replaceWith(fresh);
  }

  function render() {
    const groups = ERE.map(() => []);
    STORIES.forEach((story, i) => groups[eraOf(story)].push(coverCard(story, i)));
    $('#story-list').replaceChildren(...groups.map((items, e) => (items.length ? phase(e, items) : null)).filter(Boolean));
    updateSummary();
  }

  /* --- Dossier --- */
  function renderRead() {
    const on = data[STORIES[current].id].letta;
    const btn = $('#dos-read');
    btn.setAttribute('aria-pressed', String(on));
    btn.classList.toggle('is-on', on);
    $('#dos-read-label').textContent = on ? 'Letto' : 'Segna come letto';
    btn.setAttribute('aria-label', on ? 'Letto. Tocca per segnarlo da leggere' : 'Segna come letto');
    $('#foot-row').classList.toggle('is-read', on);
    $('#foot-stars').setAttribute('aria-hidden', String(!on));
    const n = (current + 1) % STORIES.length;
    $('#foot-next-label').textContent = `N.${num(n)}`;
    $('#foot-next').setAttribute('aria-label', `Prossimo: N.${num(n)}, ${STORIES[n].storia}`);
    for (const b of $('#foot-row').querySelectorAll('.foot-stars button, .foot-next')) b.tabIndex = on ? 0 : -1;
  }

  function renderStars() {
    const voto = data[STORIES[current].id].voto;
    [...$('#dos-stars').children, ...$('#foot-stars').children].forEach((btn, j) => {
      const i = j % 5;
      btn.classList.toggle('is-on', i < voto);
      btn.setAttribute('aria-pressed', String(i + 1 === voto));
    });
  }

  /* Il film citato nel testo «Al cinema»: vince il titolo più lungo, così «Iron Man 2» non diventa
     «Iron Man»; il primo film vale solo se è scritto con l'anno (altrimenti è il personaggio) */
  function filmOf(story) {
    return FILM.filter((f) => f.poster && story.film && story.film.includes(f.titolo === 'Iron Man' ? 'Iron Man (2008)' : f.titolo))
      .sort((a, b) => b.titolo.length - a.titolo.length)[0];
  }

  /* La copertina di un albo in mano: la carta sulla faccia, la figura un passo davanti */
  function dress(obj, face, story) {
    const ril = rilievo(story.img, { cls: 'cover-img', loading: 'eager', alt: `Copertina di ${story.titolo}` });
    obj.querySelector('.ril-clip')?.remove();
    face.replaceChildren(ril ? ril.dietro : cover(story, current, true), h('span', { class: 'comic-shine' }));
    if (ril) face.after(ril.davanti);
  }

  function fill(i, dir = 0) {
    flushNote();
    current = (i + STORIES.length) % STORIES.length;
    const content = $('#dos-content');
    if (dir && !prefersReducedMotion()) {
      content.style.setProperty('--swap-from', `${dir * 24}px`);
      content.classList.remove('is-swapping');
      void content.offsetWidth;
      content.classList.add('is-swapping');
    }
    const story = STORIES[current];
    const st = data[story.id];

    $('#dos-file').textContent = `N.${num(current)}`;
    $('#dos-backdrop').style.backgroundImage = story.img ? `url('${story.img}')` : '';
    $('#dos-cover').style.setProperty('--age', age(story));
    dress($('#dos-cover'), $('#dos-front'), story);
    const k = eraOf(story);
    $('#dos-phase').textContent = `Fase ${k + 1} · ${ERE[k].titolo}`;
    $('#dos-title').textContent = story.storia;
    $('#dos-series').textContent = `${story.testata} ${story.numero}`; // l'anno è già in «Uscita»
    $('#dos-date').textContent = story.data;
    $('#dos-authors').textContent = story.autori || 'Da confermare';
    $('#dos-plot').textContent = story.trama;
    $('#dos-intel').replaceChildren(...story.curiosita.map((c) => h('li', { text: c })));
    $('#dos-film-wrap').hidden = !story.film;
    $('#dos-film').textContent = story.film || '';
    // la locandina del film di cui parla il testo, quando ce n'è una
    const movie = filmOf(story);
    $('#dos-poster').hidden = !movie;
    if (movie) { $('#dos-poster').src = movie.poster; $('#dos-poster').alt = `Locandina di ${movie.titolo}`; }

    // in fondo: il numero dopo (dall'ultimo si ricomincia dal primo)
    const ni = (current + 1) % STORIES.length;
    const ns = STORIES[ni];
    $('#upnext-kicker').textContent = ni === 0 ? 'Ricomincia dal primo · N.01' : `Numero successivo · N.${num(ni)}`;
    $('#upnext-title').textContent = ns.storia;
    $('#upnext-meta').textContent = `${ns.testata} ${ns.numero} · ${ns.anno}`;
    $('#upnext-cover').style.setProperty('--age', age(ns));
    $('#upnext-cover').replaceChildren(cover(ns, ni));
    $('#dos-upnext').setAttribute('aria-label', `${$('#upnext-kicker').textContent}: ${ns.storia}`);

    renderRead();
    $('#dos-note').value = st.nota;
    $('#dos-saved').textContent = '';
    $('#dos-stars').setAttribute('aria-label', `Voto per ${story.titolo}`);
    renderStars();
    $('#dos-scroll').scrollTop = 0;
    dossier.classList.remove('is-scrolled');
  }

  function open(i) {
    fill(i);
    if (typeof dossier.showModal === 'function') dossier.showModal();
    else dossier.setAttribute('open', '');
    // focus sul contenuto, non sul pulsante "precedente" (niente anello di focus a caso)
    $('#dos-scroll').focus({ preventScroll: true });
    document.documentElement.classList.add('no-scroll');
  }

  function close() {
    if (!dossier.open || dossier.classList.contains('is-closing')) return;
    if (prefersReducedMotion()) { dossier.close(); return; }
    dossier.classList.add('is-closing');
    setTimeout(() => { dossier.close(); dossier.classList.remove('is-closing'); }, 230);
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

  /* --- Il fumetto in mano: dalla copertina del dossier si stacca e viene in primo piano.
     Trascinandolo gira su sé stesso; dietro c'è il colophon, con il voto e la nota di Marco --- */
  function backPage(story) {
    const st = data[story.id];
    const nota = st.nota.trim();
    return h('div', { class: 'cb-in' },
      h('p', { class: 'cb-series', text: story.testata }),
      h('p', { class: 'cb-num', text: story.numero }),
      h('dl', { class: 'cb-data' },
        h('dt', { text: 'Storia' }), h('dd', { text: story.storia }),
        h('dt', { text: 'Uscita' }), h('dd', { text: story.data }),
        h('dt', { text: 'Autori' }), h('dd', { text: story.autori || 'Da confermare' })),
      h('div', { class: 'cb-mine' },
        st.voto ? h('p', { class: 'cb-stars', role: 'img', 'aria-label': `Il tuo voto: ${st.voto} su 5` }, '★'.repeat(st.voto), h('i', { text: '★'.repeat(5 - st.voto) })) : null,
        nota ? h('p', { class: 'cb-note', text: nota }) : null,
        !st.voto && !nota ? h('p', { class: 'cb-empty', text: 'Qui resteranno il tuo voto e la tua nota.' }) : null)
    );
  }

  function initComic() {
    const view = $('#comic-view'), box = $('#cv-box'), obj = $('#cv-comic'), small = $('#dos-cover');
    livingObject(small, $('#dos-stage'));
    const live = livingObject(obj, view);
    let busy = false;
    // da dove parte (e dove torna) il volo: il riquadro della copertina nel dossier
    const fly = () => {
      const a = $('#dos-slot').getBoundingClientRect(), b = $('#cv-slot').getBoundingClientRect();
      return `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})`;
    };
    const label = () => obj.setAttribute('aria-label', live.isBack() ? 'Retro del fumetto. Giralo per tornare alla copertina' : 'Copertina. Gira il fumetto per vedere il retro');
    obj.addEventListener('side', (e) => {
      $('#cv-back').setAttribute('aria-hidden', String(!e.detail));
      label();
    });
    const openComic = () => {
      if (view.open || busy) return;
      const story = STORIES[current];
      flushNote();
      obj.style.setProperty('--age', age(story));
      dress(obj, $('#cv-front'), story);
      $('#cv-back').replaceChildren(backPage(story));
      $('#cv-bg').style.backgroundImage = story.img ? `url('${story.img}')` : '';
      live.reset?.();
      label();
      box.style.transform = '';
      view.classList.remove('is-closing');
      view.showModal();
      obj.focus({ preventScroll: true });
      if (prefersReducedMotion()) return;
      small.style.visibility = 'hidden';
      box.animate([{ transform: fly() }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(0.2, 0.9, 0.25, 1)' });
    };
    const closeComic = () => {
      if (!view.open || busy) return;
      const end = () => { small.style.visibility = ''; box.style.transform = ''; busy = false; if (view.open) view.close(); };
      if (prefersReducedMotion()) { end(); return; }
      busy = true;
      if (live.isBack()) live.flip(false);
      view.classList.add('is-closing');
      const from = box.style.transform || 'none';
      box.style.transform = '';
      const an = box.animate([{ transform: from }, { transform: fly() }], { duration: 340, easing: 'cubic-bezier(0.5, 0, 0.2, 1)', fill: 'forwards' });
      setTimeout(() => { end(); an.cancel(); }, 340);
    };
    small.addEventListener('click', openComic);
    small.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openComic(); } });
    $('#cv-close').addEventListener('click', closeComic);
    view.addEventListener('cancel', (e) => { e.preventDefault(); closeComic(); });
    view.addEventListener('close', () => { small.style.visibility = ''; small.focus({ preventScroll: true }); });
    obj.addEventListener('keydown', (e) => {
      if (['Enter', ' ', 'ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); live.toggle(); }
    });
    // di lato gira, in giù lo rimetti a posto, un tocco lo volta, un tocco fuori chiude
    let g = null;
    view.addEventListener('pointerdown', (e) => {
      if (busy || g || e.button > 0 || e.target.closest('#cv-close')) return;
      g = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), axis: null, on: !!e.target.closest('#cv-slot') };
      try { view.setPointerCapture(e.pointerId); } catch (err) { /* puntatore già rilasciato */ }
    });
    view.addEventListener('pointermove', (e) => {
      if (!g || e.pointerId !== g.id) return;
      const dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (!g.axis) {
        if (Math.hypot(dx, dy) < 8) return;
        g.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        if (g.axis === 'x') { live.grab(); view.classList.add('is-known'); }
      }
      if (g.axis === 'x') live.turn(dx);
      else box.style.transform = `translateY(${dy > 0 ? dy : dy * 0.2}px) scale(${1 - Math.max(0, dy) / 1600})`;
    });
    const drop = (e, cancelled) => {
      if (!g || e.pointerId !== g.id) return;
      const s = g; g = null;
      const dx = e.clientX - s.x, dy = e.clientY - s.y, ms = Math.max(1, performance.now() - s.t);
      if (s.axis === 'x') { live.release(cancelled ? 0 : dx, cancelled ? 0 : dx / ms); return; }
      if (s.axis === 'y') {
        if (!cancelled && (dy > 110 || dy / ms > 0.6)) { closeComic(); return; }
        const from = box.style.transform;
        box.style.transform = '';
        box.animate([{ transform: from }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
        return;
      }
      if (cancelled) return;
      if (s.on) { live.toggle(); view.classList.add('is-known'); } else closeComic();
    };
    view.addEventListener('pointerup', (e) => drop(e, false));
    view.addEventListener('pointercancel', (e) => drop(e, true));
  }

  function initDossier() {
    initComic();
    // le stelle ci sono due volte: nel diario e in basso, appena segnato come letto
    for (const stars of [$('#dos-stars'), $('#foot-stars')]) for (let i = 1; i <= 5; i++) {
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
    $('#dos-read').addEventListener('click', () => {
      const st = data[STORIES[current].id];
      st.letta = !st.letta;
      renderRead();
      if (navigator.vibrate && st.letta) navigator.vibrate(10);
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
    // la barra in alto è trasparente sopra la copertina e si vela solo quando il testo ci passa sotto
    $('#dos-scroll').addEventListener('scroll', (e) => dossier.classList.toggle('is-scrolled', e.currentTarget.scrollTop > 24), { passive: true });
    $('#dos-prev').addEventListener('click', () => fill(current - 1, -1));
    $('#dos-next').addEventListener('click', () => fill(current + 1, 1));
    $('#dos-upnext').addEventListener('click', () => fill(current + 1, 1));
    $('#foot-next').addEventListener('click', () => fill(current + 1, 1));
    // Esc: chiusura animata invece di quella istantanea del browser
    dossier.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dossier.addEventListener('close', () => {
      flushNote();
      document.documentElement.classList.remove('no-scroll');
      // riporta il focus sulla copertina appena chiusa
      const btn = $(`#story-list li[data-id="${STORIES[current].id}"] .cover-card`);
      if (btn) btn.focus({ preventScroll: true });
    });
    dossier.addEventListener('click', (e) => { if (e.target === dossier) close(); });
    dossier.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') fill(current + 1, 1);
      if (e.key === 'ArrowLeft') fill(current - 1, -1);
    });
    // col dito, ovunque nel foglio: di lato = numero precedente/successivo (il foglio segue il dito);
    // in giù, quando si è già in cima = chiudi (come un foglio di iOS)
    const sheet = $('.dossier-scroll');
    const settle = () => {
      dossier.style.transition = 'transform 0.28s var(--out)';
      dossier.style.transform = '';
      setTimeout(() => { dossier.style.transition = ''; }, 300);
    };
    let pull = false, pullFrom = 0;
    onSwipe(dossier, {
      ignore: 'textarea, .stars, .rail',
      move(axis, dx, dy) {
        if (axis === 'x') {
          dossier.style.transition = 'none';
          dossier.style.transform = `translateX(${dx * 0.3}px)`;
          return true;
        }
        if (axis === 'y' && dy > 0 && (pull || sheet.scrollTop <= 0)) {
          // se si arriva in cima a metà gesto, il foglio parte da lì (niente salto)
          if (!pull) { pull = true; pullFrom = dy; }
          dossier.style.transition = 'none';
          dossier.style.transform = `translateY(${Math.max(0, dy - pullFrom)}px)`;
          return true;
        }
        return false;
      },
      end(axis, dx, dy, v) {
        const pulled = pull; pull = false;
        dy -= pullFrom; pullFrom = 0;
        if (axis === 'x' && (Math.abs(dx) > 60 || Math.abs(v) > 0.5)) {
          settle();
          fill(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
          return;
        }
        if (pulled && (dy > 110 || v > 0.6)) {
          dossier.style.transition = 'transform 0.24s ease-in';
          dossier.style.transform = 'translateY(100%)';
          setTimeout(() => { dossier.close(); dossier.style.transform = ''; dossier.style.transition = ''; }, 230);
          return;
        }
        settle();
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

  /* Mappa delle letture: una linea sola divisa nelle fasi (lunghe quanto i loro numeri),
     che si riempie man mano. Toccando una fase si scende alle sue storie */
  function paintMap() {
    const st = stats();
    const parts = ERE.map((era, e) => {
      const idx = STORIES.map((_, i) => i).filter((i) => eraOf(STORIES[i]) === e);
      const read = idx.filter((i) => st.flags[i]).length;
      const here = idx.includes(st.next);
      return h('button', {
        type: 'button', class: `rm-era${here ? ' is-here' : ''}${read === idx.length ? ' is-done' : ''}`, 'data-era': String(e),
        style: `--n:${idx.length};--p:${(read / idx.length).toFixed(3)}`,
        'aria-label': `${era.titolo}: ${read} di ${idx.length} letti`,
      },
        h('span', { class: 'rm-bar', 'aria-hidden': 'true' }),
        h('span', { class: 'rm-year', text: String(era.anni || '').split(/\s*[–-]\s*/)[0] }),
        h('span', { class: 'rm-name', text: era.breve || era.titolo }));
    });
    $('#read-map').replaceChildren(h('div', { class: 'rm-row' }, ...parts));
  }

  /* Il retro del volume: toccando il libro si gira. Finché Marco non ha letto il N.01,
     le prime due volte che entra nell'Archivio il libro si gira da solo una volta
     (così scopre che si può), poi torna davanti */
  let flipBook = () => {};
  let bookFlipped = false;
  function initRetro() {
    const obj = $('#book-obj');
    const back = obj.querySelector('.book-back');
    let touched = false;
    const set = (on) => {
      bookFlipped = on;
      obj.setAttribute('aria-pressed', String(on));
      obj.setAttribute('aria-label', on ? 'Gira il volume e torna alla copertina' : 'Gira il volume e leggi il retro');
      back.setAttribute('aria-hidden', String(!on));
      flipBook(on);
    };
    const toggle = () => { touched = true; set(!bookFlipped); };
    obj.addEventListener('click', toggle);
    obj.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
    let seen = false;
    const onShow = () => {
      if (seen) return;
      seen = true;
      const shows = Number(storage.get('local', 'retro_mostrato') || 0);
      if (shows >= 2 || stats().flags[0]) return;
      storage.set('local', 'retro_mostrato', String(shows + 1));
      setTimeout(() => {
        if (touched || $('#panel-lettura').hidden) return;
        set(true);
        setTimeout(() => { if (!touched) set(false); }, 7000);
      }, 1300);
    };
    document.addEventListener('dashboard:tab', (e) => { if (e.detail === 'lettura') onShow(); });
    if (!$('#panel-lettura').hidden) onShow();
  }

  /* Bottone principale dell'Archivio: dove riprendere a leggere */
  function paintCta() {
    const st = stats();
    const done = st.next === -1;
    const i = done ? Math.max(st.fav, 0) : st.next;
    const n = String(i + 1).padStart(2, '0');
    const label = st.read === 0 ? `Inizia dal N.${n}` : done ? 'Rileggi' : `Continua dal N.${n}`;
    // a libro finito: una riga di J.A.R.V.I.S. e il bottone per rileggere (dalla preferita, se c'è un voto)
    $('#book-done').hidden = !done;
    $('#book-done').textContent = done ? `Archivio completo, signore. ${st.total} storie su ${st.total}.` : '';
    $('#book-cta').dataset.index = String(i);
    $('#book-cta-label').textContent = label;
    $('#book-cta').setAttribute('aria-label', `${label}: ${STORIES[i].storia}`);
  }

  function init() {
    $('#book-title').textContent = LIBRO.titolo;
    $('#book-meta').textContent = LIBRO.dettagli;
    $('#book-cover').src = LIBRO.copertina;
    $('#book-cover').alt = LIBRO.copertinaAlt;
    $('#book-glow').style.backgroundImage = `url('${LIBRO.copertina}')`;
    $('#book-blurb').textContent = LIBRO.retro.replace('{n}', String(STORIES.length));
    $('#bb-bg').style.backgroundImage = `url('${LIBRO.copertina}')`;
    // il volume in tre numeri, calcolati dai dati
    $('#phases-sub').textContent = `in ${['', 'una', 'due', 'tre', 'quattro', 'cinque'][ERE.length] || ERE.length} fasi`;
    data = load();
    // si parte con aperta solo la fase in cui sta leggendo; le altre mostrano il ventaglio
    const st0 = stats();
    readingEra = st0.next < 0 ? -1 : eraOf(STORIES[st0.next]);
    ERE.forEach((_, e) => { if (e !== Math.max(0, readingEra)) collapsed.add(e); });
    render();
    initDossier();
    paintCta();
    paintMap();
    flipBook = livingObject($('#book-obj'), $('#book-obj').parentElement).flip;
    initRetro();
    document.addEventListener('reading:change', () => { paintCta(); paintMap(); });
    $('#read-map').addEventListener('click', (e) => {
      const b = e.target.closest('.rm-era');
      if (!b) return;
      const e0 = Number(b.dataset.era);
      if (collapsed.has(e0)) togglePhase(e0, true);
      $(`#story-list .phase[data-era="${e0}"]`).scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    });
    $('#book-cta').addEventListener('click', (e) => open(Number(e.currentTarget.dataset.index)));
    $('#book-all').addEventListener('click', (e) => {
      e.preventDefault();
      $('.phases').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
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
  let swapTimer = 0;

  function greeting(hour) {
    if (hour >= 5 && hour < 12) return 'Buongiorno';
    if (hour >= 12 && hour < 18) return 'Buon pomeriggio';
    return 'Buonasera';
  }



  /* --- Lo sapevi? Un mazzo mescolato; avanti e indietro come pagine --- */
  let order = [];  // indici di CURIOSITA, mescolati una volta per visita
  let pos = 0;

  function shuffle() {
    order = CURIOSITA.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  }

  /* --- Lo sapevi? Lo dice J.A.R.V.I.S. ---
     sotto il nucleo compare una domanda, battuta a macchina come un sottotitolo.
     Toccando il nucleo (o la domanda) arriva la risposta; toccandolo ancora, la domanda dopo */
  let typing = 0;
  let answered = false;

  function typeLine(el, text) {
    cancelAnimationFrame(typing);
    if (prefersReducedMotion()) { el.textContent = text; return; }
    const t0 = performance.now();
    const step = (now) => {
      const n = Math.min(text.length, Math.floor((now - t0) / 26));
      el.textContent = text.slice(0, n);
      el.classList.toggle('is-typing', n < text.length);
      if (n < text.length) typing = requestAnimationFrame(step);
    };
    el.textContent = '';
    typing = requestAnimationFrame(step);
  }

  function paintFact() {
    const f = CURIOSITA[order[pos]];
    const q = $('#voice-q');
    $('#voice-cat').textContent = f.cat;
    $('#voice-cat').dataset.cat = f.cat;
    q.setAttribute('aria-label', f.domanda);
    typeLine($('#voice-q-text'), f.domanda);
    $('#voice-text').textContent = f.testo;
    $('#voice-src').textContent = f.fonte;
    setAnswer(false);
  }

  function setAnswer(open) {
    answered = open;
    $('#voice').classList.toggle('is-open', open);
    $('#voice-q').setAttribute('aria-expanded', String(open));
    $('#voice-a').setAttribute('aria-hidden', String(!open));
    $('#voice-hint').textContent = open ? 'Tocca il nucleo per un\'altra' : 'Tocca il nucleo per la risposta';
  }

  function reveal() {
    if (answered) return;
    cancelAnimationFrame(typing);
    $('#voice-q-text').textContent = CURIOSITA[order[pos]].domanda;
    $('#voice-q-text').classList.remove('is-typing');
    setAnswer(true);
    const core = $('#core');
    core.classList.add('is-speaking');
    setTimeout(() => core.classList.remove('is-speaking'), 900);
  }

  // dir: 1 avanti, -1 indietro. La risposta si richiude e arriva la domanda nuova
  function showFact(dir) {
    const n = CURIOSITA.length;
    pos = (pos + dir + n) % n;
    if (dir === 1 && pos === 0) shuffle(); // finito il mazzo: si rimescola
    const v = $('#voice');
    clearTimeout(swapTimer);
    if (prefersReducedMotion()) { paintFact(); return; }
    v.classList.add('is-swapping');
    swapTimer = setTimeout(() => { paintFact(); v.classList.remove('is-swapping'); }, answered ? 260 : 140);
  }

  // il tocco sul nucleo: prima la risposta, poi la curiosità dopo
  const advance = () => (answered ? showFact(1) : reveal());

  // trascinamento orizzontale sulla domanda (telefono): avanti e indietro
  function initSwipe() {
    const deck = $('#voice');
    let x0 = null;
    let y0 = 0;
    deck.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { x0 = e.clientX; y0 = e.clientY; } });
    deck.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      const dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) { deck.dataset.swiped = '1'; showFact(dx < 0 ? 1 : -1); }
    });
    deck.addEventListener('pointercancel', () => { x0 = null; });
  }

  /* --- Il nucleo: un occhio vivo ---
     · senza mouse (telefono) si guarda intorno da solo: piccoli scatti verso un punto, come un occhio
     · col mouse guarda il cursore ovunque sia nella pagina; se il mouse sta fermo torna a guardarsi intorno
     · ogni tocco lo spinge (rinculo a molla); toccato troppe volte di fila si arrabbia e diventa rosso,
       poi si calma piano piano */
  const ANGER_LINES = ['Signore, la prego', 'Non sono un campanello', 'Sto perdendo la pazienza', 'Protocollo di autodifesa'];
  const CALM = [143, 227, 255], CALM_HI = [200, 243, 255], CALM_W = [230, 249, 255];
  const AMBER = [255, 176, 58], AMBER_HI = [255, 214, 150], AMBER_W = [255, 236, 205];
  const RED = [255, 59, 48], RED_HI = [255, 150, 136], RED_W = [255, 222, 214];
  let angerLine = false; // mentre è arrabbiato la barra in alto mostra lui, non l'ora

  function initCore() {
    const core = $('#core');
    const btn = $('#core-btn');
    const still = prefersReducedMotion();
    const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ');

    // stato fisico: posizione, velocità, bersaglio (x/y tra -1 e 1), scala
    const st = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, s: 1, vs: 0, ts: 1 };
    let mode = 'wander'; // wander | mouse | touch
    let nextGlance = 0, lastMouse = 0, anger = 0, lastTap = 0, taps = 0, hits = 0, lastT = 0, raf = 0, visible = true;

    const glance = (now) => {
      // a volte torna a guardare Marco (il centro), a volte guarda altrove; pause irregolari
      const home = Math.random() < 0.35;
      st.tx = home ? 0 : (Math.random() * 2 - 1) * 0.7;
      st.ty = home ? 0 : (Math.random() * 2 - 1) * 0.5;
      nextGlance = now + 1400 + Math.random() * 2600;
    };
    const aim = (cx, cy, reach) => {
      const r = btn.getBoundingClientRect();
      const dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
      st.tx = Math.max(-1, Math.min(1, dx / reach));
      st.ty = Math.max(-1, Math.min(1, dy / reach));
    };

    const paintColor = () => {
      // calmo (azzurro) → irritato (ambra) → arrabbiato (rosso): niente rosa slavato a metà strada
      const t = Math.min(1, anger / 0.75);
      const [a, b, u] = t < 0.5 ? [[CALM, CALM_HI, CALM_W], [AMBER, AMBER_HI, AMBER_W], t * 2]
                                : [[AMBER, AMBER_HI, AMBER_W], [RED, RED_HI, RED_W], t * 2 - 1];
      core.style.setProperty('--cc', mix(a[0], b[0], u));
      core.style.setProperty('--ch', mix(a[1], b[1], u));
      core.style.setProperty('--cw', mix(a[2], b[2], u));
      core.classList.toggle('is-angry', anger > 0.55);
    };

    const say = (text) => {
      const out = $('#hero-date');
      const status = out.parentElement;
      if (text) { angerLine = true; out.textContent = text; status.classList.add('is-angry'); }
      else if (angerLine) { angerLine = false; status.classList.remove('is-angry'); paintClock(); }
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - (lastT || now)) / 1000);
      lastT = now;
      if (mode === 'mouse' && now - lastMouse > 3500) mode = 'wander';
      if (mode === 'wander' && now > nextGlance) glance(now);

      // molla poco smorzata: arriva al bersaglio con un piccolo rimbalzo, come un muscolo
      const k = 70, c = 2 * Math.sqrt(k) * 0.62;
      // micro-deriva: anche quando fissa un punto non è mai del tutto immobile
      const gx = st.tx + Math.sin(now / 910) * 0.045 + Math.sin(now / 373) * 0.02;
      const gy = st.ty + Math.cos(now / 1130) * 0.04 + Math.sin(now / 451) * 0.018;
      st.vx += (k * (gx - st.x) - c * st.vx) * dt;
      st.vy += (k * (gy - st.y) - c * st.vy) * dt;
      st.x += st.vx * dt; st.y += st.vy * dt;
      st.vs += (260 * (st.ts - st.s) - 2 * Math.sqrt(260) * 0.5 * st.vs) * dt;
      st.s += st.vs * dt;

      // arrabbiato: trema; poi la rabbia sbollisce da sola
      const shake = anger > 0.55 ? (anger - 0.4) * 0.09 : 0;
      if (anger > 0 && now - lastTap > 1600) {
        anger = Math.max(0, anger - dt * 0.18);
        if (anger < 0.3) { say(''); hits = 0; }
        if (anger === 0) paintColor(); // ultimo passo: di nuovo azzurro esatto
      }
      core.style.setProperty('--tx', (st.x + (Math.random() - 0.5) * shake).toFixed(3));
      core.style.setProperty('--ty', (st.y + (Math.random() - 0.5) * shake).toFixed(3));
      core.style.setProperty('--cs', st.s.toFixed(3));
      if (anger > 0 || core.classList.contains('is-angry')) paintColor();
      run();
    };
    const run = () => { if (!raf && visible && !document.hidden && !still) raf = requestAnimationFrame(frame); };

    core.classList.add('is-live');
    paintColor();
    glance(performance.now());
    // gira solo quando il nucleo è sullo schermo (batteria)
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; lastT = 0; run(); }).observe(btn);
    }
    document.addEventListener('visibilitychange', () => { lastT = 0; run(); });

    // il mouse c'è: lo segue con lo sguardo, ovunque sia (non serve passarci sopra)
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || mode === 'touch') return;
      mode = 'mouse';
      lastMouse = performance.now();
      aim(e.clientX, e.clientY, 420);
    }, { passive: true });
    document.addEventListener('mouseleave', () => { if (mode === 'mouse') { mode = 'wander'; nextGlance = 0; } });

    // tocco: guarda il dito, si schiaccia e rincula
    btn.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') mode = 'touch';
      aim(e.clientX, e.clientY, btn.offsetWidth / 2);
      st.vx -= st.tx * 6; st.vy -= st.ty * 6; // spinta lontano dal punto toccato
      st.ts = 0.92;
      run();
    });
    const release = () => {
      st.ts = 1;
      if (mode === 'touch') { mode = 'wander'; nextGlance = performance.now() + 700; st.tx = 0; st.ty = 0; }
    };
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('pointerleave', release);

    // la pazienza: tocchi ravvicinati la consumano, una pausa la restituisce
    const provoke = () => {
      const now = performance.now();
      const quick = now - lastTap < 900;
      lastTap = now;
      taps = quick ? taps + 1 : 0;
      if (taps < 2) return false; // un paio di tocchi è curiosità, non fastidio
      anger = Math.min(1, anger + 0.2);
      paintColor();
      if (anger > 0.55) {
        say(ANGER_LINES[Math.min(ANGER_LINES.length - 1, hits++)]);
        if (navigator.vibrate) navigator.vibrate([18, 40, 18]);
        st.vx += (Math.random() - 0.5) * 8; st.vy += (Math.random() - 0.5) * 8;
      }
      run();
      return anger > 0.55;
    };

    const another = () => {
      const angry = provoke();
      const ring = h('span', { class: 'core-ripple', 'aria-hidden': 'true' });
      ring.addEventListener('animationend', () => ring.remove());
      btn.append(ring);
      if (angry) return; // arrabbiato non racconta niente: prima deve calmarsi
      if (navigator.vibrate) navigator.vibrate(8);
      advance();
    };
    btn.addEventListener('click', another);
    $('#voice-q').addEventListener('click', () => {
      const v = $('#voice');
      if (v.dataset.swiped) { delete v.dataset.swiped; return; }
      if (answered) setAnswer(false); else reveal();
    });
    initSwipe();
  }

  /* In alto: data e ora, come la barra di stato di un casco (si aggiorna ogni 20 s) */
  function paintClock() {
    if (angerLine) return;
    const now = new Date();
    $('#hero-date').textContent = `${now.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })} · ${now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}`;
  }

  function refresh() {
    const st = Reading.stats();
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    paintClock();
    $('#welcome-title').textContent = `${greeting(now.getHours())}, Marco.`;

    // Prossima lettura: il primo non letto, o il preferito se sono finiti
    const done = st.next === -1;
    const i = done ? Math.max(st.fav, 0) : st.next;
    const story = STORIES[i];
    const resume = $('#resume');
    const fresh = st.read === 0; // non ha ancora letto niente: si presenta il libro intero
    resume.dataset.index = String(i);
    resume.classList.toggle('is-book', fresh);
    $('#resume-progress').hidden = fresh;
    if (fresh) {
      $('#resume-kicker').textContent = 'Il tuo regalo';
      $('#resume-title').textContent = LIBRO.titolo;
      $('#resume-meta').textContent = `${st.total} storie · Edizione 60 anni`;
      $('#resume-bg').style.backgroundImage = `url('${LIBRO.copertina}')`;
      $('#resume-cover').replaceChildren(h('img', { src: LIBRO.copertina, alt: '', decoding: 'async' }));
      $('#resume-cta').firstChild.textContent = 'Inizia a leggere ';
      resume.setAttribute('aria-label', `${LIBRO.titolo}: ${st.total} storie. Inizia a leggere`);
    } else {
      $('#resume-kicker').textContent = `${done ? 'Da rileggere' : 'Prossima lettura'} · N.${pad(i + 1)}`;
      $('#resume-title').textContent = story.storia;
      $('#resume-meta').textContent = `${story.testata} ${story.numero} · ${story.anno}`;
      $('#resume-bg').style.backgroundImage = story.img ? `url('${story.img}')` : '';
      $('#resume-cover').replaceChildren(story.img ? h('img', { src: story.img, alt: '', decoding: 'async' }) : h('span', { class: 'resume-num', text: story.numero }));
      $('#resume-cta').firstChild.textContent = done ? 'Rileggi ' : 'Continua ';
      // avanzamento dentro la stessa card
      renderSegbar($('#home-segbar'), st.flags);
      $('#home-count').textContent = done ? 'Archivio completato' : `${st.read} di ${st.total} letti`;
      resume.setAttribute('aria-label', `${$('#resume-kicker').textContent}: ${story.storia}, ${story.titolo}. ${st.read} numeri letti su ${st.total}. Apri il dossier`);
    }

    // Anello in alto
    $('#head-ring').style.strokeDashoffset = String(100 - Math.round((st.read / st.total) * 100));
    $('#head-read').textContent = `${st.read}/${st.total}`;
    $('#head-progress').setAttribute('aria-label', `${st.read} numeri letti su ${st.total}. Apri l'archivio`);
  }

  function init() {
    initCore();
    shuffle();
    paintFact();
    $('#resume').addEventListener('click', (e) => {
      const idx = e.currentTarget.dataset.index;
      location.hash = 'lettura';
      setTimeout(() => Reading.open(Number(idx)), 120);
    });
    document.addEventListener('reading:change', refresh);
    refresh();
    setInterval(paintClock, 20000);
  }

  return { init };
})();

/* =====================================================================
   PRIMO INGRESSO · J.A.R.V.I.S. scrive un pensiero, poi la Home compare piano
   ===================================================================== */
const KEY_WELCOME = 'pensierino_visto';
const PENSIERINO = 'Questo è un pensierino in aggiunta al regalo. Kiril spera che tu possa apprezzarlo e trovarlo interessante!';

const Welcome = (() => {
  const box = $('#welcome-note');
  let timers = [];
  let done = false;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function finish() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    storage.set('local', KEY_WELCOME, 'true');
    box.classList.add('is-leaving');
    document.body.classList.add('home-reveal'); // la Home entra un pezzo alla volta
    document.dispatchEvent(new CustomEvent('home:reveal'));
    setTimeout(() => {
      box.hidden = true;
      box.classList.remove('is-leaving');
      document.documentElement.classList.remove('no-scroll');
    }, 900);
    setTimeout(() => document.body.classList.remove('home-reveal'), 3200);
  }

  function maybePlay() {
    if (storage.get('local', KEY_WELCOME) === 'true') return;
    done = false;
    box.hidden = false;
    document.documentElement.classList.add('no-scroll');
    const out = $('#wn-text');
    // il testo intero è già impaginato (invisibile): le righe non si spostano mentre si scrive
    const on = h('span', { class: 'wn-on' });
    const off = h('span', { class: 'wn-off', text: PENSIERINO });
    out.replaceChildren(on, off);
    out.setAttribute('aria-label', PENSIERINO);
    const paint = (k) => { on.textContent = PENSIERINO.slice(0, k); off.textContent = PENSIERINO.slice(k); };
    if (prefersReducedMotion()) {
      paint(PENSIERINO.length);
      later(finish, 5000);
      return;
    }
    // scrittura a macchina, una lettera alla volta, con una pausa sui segni di punteggiatura
    let k = 0;
    const type = () => {
      if (done) return;
      paint(++k);
      if (k < PENSIERINO.length) {
        const ch = PENSIERINO[k - 1];
        later(type, /[.,!?]/.test(ch) ? 380 : 38);
      } else {
        box.classList.add('is-typed');
        later(finish, 3400); // il tempo di rileggerlo
      }
    };
    later(type, 1400);
  }

  box.addEventListener('click', () => {
    // primo tocco: completa la frase; secondo: entra
    if (!box.classList.contains('is-typed')) {
      timers.forEach(clearTimeout);
      $('#wn-text .wn-on').textContent = PENSIERINO;
      $('#wn-text .wn-off').textContent = '';
      box.classList.add('is-typed');
      later(finish, 3400);
    } else finish();
  });

  return { maybePlay };
})();

/* =====================================================================
   TAB 3 · MEDIA · armature, canzoni, film (grafica dell'Archivio)
   ===================================================================== */
const Media = (() => {
  const viewer = $('#viewer');
  let list = []; // ciò che il visore sta sfogliando: armature o locandine
  let vi = 0;
  let opener = null; // chi ha aperto il visore: ci torna il focus alla chiusura

  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>'
  };
  const pad = (n) => String(n).padStart(2, '0');
  const span = (arr) => {
    const y = arr.map((x) => Number(x.anno));
    return Math.min(...y) === Math.max(...y) ? String(y[0]) : `${Math.min(...y)} – ${Math.max(...y)}`;
  };

  /* Elmetto disegnato, se un'armatura non ha l'immagine */
  function helmet([head, face, eyes], forma) {
    const ink = 'stroke="#0b0c0f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    // mezza figura in ombra, come nel disegno a china
    const shade = (d) => `<path d="${d}" fill="#000" opacity="0.28"/>`;
    const HEAD = 'M60 8C34 8 20 26 20 52c0 24 4 42 14 56 7 10 16 14 26 14s19-4 26-14c10-14 14-32 14-56C100 26 86 8 60 8Z';
    const HALF = 'M60 8C86 8 100 26 100 52c0 24-4 42-14 56-7 10-16 14-26 14Z';
    const draw = {
      base: `
        <rect x="12" y="50" width="13" height="28" rx="5" fill="${head}" ${ink}/><rect x="95" y="50" width="13" height="28" rx="5" fill="${head}" ${ink}/>
        <path d="${HEAD}" fill="${head}" ${ink}/>
        <path d="M60 40 46 30 31 36l-2 26 5 14 3 22 11 15h24l11-15 3-22 5-14-2-26-15-6Z" fill="${face}" ${ink}/>
        ${shade(HALF)}
        <path d="M34 60l19 5v7l-17-4ZM86 60l-19 5v7l17-4Z" fill="${eyes}" ${ink} stroke-width="2.4"/>
        <path d="M49 97h22M37 82l9 7M83 82l-9 7M60 8v32" fill="none" ${ink} stroke-width="2.4"/>
        <path d="M31 30c4-8 10-12 17-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
      // elmo tozzo e largo, incassato nelle spalle
      pesante: `
        <path d="M4 122c2-22 14-34 30-38h52c16 4 28 16 30 38Z" fill="${head}" ${ink}/>
        <path d="M28 44c0-20 13-32 32-32s32 12 32 32v36c0 14-12 22-32 22S28 94 28 80Z" fill="${head}" ${ink}/>
        <path d="M37 46h46v32c0 9-9 14-23 14s-23-5-23-14Z" fill="${face}" ${ink}/>
        ${shade('M60 12c19 0 32 12 32 32v36c0 14-12 22-32 22Z')}${shade('M60 102h52c3 6 4 12 4 20H60Z')}
        <path d="M42 54l14 4v6l-14-3ZM78 54l-14 4v6l14-3Z" fill="${eyes}" ${ink} stroke-width="2.4"/>
        <path d="M50 76v10M56.7 76v11M63.3 76v11M70 76v10M60 12v34" fill="none" ${ink} stroke-width="2.4"/>
        <circle cx="16" cy="112" r="3" fill="#0b0c0f"/><circle cx="104" cy="112" r="3" fill="#0b0c0f"/>
        <path d="M38 30c3-5 7-8 12-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
      // maschera di Peter: occhi grandi e niente bocca
      ragno: `
        <path d="M60 8C34 8 22 28 22 54c0 34 20 66 38 68 18-2 38-34 38-68C98 28 86 8 60 8Z" fill="${head}" ${ink}/>
        ${shade('M60 8c26 0 38 20 38 46 0 34-20 66-38 68Z')}
        <path d="M28 50c14 0 25 8 28 24-14 4-27-4-28-24ZM92 50c-14 0-25 8-28 24 14 4 27-4 28-24Z" fill="${eyes}" stroke="${face}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M60 8v28M60 36 44 20M60 36l16-16M60 36l-6 14M60 36l6 14M60 86v36M46 100l14-6 14 6" fill="none" stroke="${face}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M34 32c3-6 7-10 13-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
      // Destino: cappuccio, maschera di ferro con i rivetti, grata sulla bocca
      destino: `
        <path d="M60 4C28 4 14 32 12 66c-1 22-4 40-8 56h112c-4-16-7-34-8-56C106 32 92 4 60 4Z" fill="${head}" ${ink} stroke="#050706"/>
        <path d="M60 4C28 4 14 32 12 66c-1 22-4 40-8 56" fill="none" stroke="#4f8a5e" stroke-width="2.4" opacity="0.9"/>
        <path d="M60 24c-20 0-29 14-29 34 0 26 11 50 29 56 18-6 29-30 29-56 0-20-9-34-29-34Z" fill="${face}" ${ink}/>
        ${shade('M60 24c20 0 29 14 29 34 0 26-11 50-29 56Z')}
        <path d="M37 54h17v9H40ZM83 54H66v9h14Z" fill="${eyes}" ${ink} stroke-width="2.4"/>
        <path d="M60 60v18M50 86h20v12H50ZM55 86v12M60 86v12M65 86v12M34 46l20 3M86 46l-20 3" fill="none" ${ink} stroke-width="2.4"/>
        <g fill="#0b0c0f"><circle cx="45" cy="34" r="1.8"/><circle cx="60" cy="30" r="1.8"/><circle cx="75" cy="34" r="1.8"/><circle cx="38" cy="74" r="1.8"/><circle cx="82" cy="74" r="1.8"/><circle cx="60" cy="106" r="1.8"/></g>`,
    };
    return `<svg viewBox="0 0 120 126" aria-hidden="true">${draw[forma] || draw.base}</svg>`;
  }

  /* Intestazione di sezione, come "Le storie" dell'Archivio */
  // titolo di sezione: una parola nel font Stark (come i titoli dei film) e sotto la frase
  const head = (id, word, title) => h('div', { class: 'mx-head sec-title' },
    h('h3', { id },
      h('span', { class: 'st-word', text: word }),
      h('span', { class: 'st-sub', text: title }))
  );

  /* Riquadro come una "fase" dell'Archivio: sfondo sfocato, numero grande, binario che scorre */
  function group({ bg, big, num, name, years, text, items, label }) {
    const rail = h('ol', { class: 'rail mx-rail', 'aria-label': label }, ...items);
    if (rail.querySelector('.ril')) rilievoRail(rail);
    items.forEach((li, k) => li.style.setProperty('--k', k));
    const arrows = h('div', { class: 'rail-arrows', 'aria-hidden': 'true' },
      h('button', { type: 'button', class: 'rail-btn', tabindex: '-1', html: ICON.prev, onclick: () => rail.scrollBy({ left: -rail.clientWidth * 0.8, behavior: 'smooth' }) }),
      h('button', { type: 'button', class: 'rail-btn', tabindex: '-1', html: ICON.next, onclick: () => rail.scrollBy({ left: rail.clientWidth * 0.8, behavior: 'smooth' }) })
    );
    const upd = () => {
      arrows.children[0].disabled = rail.scrollLeft < 4;
      arrows.children[1].disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
    };
    rail.addEventListener('scroll', upd, { passive: true });
    requestAnimationFrame(upd);
    return h('section', { class: 'phase mx-group' },
      bg ? h('span', { class: 'phase-bg', 'aria-hidden': 'true', style: `background-image:url('${bg}')` }) : null,
      h('span', { class: 'phase-big', 'aria-hidden': 'true', text: big }),
      h('div', { class: 'phase-head mx-group-head' },
        h('span', { class: 'phase-num', text: num }),
        h('span', { class: 'phase-name', text: name }),
        h('span', { class: 'phase-years', text: years })
      ),
      h('div', { class: 'phase-inner' },
        text ? h('p', { class: 'phase-text', text }) : null,
        h('div', { class: 'rail-wrap' }, rail, arrows),
        railPos(rail, items)
      )
    );
  }

  /* --- Armature --- */
  // un url() dentro una variabile CSS si risolve rispetto al foglio di stile (css/): serve l'indirizzo completo
  const artUrl = (src) => new URL(src, document.baseURI).href;
  const FLIP_IC = '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/></svg>';
  function armorCard(a, k, kind) {
    // fumetti: la vignetta sta su uno sfondo fatto di sé stessa, sfocata (variabile --art, vedi CSS)
    // solo i fumetti si ingrandiscono: lì guardare il disegno da vicino ha senso
    const pic = () => rilievoBox(a.img) || h('img', { src: a.img, alt: '', loading: 'lazy', decoding: 'async' });
    const carta = kind !== 'film'; // tutte quelle dei fumetti hanno la stessa veste
    const tinta = `--c1:${a.colori[0]};--c2:${a.colori[1]}`;
    const art = a.img && carta
      ? h('button', { type: 'button', class: 'mx-arm-art', 'data-kind': kind, 'data-i': String(k), 'aria-label': `Ingrandisci: ${a.nome}`, style: `--art:url('${artUrl(a.img)}')` }, pic())
      : a.img ? h('span', { class: 'mx-arm-art', 'data-kind': kind, 'data-i': String(k) }, pic())
      : h('span', { class: 'mx-arm-art is-drawn', 'data-kind': kind, 'data-i': String(k), style: tinta, html: helmet(a.colori, a.forma) });
    // la scheda si gira: davanti l'armatura, dietro il «Lo sapevi?»
    const front = h('div', { class: 'mx-face mx-front' },
      art,
      h('div', { class: 'mx-arm-body' },
        h('span', { class: 'mx-arm-meta', text: `${a.anno} · ${a.dove}` }),
        h('h4', { class: 'mx-arm-name', text: a.nome }),
        h('p', { class: 'mx-arm-note', text: a.nota }),
        a.aneddoto ? h('button', { type: 'button', class: 'mx-flip', 'aria-label': `Lo sapevi? Una curiosità sulla ${a.nome}` },
          h('span', { text: 'Lo sapevi?' }),
          h('span', { class: 'mx-flip-ic', 'aria-hidden': 'true', html: FLIP_IC })) : null
      )
    );
    // il retro: stessa scheda scura del davanti, ma in un altro ordine.
    // in alto l'armatura in piccolo, poi la curiosità grande, in fondo nome e anno
    const back = a.aneddoto ? h('div', { class: 'mx-face mx-back', 'aria-hidden': 'true' },
      a.img
        ? h('span', { class: 'mx-back-art', 'aria-hidden': 'true', style: `--art:url('${artUrl(a.img)}')` },
            pic())
        : h('span', { class: 'mx-back-art is-drawn', 'aria-hidden': 'true', style: tinta, html: helmet(a.colori, a.forma) }),
      h('div', { class: 'mx-back-body' },
        h('span', { class: 'mx-back-kicker', text: 'Lo sapevi?' }),
        h('p', { class: 'mx-back-text', text: a.aneddoto }),
        h('span', { class: 'mx-back-sign' }, h('b', { text: a.nome }), ` · ${a.anno}`)),
      h('button', { type: 'button', class: 'mx-flip mx-flip-back', tabindex: '-1' },
        h('span', { text: "Torna all'armatura" }),
        h('span', { class: 'mx-flip-ic', 'aria-hidden': 'true', html: FLIP_IC }))
    ) : null;
    return h('li', { class: `mx-arm is-${carta ? 'fumetti' : 'film'}` }, h('div', { class: 'mx-card' }, front, back));
  }

  /* --- Film --- */
  function filmCard(f, i) {
    return h('li', { class: 'mx-film' },
      f.poster
        ? h('span', { class: 'mx-poster', 'data-i': String(i) },
            h('img', { src: f.poster, alt: '', loading: 'lazy', decoding: 'async' }))
        : h('span', { class: 'mx-poster is-gen', 'aria-hidden': 'true' },
            h('span', { class: 'mx-poster-year', text: String(f.anno) }),
            h('span', { class: 'mx-poster-title', text: f.titolo })),
      h('span', { class: 'mx-film-meta', text: String(f.anno) }),
      h('b', { class: 'mx-film-title', text: f.titolo }),
      h('span', { class: 'mx-film-role', text: f.ruolo }),
      f.spoiler
        ? h('button', { type: 'button', class: 'mx-spoiler', 'aria-expanded': 'false', 'aria-label': 'Spoiler sul finale: tocca per leggerlo' },
            h('span', { class: 'mx-spoiler-tag', 'aria-hidden': 'true', text: 'Spoiler · tocca per leggere' }),
            h('span', { class: 'mx-spoiler-text', text: f.spoiler }))
        : null,
      f.fumetto
        ? h('button', { type: 'button', class: 'mx-comic-link', 'data-story': String(f.fumetto - 1), 'aria-label': `Nel fumetto: N.${pad(f.fumetto)}, ${STORIES[f.fumetto - 1].storia}` },
            h('span', { text: `Nel fumetto · N.${pad(f.fumetto)}` }), h('span', { 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' }))
        : null,
      f.id
        ? h('a', { class: 'mx-disney', href: DISNEY_URL(f.id), target: '_blank', rel: 'noopener', 'aria-label': `Guarda ${f.titolo} su Disney+`, html: `Disney+ ${ICON.ext}` })
        : h('span', { class: 'mx-disney is-cinema', text: 'Al cinema' })
    );
  }

  function render() {
    // Armature: carta e cinema, ognuna nel suo riquadro
    const { fumetti, missioni, speciali, film } = ARMATURE;
    $('#media-armature').replaceChildren(
      head('mx-h-arm', 'Armature', 'Dalla latta alla nanotecnologia'),
      group({ bg: fumetti.find((a) => a.img)?.img, big: '01', num: '', name: 'Nei fumetti', years: `${span(fumetti)} · ${fumetti.length} armature`,
        text: 'Ogni artista che ha preso in mano la serie ha ridisegnato l\'armatura: ecco le tappe che hanno fatto scuola.',
        label: 'Armature dei fumetti', items: fumetti.map((a, k) => armorCard(a, k, 'fumetti')) }),
      group({ bg: missioni.find((a) => a.img)?.img, big: '02', num: '', name: 'Per ogni missione', years: `${span(missioni)} · ${missioni.length} armature`,
        text: 'Quando l\'armatura di sempre non basta, Tony ne costruisce una su misura. Per lo spazio, per il gelo, o per un amico da fermare.',
        label: 'Armature dei fumetti per missioni speciali', items: missioni.map((a, k) => armorCard(a, k, 'missioni')) }),
      group({ bg: speciali.find((a) => a.img)?.img, big: '03', num: '', name: 'Speciali', years: `${span(speciali)} · ${speciali.length} armature`,
        text: 'Quelle fatte per gli altri, quelle nate copiando le sue, e quella del suo lato peggiore.',
        label: 'Armature speciali dei fumetti', items: speciali.map((a, k) => armorCard(a, k, 'speciali')) }),
      group({ bg: 'assets/film/iron-man.webp', big: '04', num: '', name: 'Nei film', years: `${span(film)} · ${film.length} armature`,
        text: 'Nei film Tony ne costruisce più di ottanta. Queste sono le più importanti, dalla grotta allo schiocco finale.',
        label: 'Armature dei film', items: film.map((a, k) => armorCard(a, k, 'film')) })
    );

    // Canzoni: una scaletta divisa in due lati, come un disco. In ogni brano prima la scena, poi chi la suona
    const year = (c) => Number(c.film.match(/\d{4}/)[0]);
    const side = (list, from, tag, name, bg) => h('section', { class: 'phase mx-group mx-tracks' },
      h('span', { class: 'phase-bg', 'aria-hidden': 'true', style: `background-image:url('${bg}')` }),
      h('div', { class: 'phase-head mx-group-head' },
        h('span', { class: 'phase-num', text: tag }),
        h('span', { class: 'phase-name', text: name }),
        h('span', { class: 'phase-years', text: `${span(list.map((c) => ({ anno: year(c) })))} · ${list.length} brani` })
      ),
      h('ol', { class: 'mx-tracklist', start: String(from + 1) }, ...list.map((c, k) => h('li', { class: 'mx-track', style: `--k:${k}` },
        h('span', { class: 'mx-track-n', text: pad(from + k + 1) }),
        h('span', { class: 'mx-track-body' },
          h('b', { class: 'mx-track-title', text: c.titolo }),
          h('span', { class: 'mx-track-scene', text: c.scena }),
          h('span', { class: 'mx-track-artist', text: `${c.artista} · ${c.film}` })
        ),
        h('a', { class: 'mx-play', href: SPOTIFY_URL(c), target: '_blank', rel: 'noopener', 'aria-label': `Ascolta ${c.titolo} su Spotify`, html: ICON.play })
      ))));
    const latoA = CANZONI.filter((c) => year(c) <= 2010), latoB = CANZONI.filter((c) => year(c) > 2010);
    $('#media-canzoni').replaceChildren(
      head('mx-h-song', 'Musica', 'La colonna sonora di Tony'),
      side(latoA, 0, 'Lato A', 'Il rock di Tony', 'assets/film/iron-man-2.webp'),
      side(latoB, latoA.length, 'Lato B', 'Dal Natale alla battaglia finale', 'assets/film/endgame.webp')
    );

    // Film: la trilogia e gli Avengers, locandine che scorrono
    const saga = FILM.filter((f) => f.saga), team = FILM.filter((f) => !f.saga);
    const card = (f) => filmCard(f, FILM.indexOf(f));
    $('#media-film').replaceChildren(
      head('mx-h-film', 'Film', 'Tony Stark al cinema'),
      group({ bg: saga.find((f) => f.poster)?.poster, big: '01', num: '', name: 'La trilogia di Iron Man', years: `${span(saga)} · ${saga.length} film`,
        text: 'I tre film tutti suoi: dalla grotta in Afghanistan al Natale contro il Mandarino.', label: 'La trilogia di Iron Man', items: saga.map(card) }),
      group({ bg: team.find((f) => f.poster)?.poster, big: '02', num: '', name: 'Con gli Avengers', years: `${span(team)} · ${team.length} film`,
        text: 'Da New York a Titano, fino all\'ultima battaglia: Tony guida la squadra e poi la salva.', label: 'Film con gli Avengers', items: team.map(card) })
    );
  }

  /* Selettore in basso: cambia sezione e la porta in vista */
  /* Cambio di sezione morbido: quella vecchia scivola via e si spegne, poi entra la nuova
     dal lato giusto (Armature → Canzoni → Film). Se eri sceso nella lista, il salto
     in cima alla nuova sezione avviene mentre è tutto spento, così non si vede */
  const ORDER = ['armature', 'canzoni', 'film'];
  let current = null, swapT = 0, settleT = 0;
  const parts = (n) => [stages[n]?.box, $(`#media-${n}`)].filter(Boolean);
  function selectSection(name, { scroll = true } = {}) {
    let on;
    for (const b of document.querySelectorAll('.mx-switch-btn')) {
      const sel = b.dataset.media === name;
      b.setAttribute('aria-selected', String(sel));
      b.tabIndex = sel ? 0 : -1;
      if (sel) on = b;
    }
    const ind = $('.mx-switch-ind');
    ind.style.setProperty('--x', `${on.offsetLeft}px`);
    ind.style.setProperty('--w', `${on.offsetWidth}px`);
    const prev = current;
    current = name;
    clearTimeout(swapT);
    clearTimeout(settleT);
    ORDER.forEach((n) => parts(n).forEach((el) => el.classList.remove('is-leaving', 'is-entering')));
    const dir = ORDER.indexOf(name) >= ORDER.indexOf(prev) ? 1 : -1;
    const apply = (animate) => {
      ORDER.forEach((n) => parts(n).forEach((el) => { el.hidden = n !== name; el.classList.remove('is-leaving'); }));
      stages[name]?.show();
      const sec = $(`#media-${name}`);
      const top = sec.getBoundingClientRect().top + window.scrollY - 72;
      if (scroll && window.scrollY > top) window.scrollTo({ top, behavior: 'instant' });
      if (!animate) return;
      parts(name).forEach((el) => { el.style.setProperty('--dir', dir); el.classList.add('is-entering'); });
      settleT = setTimeout(() => parts(name).forEach((el) => el.classList.remove('is-entering')), 700);
    };
    if (!prev || prev === name || prefersReducedMotion()) { apply(false); return; }
    // esce solo ciò che si vede: se il palco è fuori schermo, non serve aspettarlo
    parts(prev).forEach((el) => { el.style.setProperty('--dir', dir); el.classList.add('is-leaving'); });
    swapT = setTimeout(() => apply(true), 190);
  }

  /* Visore a tutto schermo: frecce, scorrimento col dito, tasti */
  function show(i) {
    vi = (i + list.length) % list.length;
    const c = list[vi];
    // l'immagine grande, anche lei in rilievo: ondeggia piano e segue il mouse o il dito
    const box = rilievoBox(c.img, { alt: c.titolo, loading: 'eager' });
    $('#viewer-art').replaceChildren(box || h('img', { src: c.img, alt: c.titolo, decoding: 'async' }));
    $('#viewer-title').textContent = c.titolo;
    $('#viewer-meta').textContent = c.meta;
    const fig = $('#viewer-fig');
    fig.classList.remove('is-in'); void fig.offsetWidth; fig.classList.add('is-in');
  }
  function openViewer(items, i, figure) {
    opener = document.activeElement;
    list = items;
    viewer.classList.toggle('is-figure', figure);
    show(i);
    if (typeof viewer.showModal === 'function') viewer.showModal(); else viewer.setAttribute('open', '');
    document.documentElement.classList.add('no-scroll');
  }

  /* --- Sala delle armature: palco circolare con le armature dei film ---
     al centro quella scelta (fluttua, come in volo), ai lati le vicine, più piccole e in ombra.
     Col dito o col mouse si trascina il palco; un tocco su una laterale la porta al centro,
     un tocco su quella centrale la apre a tutto schermo. */
  /* --- Il palco: un carosello a tre piani di profondità ---
     al centro uno grande e "in volo", ai lati due scuri, oltre si spengono (grigi, sfocati, quasi spariti).
     Gira da solo piano; si trascina col dito o col mouse; un tocco su uno laterale lo porta al centro,
     uno su quello centrale fa o.open. Serve per armature, locandine e dischi */
  const lerp = (a, b, t) => a + (b - a) * t;

  /* --- Armature in 3D sul palco ---
     Il motore sta nella cartella effetti/ e si carica solo quando il palco si vede. Disegna una sola
     armatura per volta, quella al centro; le altre restano immagini. Se manca qualcosa (motore, file,
     scheda grafica) resta l'immagine normale.
     GIRO: quanto può ruotare ognuna verso sinistra e verso destra (0.35 = circa 18 gradi, 0.56 = circa 30).
     È diverso per ognuna: dal lato in cui il viso si stringe o si vedono i bordi si ferma prima.
     Il terzo numero è la proporzione dell'immagine (larghezza / altezza) */
  const GIRO = {
    'mark-01': [0.2, 0.33, 0.5683], 'mark-03': [0.54, 0.56, 0.408], 'mark-05': [0.42, 0.56, 0.48], 'mark-07': [0.36, 0.56, 0.4012],
    'mark-42': [0.36, 0.52, 0.4558], hulkbuster: [0.34, 0.36, 0.9362], 'mark-50': [0.56, 0.46, 0.3922], 'mark-85': [0.38, 0.56, 0.4418],
  };
  const slug3d = (src) => src.split('/').pop().replace('.webp', '');
  let motore3d = null;
  const caricaMotore = () => (motore3d ??= ['dati', 'scene', 'rilievo', 'effetti'].reduce((prima, f) => prima.then(() => new Promise((ok, no) => {
    const v = (document.querySelector('script[src*="js/app.js"]')?.src.split('?')[1]) || '';
    document.head.append(h('script', { src: `effetti/${f}.js?${v}`, onload: ok, onerror: no }));
  })), Promise.resolve()).then(() => window.Effetti).catch(() => null));

  // se la rete perde l'immagine: prima quella di riserva, poi un altro tentativo; finché non c'è, niente riquadri vuoti
  function img3d(img, nome, riserva) {
    let prove = 0;
    img.classList.remove('is-ok');
    img.onload = () => img.classList.add('is-ok');
    img.onerror = () => {
      prove += 1;
      if (prove === 1) img.src = riserva;
      else if (prove < 5) setTimeout(() => { if (!img.classList.contains('is-ok')) img.src = prove % 2 ? riserva : `effetti/img/armature/${nome}.webp`; }, 700 * prove);
    };
  }
  // la figura del palco: l'immagine nitida del kit, con quella di prima come riserva
  function statueFig(a) {
    const n = slug3d(a.img);
    const img = h('img', { alt: '', decoding: 'async', draggable: 'false' });
    img3d(img, n, a.img);
    return h('button', { type: 'button', 'aria-label': a.nome },
      h('span', { class: `hg-3d${n === 'hulkbuster' ? ' is-wide' : ''}`, 'data-nome': n, style: `aspect-ratio:${GIRO[n]?.[2] || 0.45}` }, img));
  }

  function statue(stage, figs, visible) {
    const els = figs.map((f) => f.querySelector('.hg-3d'));
    let live = -1;                  // quale armatura è in 3D adesso
    let g = 0, to = 0, k = 9;       // angolo attuale, angolo da raggiungere, prontezza
    let raf = 0, last = 0, show0 = 0, later = 0, off = 0, off2 = 0, turn = 0, held = false, away = false;
    const GIROLENTO = 1.05;         // da sola si gira piano, di continuo, a destra e a sinistra
    const lim = (s) => { const [l, r] = GIRO[els[live]?.dataset.nome] || [0.3, 0.3]; return s < 0 ? s * l : s * r; };
    const load = (i) => { const el = els[i], im = el.firstElementChild; if (!im.getAttribute('src')) im.src = `effetti/img/armature/${el.dataset.nome}.webp`; };
    const step = (now) => {
      raf = 0;
      if (live < 0) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      if (show0) {
        const t = (now - show0) / 1000;
        if (!visible()) { show0 = 0; to = 0; } else { k = 5; to = lim(Math.sin(t * GIROLENTO) * Math.min(1, t * 1.5)); }
      }
      g += (to - g) * (1 - Math.exp(-dt * k));
      if (!show0 && Math.abs(to - g) < 0.0015) g = to;
      // la luce va incontro al giro, così i riflessi scorrono sul metallo
      window.Effetti.muovi(els[live], g, { metallo: 1, nitido: 0.2, lx: -g * 1.1, rx: 0 });
      if (show0 || g !== to) raf = requestAnimationFrame(step); else last = 0; // ferma = nessun consumo
    };
    const run = () => { if (!raf && live >= 0) raf = requestAnimationFrame(step); };
    // riparte da sola poco dopo che la lasci
    const again = (ms) => { clearTimeout(off2); if (!prefersReducedMotion()) off2 = setTimeout(() => { if (live >= 0 && visible() && !held) { show0 = performance.now(); run(); } }, ms); };
    const aim = (s, quick) => { show0 = 0; to = lim(Math.max(-1, Math.min(1, s))); k = quick; run(); again(1600); };
    const flat = () => { els.forEach((el) => el.classList.remove('is-live')); live = -1; g = to = 0; show0 = 0; };
    async function wake(i) {
      clearTimeout(off);
      [i, i - 1, i + 1].forEach((x) => load((x + els.length) % els.length));
      if (away) return;
      if (live === i || !visible()) { if (live === i) again(0); return; }
      const my = ++turn;
      const E = await caricaMotore();
      if (!E) els.forEach((_, x) => load(x)); // senza motore restano le immagini, tutte
      if (!E || my !== turn || !visible()) return;
      const el = els[i];
      try { await el.firstElementChild.decode(); } catch (e) { return; }
      if (my !== turn || !visible()) return;
      flat();
      el.dataset.effetto = `armature/${el.dataset.nome}`;
      el.dataset.comando = 'esterno';
      el.dataset.manuale = '';
      await E.attiva(el);
      if (my !== turn || !E.stato().pronto || E.stato().attivo !== el.dataset.effetto) return;
      const tela = el.querySelector('canvas');
      if (!tela.sorvegliata) {
        // se il telefono toglie la memoria grafica torna l'immagine, poi il 3D riparte
        tela.sorvegliata = true;
        tela.addEventListener('webglcontextlost', flat);
        tela.addEventListener('webglcontextrestored', () => setTimeout(() => wake(cur), 700));
      }
      live = i;
      els.forEach((_, x) => load(x)); // le altre arrivano dopo, senza far aspettare la prima
      // il 3D compare sopra l'immagine identica; solo dopo l'immagine sotto si nasconde
      setTimeout(() => {
        if (my !== turn || live !== i) return;
        el.classList.add('is-live');
        run();
        again(0);
      }, 270);
    }
    let cur = 0;
    // mouse: senza premere, l'armatura guarda verso il puntatore
    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || e.buttons) return;
      const r = stage.getBoundingClientRect();
      aim((e.clientX - r.left - r.width / 2) / Math.min(r.width / 2, 320), 6);
    });
    stage.addEventListener('pointerleave', () => aim(0, 6));
    stage.addEventListener('pointerdown', () => { held = true; });
    ['pointerup', 'pointercancel'].forEach((t) => window.addEventListener(t, () => { held = false; }));
    document.addEventListener('visibilitychange', () => { if (visible()) wake(cur); });
    const ZONA = 0.45; // fin qui il dito ruota l'armatura; oltre, il palco scorre
    return {
      // d = quanto si è mosso il dito, in "passi" del palco. Restituisce di quanto scorre il palco
      drag(d) {
        const a = Math.abs(d), s = Math.sign(d);
        aim(s * Math.sin(Math.min(1, a / ZONA) * Math.PI / 2), 24);
        return s * (a <= ZONA ? a * 0.12 : ZONA * 0.12 + a - ZONA);
      },
      steps: (d) => (Math.abs(d) < 0.8 ? 0 : Math.sign(d) * Math.max(1, Math.round(Math.abs(d) - ZONA / 2))),
      go(i, wait) { cur = i; if (i !== live) turn++; aim(0, 10); clearTimeout(later); later = setTimeout(() => wake(cur), wait); },
      // la sala usa lo stesso motore: il palco glielo lascia e poi se lo riprende
      leave() { away = true; turn++; clearTimeout(later); flat(); },
      enter() { away = false; wake(cur); },
      rect: () => els[cur].getBoundingClientRect(),
      see(on) {
        clearTimeout(off);
        if (on) wake(cur);
        else off = setTimeout(() => { if (away) return; turn++; flat(); window.Effetti?.spegni(); }, 8000); // fuori vista: libera la memoria
      },
    };
  }

  /* --- La sala: l'armatura a schermo intero ---
     Un dito la gira, due dita (o la rotella, o due tocchi) la avvicinano; da vicino il dito ci passeggia sopra
     e lei gira un po', così il rilievo si vede sempre. Entra partendo dal palco e ci ritorna quando si chiude */
  const sala = (() => {
    const MAX = 3.4;
    let dlg, box, img, name, meta, hint, items = [], i = 0, back = null;
    let open = false, closing = false, live = false, turn = 0, raf = 0, last = 0, idle = 0, sway = 0;
    const cur = { g: 0, rx: 0, z: 1, x: 0, y: 0, lx: 0, ly: 0 }, to = { ...cur };
    let W = 0, H = 0, w = 0, cy = 0, ratio = 0.45, k = 12;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const lim = (s) => { const [l, r] = GIRO[box.dataset.nome] || [0.3, 0.3]; return clamp(s, -l, r); };
    const measure = () => {
      W = box.clientWidth; H = box.clientHeight;
      const top = 58, bottom = H < 620 ? 150 : 190; // spazio per i tasti sopra e il nome sotto
      const hh = Math.min(H - top - bottom, (W * 0.9) / ratio);
      w = hh * ratio;
      cy = top + (H - top - bottom) / 2 - H / 2; // centro dell'armatura rispetto al centro dello schermo
      Object.assign(img.style, { width: `${w}px`, height: `${hh}px`, left: `${(W - w) / 2}px`, top: `${(H - hh) / 2}px` });
    };
    // non si può portare fuori dallo schermo
    const keep = () => {
      const mx = Math.max(0, (w * to.z - W * 0.55) / 2), my = Math.max(0, ((w / ratio) * to.z - H * 0.5) / 2);
      to.x = clamp(to.x, -mx, mx); to.y = clamp(to.y, -my, my);
    };
    const step = (now) => {
      raf = 0;
      if (!open) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      // lasciata ferma, riprende a girarsi piano da sola
      if (!prefersReducedMotion() && !closing && !fingers.size && to.z < 1.05 && now > idle) {
        sway += dt;
        const s = Math.sin(sway * 0.95);
        const [l, r] = GIRO[box.dataset.nome] || [0.3, 0.3];
        to.g = (s < 0 ? l : r) * s * 0.92; to.rx = Math.sin(sway * 0.6) * 0.05; to.lx = -s * 0.5; to.ly = 0;
      }
      let moving = false;
      const f = 1 - Math.exp(-dt * k), slow = 1 - Math.exp(-dt * 5);
      for (const key of Object.keys(cur)) {
        const d = to[key] - cur[key];
        cur[key] += d * (now > idle && key !== 'z' && key !== 'x' && key !== 'y' ? slow : f);
        if (Math.abs(d) > (key === 'x' || key === 'y' ? 0.2 : 0.0008)) moving = true;
      }
      const y = cur.y + cy * (closing || cur.z < 1 ? 1 : 1 / cur.z);
      if (live) window.Effetti.muovi(box, cur.g, { rx: cur.rx, zoom: cur.z, x: cur.x, y, w, metallo: 1, nitido: clamp(0.25 + (cur.z - 1) * 0.2, 0.25, 0.6), lx: cur.lx, ly: cur.ly });
      else img.style.transform = `translate(${cur.x}px, ${y}px) scale(${cur.z})`;
      dlg.style.setProperty('--near', clamp((cur.z - 1) / 0.8, 0, 1).toFixed(3));
      if (moving || fingers.size || (!prefersReducedMotion() && to.z < 1.05) || now < idle) raf = requestAnimationFrame(step); else last = 0;
    };
    const run = () => { if (!raf && open) raf = requestAnimationFrame(step); };
    const touch = (ms = 3500) => { idle = performance.now() + ms; sway = 0; run(); };
    // avvicina tenendo fermo il punto sotto il dito o il mouse
    const zoomAt = (z, px, py) => {
      const nz = clamp(z, 1, MAX), q = nz / to.z;
      const ox = px - W / 2, oy = py - H / 2 - cy;
      to.x = ox - (ox - to.x) * q; to.y = oy - (oy - to.y) * q; to.z = nz;
      if (nz === 1) { to.x = 0; to.y = 0; }
      keep(); touch();
    };
    const said = () => { hint.classList.add('is-gone'); try { sessionStorage.setItem('sala_vista', '1'); } catch (e) { /* pazienza */ } };

    async function put(n, from) {
      i = (n + items.length) % items.length;
      const a = items[i], nome = slug3d(a.img), my = ++turn;
      live = false;
      box.classList.remove('is-live');
      box.dataset.nome = nome; box.dataset.effetto = `armature/${nome}`;
      ratio = GIRO[nome]?.[2] || 0.45;
      img3d(img, nome, a.img);
      img.src = `effetti/img/armature/${nome}.webp`;
      name.textContent = a.nome; meta.textContent = `${a.dove} · ${a.anno}`;
      dlg.setAttribute('aria-label', `${a.nome}, vista da vicino`);
      measure();
      Object.assign(to, { g: 0, rx: 0, z: 1, x: 0, y: 0, lx: 0, ly: 0 });
      Object.assign(cur, to, from || {});
      k = 7; last = 0; idle = performance.now() + 700; sway = 0;
      img.style.transform = `translate(${cur.x}px, ${cur.y + cy}px) scale(${cur.z})`;
      run();
      const E = await caricaMotore();
      if (!E || my !== turn || !open) return;
      try { await img.decode(); } catch (e) { return; }
      if (my !== turn || !open) return;
      await E.attiva(box);
      if (my !== turn || !open || !E.stato().pronto || E.stato().attivo !== box.dataset.effetto) return;
      const tela = box.querySelector('canvas');
      if (!tela.inSala) { tela.inSala = true; tela.addEventListener('webglcontextlost', () => { live = false; box.classList.remove('is-live'); }); }
      live = true;
      last = 0; run();
      requestAnimationFrame(() => requestAnimationFrame(() => { if (my === turn && live) box.classList.add('is-live'); }));
    }
    // da dove parte: la posizione dell'armatura sul palco
    const origin = () => {
      const r = back?.rect();
      if (!r || !r.width) return { z: 0.7 };
      return { z: r.width / w, x: r.left + r.width / 2 - W / 2, y: r.top + r.height / 2 - H / 2 - cy };
    };
    function show(list, n, stage) {
      items = list; back = stage; closing = false; open = true;
      stage?.leave();
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      document.documentElement.classList.add('no-scroll');
      hint.classList.toggle('is-gone', (() => { try { return sessionStorage.getItem('sala_vista') === '1'; } catch (e) { return false; } })());
      ratio = GIRO[slug3d(items[n].img)]?.[2] || 0.45;
      measure();
      put(n, prefersReducedMotion() ? null : origin());
    }
    function hide(then) {
      if (!open || closing) return;
      closing = true;
      back?.go(i); // il palco si mette sulla stessa armatura, dietro, prima che si riveda
      const done = () => { open = false; closing = false; turn++; live = false; box.classList.remove('is-live'); dlg.classList.remove('is-closing'); dlg.close(); then?.(); };
      if (prefersReducedMotion()) { done(); return; }
      dlg.classList.add('is-closing');
      Object.assign(to, { g: 0, rx: 0, lx: 0, ly: 0 }, origin());
      k = 13; idle = performance.now() + 2000; run();
      setTimeout(done, 380);
    }

    const fingers = new Map();
    function init() {
      dlg = $('#sala'); box = $('#sala-box'); img = box.querySelector('img');
      name = $('#sala-name'); meta = $('#sala-meta'); hint = $('#sala-hint');
      const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      hint.textContent = mouse ? 'Trascina per girarla, usa la rotella per avvicinarti' : 'Trascina per girarla, allarga due dita per avvicinarti';
      $('#sala-close').addEventListener('click', () => hide());
      $('#sala-prev').addEventListener('click', () => put(i - 1));
      $('#sala-next').addEventListener('click', () => put(i + 1));
      $('#sala-go').addEventListener('click', () => { const a = items[i]; hide(() => spotArmor(a)); });
      dlg.addEventListener('cancel', (e) => { e.preventDefault(); hide(); });
      dlg.addEventListener('close', () => { document.documentElement.classList.remove('no-scroll'); back?.enter(); });
      dlg.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') put(i - 1);
        if (e.key === 'ArrowRight') put(i + 1);
        if (e.key === '+' || e.key === '=') zoomAt(to.z * 1.4, W / 2, H / 2 + cy);
        if (e.key === '-') zoomAt(to.z / 1.4, W / 2, H / 2 + cy);
      });
      let moved = 0, tapT = 0, tapX = 0, tapY = 0, pinch = 0, pz = 1;
      const mid = () => { const p = [...fingers.values()]; return [(p[0].x + p[1].x) / 2, (p[0].y + p[1].y) / 2, Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)]; };
      box.addEventListener('pointerdown', (e) => {
        if (e.button > 0 || closing) return;
        try { box.setPointerCapture(e.pointerId); } catch (err) { /* già rilasciato */ }
        fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (fingers.size === 1) moved = 0;
        if (fingers.size === 2) { [, , pinch] = mid(); pz = to.z; moved = 99; }
        k = 20; touch();
      });
      box.addEventListener('pointermove', (e) => {
        const f = fingers.get(e.pointerId);
        if (!f) {
          // mouse senza premere: la luce lo segue
          if (e.pointerType === 'mouse' && !closing) { to.lx = (e.clientX / W - 0.5) * 1.6; to.ly = (0.5 - e.clientY / H) * 1.2; run(); }
          return;
        }
        const dx = e.clientX - f.x, dy = e.clientY - f.y;
        if (fingers.size >= 2) {
          const [ax, ay] = mid();
          f.x = e.clientX; f.y = e.clientY;
          const [bx, by, d] = mid();
          zoomAt(pz * (d / Math.max(20, pinch)), bx, by);
          to.x += bx - ax; to.y += by - ay; keep();
        } else {
          f.x = e.clientX; f.y = e.clientY;
          moved += Math.abs(dx) + Math.abs(dy);
          const near = clamp((to.z - 1) / 0.6, 0, 1);
          to.g = lim(to.g + (dx / Math.min(W, 520)) * lerp(1.7, 0.7, near));
          to.rx = clamp(to.rx + (dy / H) * lerp(0.7, 0.25, near), -0.16, 0.16);
          to.lx = clamp(to.lx - (dx / W) * 1.6, -0.9, 0.9);
          if (near > 0) { to.x += dx * near; to.y += dy * near; keep(); }
        }
        if (moved > 12) said();
        touch();
      });
      const now = () => performance.now();
      const up = (e) => {
        if (!fingers.delete(e.pointerId)) return;
        if (fingers.size === 1) moved = 99;
        if (!fingers.size && e.type === 'pointerup' && moved < 10) {
          // due tocchi vicini: avvicina in quel punto, o torna intera
          if (now() - tapT < 330 && Math.hypot(e.clientX - tapX, e.clientY - tapY) < 40) { k = 9; zoomAt(to.z > 1.2 ? 1 : 2.3, e.clientX, e.clientY); tapT = 0; said(); }
          else { tapT = now(); tapX = e.clientX; tapY = e.clientY; }
        }
        touch();
      };
      box.addEventListener('pointerup', up);
      box.addEventListener('pointercancel', up);
      box.addEventListener('dragstart', (e) => e.preventDefault());
      dlg.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (closing) return;
        k = 12; said();
        zoomAt(to.z * Math.exp(-e.deltaY * (e.ctrlKey ? 0.012 : 0.0022) * (e.deltaMode ? 20 : 1)), e.clientX, e.clientY);
      }, { passive: false });
      // Safari: niente ingrandimento della pagina mentre si allargano le dita
      dlg.addEventListener('gesturestart', (e) => e.preventDefault());
      window.addEventListener('resize', () => { if (open) { measure(); keep(); run(); } });
      document.addEventListener('visibilitychange', () => { if (open && !document.hidden) { last = 0; run(); } });
    }
    return { init, show };
  })();

  function carousel(kind, items, o) {
    const n = items.length;
    const box = h('div', { class: `mx-stagebox is-${kind}`, 'data-for': o.section, hidden: true });
    const stage = h('div', { class: `mx-stage hangar is-${kind}`, tabindex: '0', role: 'group', 'aria-roledescription': 'carosello', 'aria-label': o.label },
      h('span', { class: 'mx-glow', 'aria-hidden': 'true' }));
    const track = h('div', { class: 'hg-track' });
    stage.append(track);
    const figs = items.map((it, i) => { const f = o.fig(it, i); f.classList.add('hg-fig'); f.tabIndex = -1; f.dataset.i = String(i); return f; });
    track.append(...figs);
    const meta = h('span', { class: 'hg-meta' });
    const name = h('b', { class: 'hg-name' });
    const label = h('p', { class: 'hg-label', 'aria-live': 'polite' }, meta, name);
    const segs = items.map((it, i) => h('button', { type: 'button', tabindex: '-1', 'data-i': String(i), 'aria-label': o.name(it) }, h('i')));
    const segBar = h('div', { class: 'hg-segs', 'aria-hidden': 'true' }, ...segs);
    const action = h('div', { class: 'hg-action' });
    // niente frecce: cambia da solo, col dito o con i puntini. Tutto ha altezza fissa,
    // così il palco è identico nelle tre sezioni e sotto non salta niente
    box.append(stage, h('div', { class: 'hg-cap' }, label), segBar, action);

    let cur = o.start ?? 0;
    let drag = 0;
    let dragging = false;
    const wrap = (k) => ((k % n) + n + n / 2) % n - n / 2; // distanza più breve sul cerchio
    // distanze dal centro: il primo vicino e il secondo (più larghe su schermi grandi)
    const gaps = () => { const w = stage.clientWidth; return [Math.min(w * o.g1, o.max1), Math.min(w * o.g2, o.max2)]; };
    const place = () => {
      const [g1, g2] = gaps();
      figs.forEach((f, i) => {
        const k = wrap(i - cur - drag);
        const a = Math.abs(k);
        const x = a <= 1 ? a * g1 : a <= 2 ? lerp(g1, g2, a - 1) : g2 + (a - 2) * (g2 - g1);
        const t2 = Math.min(1, Math.max(0, a - 1)); // 0 fino al primo vicino, 1 al secondo
        const sc = a <= 1 ? lerp(1, 0.8, a) : lerp(0.8, 0.62, t2);
        const br = a <= 1 ? lerp(1, 0.66, a) : lerp(0.66, 0.3, t2);
        const op = a <= 1.4 ? 1 : a <= 2 ? lerp(1, 0.5, (a - 1.4) / 0.6) : Math.max(0, 0.5 - (a - 2) * 1.3);
        f.style.transform = `translateX(calc(-50% + ${(Math.sign(k) * x).toFixed(1)}px)) scale(${sc.toFixed(3)})`;
        f.style.opacity = op.toFixed(2);
        f.style.filter = t2 > 0 ? `brightness(${br.toFixed(2)}) grayscale(${t2.toFixed(2)}) blur(${(t2 * 2.5).toFixed(1)}px)` : `brightness(${br.toFixed(2)})`;
        f.style.zIndex = String(10 - Math.round(a * 2));
        f.classList.toggle('is-center', a < 0.5);
        f.style.pointerEvents = a > 1.6 ? 'none' : '';
      });
    };
    const caption = () => {
      const it = items[cur];
      name.textContent = o.name(it);
      meta.textContent = o.meta(it);
      action.replaceChildren(...(o.action ? [o.action(it)].filter(Boolean) : []));
      fitName();
      label.classList.remove('is-in'); void label.offsetWidth; label.classList.add('is-in');
    };
    // il nome sta sempre su una riga: se è lungo, il carattere si stringe un po'
    const fitName = () => {
      name.style.fontSize = '';
      if (!label.clientWidth) return;
      let fs = parseFloat(getComputedStyle(name).fontSize);
      while (name.scrollWidth > label.clientWidth && fs > 22) { fs -= 1; name.style.fontSize = `${fs}px`; }
    };
    // i puntini: quello attivo è una barretta che si riempie mentre aspetta il prossimo cambio
    const paintSegs = (state, ms = 0) => {
      segs.forEach((sg, i) => {
        sg.classList.toggle('is-on', i === cur);
        sg.classList.remove('is-run');
      });
      const on = segs[cur];
      on.style.setProperty('--dur', `${ms}ms`);
      if (state === 'run') { void on.offsetWidth; on.classList.add('is-run'); }
    };
    // giro automatico: lento, si ferma quando lo tocchi e riparte dopo un po'; fermo se non si vede
    let auto = 0, pausedUntil = 0, seen = false;
    const spin = o.statue ? statue(stage, figs, () => seen && !box.hidden && !document.hidden) : null;
    const AUTO_MS = 6000;
    const tick = () => {
      clearTimeout(auto);
      if (prefersReducedMotion() || !seen || document.hidden || box.hidden || $('#panel-media').hidden) { paintSegs('idle'); return; }
      const wait = pausedUntil - performance.now();
      if (wait > 0 || dragging) { paintSegs('idle'); auto = setTimeout(tick, Math.max(wait, 400)); return; }
      paintSegs('run', AUTO_MS);
      auto = setTimeout(() => {
        if (dragging || document.querySelector('dialog[open]')) { pausedUntil = performance.now() + 2000; tick(); return; }
        go(cur + 1, true);
      }, AUTO_MS);
    };
    const hold = () => { pausedUntil = performance.now() + 15000; tick(); };
    new IntersectionObserver(([en]) => { seen = en.isIntersecting; tick(); spin?.see(seen); }).observe(stage);
    document.addEventListener('visibilitychange', tick);
    const go = (i, fromAuto = false) => {
      if (!fromAuto) hold();
      track.classList.toggle('is-auto', fromAuto); // da solo si muove più lento e morbido
      cur = ((i % n) + n) % n;
      drag = 0;
      track.classList.remove('is-dragging');
      place();
      caption();
      tick();
      spin?.go(cur, fromAuto ? 1150 : 580); // il 3D passa alla nuova quando è arrivata al centro
    };

    // trascinamento (dito e mouse): il palco segue, al rilascio si ferma sul più vicino
    let x0 = 0, t0 = 0, moved = false, pid = null;
    stage.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      hold();
      pid = e.pointerId; x0 = e.clientX; t0 = performance.now(); moved = false; dragging = true;
    });
    stage.addEventListener('pointermove', (e) => {
      if (!dragging || e.pointerId !== pid) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; try { stage.setPointerCapture(pid); } catch (err) { /* già rilasciato */ } track.classList.add('is-dragging'); }
      drag = -(spin ? spin.drag(dx / gaps()[0]) : dx / gaps()[0]);
      place();
    });
    const end = (e) => {
      if (!dragging || (e && e.pointerId !== pid)) return;
      dragging = false;
      if (!moved) return;
      const v = (e ? e.clientX - x0 : 0) / Math.max(1, performance.now() - t0); // px/ms
      let st = spin ? spin.steps(-(e ? e.clientX - x0 : 0) / gaps()[0]) : Math.round(drag);
      if (st === 0 && Math.abs(v) > (spin ? 0.5 : 0.35)) st = v < 0 ? 1 : -1;
      go(cur + st);
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', () => { if (dragging) { dragging = false; go(cur); } });
    stage.addEventListener('click', (e) => {
      if (moved) { moved = false; return; }
      const f = e.target.closest('.hg-fig');
      if (!f) return;
      const i = Number(f.dataset.i);
      if (i === cur) { hold(); o.open(cur); } else go(i);
    });
    stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hold(); });
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.open(cur); }
    });
    segBar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(Number(b.dataset.i)); });
    window.addEventListener('resize', place);
    const show = () => { place(); fitName(); tick(); };
    document.addEventListener('dashboard:tab', (e) => { if (e.detail === 'media') show(); });
    go(cur, true);
    return { box, show, cur: () => cur, spin: spin && { ...spin, go: (i) => { if (i !== cur) go(i, false); } } };
  }

  const stages = {};
  // porta in vista una scheda dentro la sua fila: la pagina scende, la fila scorre, la scheda si accende
  function spot(card, then) {
    if (!card) return;
    const rail = card.closest('.rail');
    const smooth = prefersReducedMotion() ? 'auto' : 'smooth';
    const r = card.getBoundingClientRect();
    if (rail) {
      const rr = rail.getBoundingClientRect();
      rail.scrollTo({ left: rail.scrollLeft + r.left - rr.left - (rail.clientWidth - r.width) / 2, behavior: smooth });
    }
    window.scrollTo({ top: window.scrollY + r.top - (innerHeight - r.height) / 2 + 30, behavior: smooth });
    card.classList.remove('is-spot');
    setTimeout(() => {
      void card.offsetWidth;
      card.classList.add('is-spot');
      then?.();
      setTimeout(() => card.classList.remove('is-spot'), 1600);
    }, prefersReducedMotion() ? 0 : 520);
  }
  function spotArmor(a) {
    const btn = $('#media-armature').querySelector(`.mx-arm-art[data-kind="film"][data-i="${ARMATURE.film.indexOf(a)}"]`);
    const card = btn?.closest('.mx-arm');
    spot(card, () => { if (!card.classList.contains('is-flipped')) card.querySelector('.mx-front .mx-flip')?.click(); });
  }

  function initStages() {
    const hero = $('#mx-hero');
    const arm = ARMATURE.film.filter((a) => a.img);
    stages.armature = carousel('armor', arm, {
      section: 'armature', label: 'Sala delle armature: frecce per sfogliare, Invio per vederla da vicino',
      start: arm.length - 1, g1: 0.33, max1: 170, g2: 0.56, max2: 290,
      statue: true, fig: statueFig,
      name: (a) => a.nome, meta: (a) => `${a.dove} · ${a.anno}`,
      // dal palco alla sua scheda qui sotto, già girata sul «Lo sapevi?»
      action: (a) => (a.aneddoto
        ? h('button', { type: 'button', class: 'hg-go', onclick: () => spotArmor(a),
            html: `Lo sapevi? ${ICON.down}` })
        : null),
      open: (i) => sala.show(arm, i, stages.armature.spin), // un tocco: a schermo intero
    });
    const films = FILM.filter((f) => f.poster);
    stages.film = carousel('poster', films, {
      section: 'film', label: 'I film di Tony: frecce per sfogliare, Invio per la sua scheda',
      start: 0, g1: 0.36, max1: 190, g2: 0.6, max2: 330,
      fig: (f) => h('button', { type: 'button', 'aria-label': f.titolo }, h('img', { src: f.poster, alt: '', decoding: 'async', draggable: 'false' })),
      name: (f) => f.titolo, meta: (f) => String(f.anno),
      action: (f) => (f.id
        ? h('a', { class: 'hg-go', href: DISNEY_URL(f.id), target: '_blank', rel: 'noopener', 'aria-label': `Guarda ${f.titolo} su Disney+`, html: `Guarda su Disney+ ${ICON.ext}` })
        : h('span', { class: 'hg-go is-cinema', text: 'Al cinema' })),
      open: (i) => spot($('#media-film').querySelector(`.mx-poster[data-i="${FILM.indexOf(films[i])}"]`)?.closest('li')),
    });
    const poster = (c) => (FILM.find((f) => c.film.startsWith(`${f.titolo} (`)) || FILM[0]).poster;
    stages.canzoni = carousel('disc', CANZONI, {
      section: 'canzoni', label: 'Le canzoni dei film: frecce per sfogliare, Invio per ascoltare su Spotify',
      start: 0, g1: 0.36, max1: 190, g2: 0.6, max2: 330,
      fig: (c) => h('button', { type: 'button', 'aria-label': `${c.titolo}, ${c.artista}` },
        h('span', { class: 'disc', 'aria-hidden': 'true' }, h('span', { class: 'disc-label', style: `background-image:url('${poster(c)}')` }))),
      name: (c) => c.titolo, meta: (c) => `${c.artista} · ${c.film.replace(/ \(\d{4}\)/, "")}`,
      action: (c) => h('a', { class: 'hg-go is-spotify', href: SPOTIFY_URL(c), target: '_blank', rel: 'noopener', 'aria-label': `Ascolta ${c.titolo} su Spotify`, html: `${ICON.play} Ascolta su Spotify` }),
      open: (i) => window.open(SPOTIFY_URL(CANZONI[i]), '_blank', 'noopener'),
    });
    hero.append(stages.armature.box, stages.canzoni.box, stages.film.box);
  }

  function init() {
    render();
    requestAnimationFrame(() => selectSection('armature', { scroll: false }));
    const seg = $('#media-seg');
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('.mx-switch-btn');
      if (b) selectSection(b.dataset.media);
    });
    seg.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const btns = [...seg.querySelectorAll('.mx-switch-btn')];
      const k = btns.findIndex((b) => b.getAttribute('aria-selected') === 'true');
      const n = btns[(k + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length];
      selectSection(n.dataset.media);
      n.focus();
    });
    // l'indicatore va misurato quando il pannello è visibile
    document.addEventListener('dashboard:tab', (e) => { if (e.detail === 'media') requestAnimationFrame(() => selectSection($('.mx-switch-btn[aria-selected="true"]').dataset.media, { scroll: false })); });
    window.addEventListener('resize', () => { if (!$('#panel-media').hidden) selectSection($('.mx-switch-btn[aria-selected="true"]').dataset.media, { scroll: false }); });

    initStages();
    // il selettore si fa da parte mentre scorri in giù e torna appena risali
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      seg.classList.toggle('is-tucked', y > lastY && y > 160 && !$('#panel-media').hidden);
      lastY = y;
    }, { passive: true });
    document.addEventListener('dashboard:tab', () => seg.classList.remove('is-tucked'));
    // dai film al fumetto: apre il dossier di quel numero nell'Archivio
    $('#media-film').addEventListener('click', (e) => {
      const b = e.target.closest('.mx-comic-link');
      if (!b) return;
      location.hash = 'lettura';
      setTimeout(() => Reading.open(Number(b.dataset.story)), 120);
    });

    $('#media-armature').addEventListener('click', (e) => {
      // girare la scheda: dal bottone «Lo sapevi?», o toccando il retro
      const flip = e.target.closest('.mx-flip, .mx-back');
      if (flip) {
        const card = flip.closest('.mx-arm');
        const on = card.classList.toggle('is-flipped');
        card.querySelector('.mx-front').setAttribute('aria-hidden', String(on));
        card.querySelector('.mx-back').setAttribute('aria-hidden', String(!on));
        card.querySelectorAll('.mx-front button').forEach((x) => { x.tabIndex = on ? -1 : 0; });
        card.querySelector('.mx-flip-back').tabIndex = on ? 0 : -1;
        (on ? card.querySelector('.mx-flip-back') : card.querySelector('.mx-front .mx-flip')).focus({ preventScroll: true });
        return;
      }
      const b = e.target.closest('button.mx-arm-art');
      if (!b) return;
      const items = ARMATURE[b.dataset.kind].filter((a) => a.img);
      openViewer(items.map((a) => ({ img: a.img, titolo: a.nome, meta: `${a.dove} · ${a.anno}` })), items.indexOf(ARMATURE[b.dataset.kind][Number(b.dataset.i)]), true);
    });
    $('#media-film').addEventListener('click', (e) => {
      // riquadro spoiler: un tocco scopre il testo, un altro lo ricopre
      const sp = e.target.closest('button.mx-spoiler');
      if (sp) {
        const open = sp.classList.toggle('is-open');
        sp.setAttribute('aria-expanded', String(open));
        sp.setAttribute('aria-label', open ? 'Spoiler sul finale: tocca per nasconderlo' : 'Spoiler sul finale: tocca per leggerlo');
        return;
      }
    });

    sala.init();
    livingObject($('#viewer-art'), viewer);
    $('#viewer-close').addEventListener('click', () => viewer.close());
    $('#viewer-prev').addEventListener('click', () => show(vi - 1));
    $('#viewer-next').addEventListener('click', () => show(vi + 1));
    viewer.addEventListener('close', () => {
      document.documentElement.classList.remove('no-scroll');
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    });
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(vi - 1);
      if (e.key === 'ArrowRight') show(vi + 1);
    });
    // col dito: l'immagine segue il dito; di lato = precedente/successiva, in giù = chiudi
    const fig = $('#viewer-fig');
    const back = (ms = 260) => {
      fig.style.transition = `transform ${ms}ms var(--out), opacity ${ms}ms`;
      fig.style.transform = '';
      fig.style.opacity = '';
      setTimeout(() => { fig.style.transition = ''; }, ms + 20);
    };
    onSwipe(viewer, {
      move(axis, dx, dy) {
        fig.style.transition = 'none';
        if (axis === 'x') fig.style.transform = `translateX(${dx * 0.6}px) rotate(${dx * 0.012}deg)`;
        else if (dy > 0) { fig.style.transform = `translateY(${dy}px) scale(${1 - Math.min(dy, 300) / 1500})`; fig.style.opacity = String(1 - Math.min(dy, 300) / 600); }
        return true;
      },
      end(axis, dx, dy, v) {
        if (axis === 'x' && (Math.abs(dx) > 50 || Math.abs(v) > 0.5)) { fig.style.transform = ''; fig.style.opacity = ''; show(vi + (dx < 0 ? 1 : -1)); return; }
        if (axis === 'y' && (dy > 120 || v > 0.6)) { viewer.close(); fig.style.transform = ''; fig.style.opacity = ''; return; }
        back();
      }
    });
    // col mouse: trascinare di lato resta possibile
    let x0 = null;
    viewer.addEventListener('pointerdown', (e) => { x0 = e.pointerType === 'mouse' ? e.clientX : null; });
    viewer.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) show(vi + (dx < 0 ? 1 : -1));
    });
  }

  return { init };
})();

/* =====================================================================
   IL REGALO · lettera e buono a tutta pagina, in stile fumetto
   ===================================================================== */
const Gift = (() => {
  const dlg = $('#gift');
  const pages = $('#gift-pages');
  const hasVouchers = () => Boolean(BUONI && BUONI.attivo && BUONI.lista && BUONI.lista.length);

  /* Coda della nuvoletta: un cuneo curvo disegnato in SVG (riempimento bianco che copre il bordo
     della nuvoletta, contorno solo sui due lati), così l'attacco è pulito */
  function tail(side) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'cm-tail');
    svg.setAttribute('viewBox', '0 0 34 30');
    svg.setAttribute('aria-hidden', 'true');
    // base orizzontale (coda in alto o in basso) oppure verticale (coda a destra o a sinistra)
    svg.innerHTML = side
      ? '<path d="M1 2 C 10 9, 20 15, 32 27 C 19 21, 10 19, 1 18"/>'
      : '<path d="M2 1 C 10 10, 18 20, 31 28 C 24 18, 22 9, 22 1"/>';
    return svg;
  }

  /* Nuvoletta: testo diviso in parole, che compaiono una dopo l'altra quando il personaggio parla */
  function balloon(el, text) {
    const words = text.split(/\s+/);
    const p = h('p', { class: 'cm-text' });
    words.forEach((w, i) => {
      p.append(h('span', { class: 'cm-word', style: `--w:${i}`, text: w }));
      if (i < words.length - 1) p.append(' ');
    });
    el.replaceChildren(p, tail(/tail-(left|right)/.test(el.className)));
    el.setAttribute('aria-label', text);
    el.style.setProperty('--words', String(words.length));
  }

  function fill() {
    $('#cm-caption').textContent = FUMETTO.didascalia;
    FUMETTO.vignette.forEach((t, k) => balloon($(`#cm-b${k + 1}`), t));
    balloon($('#vc-intro-text'), FUMETTO.sorpresa);

    // lettera: frammenti separati da ---, con un piccolo segno a mano tra l'uno e l'altro
    const frags = LETTERA.testo.trim().split(/\n\s*-{3,}\s*\n/);
    const body = $('#cl-body');
    body.replaceChildren();
    frags.forEach((f, i) => {
      if (i) body.append(h('span', { class: 'cl-sep', 'aria-hidden': 'true', text: '✦' }));
      body.append(h('div', { class: 'cl-frag' }, ...f.trim().split('\n').map((line) => h('p', { text: line }))));
    });
    $('#cl-sign').textContent = LETTERA.firma;

    // buoni
    const withV = hasVouchers();
    $('#page-voucher').hidden = !withV;
    $('#gift-more').hidden = !withV;
    if (withV) {
      $('#bn-kicker').textContent = BUONI.presenta || '';
      $('#bn-title').textContent = BUONI.titolo;
      $('#bn-list').replaceChildren(...BUONI.lista.map((b, i) => h('li', { class: 'bn-ticket', style: `--k:${i}` },
        h('div', { class: 'bn-stub', 'aria-hidden': 'true' },
          h('span', { class: 'bn-stub-label', text: 'Buono' }),
          h('b', { class: 'bn-stub-n', text: String(i + 1).padStart(2, '0') })
        ),
        h('div', { class: 'bn-main' },
          h('p', { class: 'bn-for', text: 'Valido per' }),
          h('h4', { class: 'bn-name', text: b.titolo }),
          h('p', { class: 'bn-text', text: b.testo }),
          h('div', { class: 'bn-foot' },
            h('span', { class: 'bn-serial', 'aria-hidden': 'true', text: `SI-2512-${String(i + 1).padStart(2, '0')}` }),
            h('span', { class: 'bn-sign' }, h('small', { text: 'Firmato' }), h('b', { text: BUONI.firma || LETTERA.firma }))
          )
        )
      )));
    }
    const n = withV ? 3 : 2;
    $('#gift-dots').replaceChildren(...Array.from({ length: n }, () => h('i')));
  }

  /* ---------- La tavola: una vignetta alla volta ---------- */
  let step = 0;
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const panel = (k) => $(`#cm-grid [data-step="${k}"]`);
  const TOTAL = 3;

  function readTime(k) {
    const words = FUMETTO.vignette[k - 1].split(/\s+/).length;
    return Math.max(2600, words * 300); // tempo per leggere con calma
  }

  function talk(k, instant = false) {
    const p = panel(k);
    p.classList.add('is-talking');
    if (instant) p.classList.add('is-instant');
    if (k === TOTAL) {
      $('#cm-hint').classList.add('is-gone');
      later(() => { $('#cm-next').hidden = false; }, instant ? 0 : 900);
    } else {
      later(() => show(k + 1), instant ? 1400 : readTime(k));
    }
  }

  function show(k) {
    clearTimers();
    step = k;
    const p = panel(k);
    p.classList.add('is-in');
    // la nuvoletta arriva quando l'azione della vignetta è finita (Iron Man in volo nella prima)
    later(() => talk(k), k === 1 ? 1250 : 700);
  }

  // tocco: se la vignetta sta ancora "parlando", completa la frase; altrimenti passa alla successiva
  function advance() {
    if (!step) return;
    const p = panel(step);
    if (!p.classList.contains('is-talking')) { clearTimers(); talk(step, true); return; }
    if (step < TOTAL) show(step + 1);
  }

  function resetComic() {
    clearTimers();
    step = 0;
    $('#cm-grid').querySelectorAll('.cm-panel').forEach((p) => p.classList.remove('is-in', 'is-talking', 'is-instant'));
    $('#cm-next').hidden = true;
    $('#cm-hint').classList.remove('is-gone');
  }

  function playComic() {
    resetComic();
    if (prefersReducedMotion()) {
      for (let k = 1; k <= TOTAL; k++) panel(k).classList.add('is-in', 'is-talking', 'is-instant');
      step = TOTAL;
      $('#cm-hint').classList.add('is-gone');
      $('#cm-next').hidden = false;
      return;
    }
    later(() => show(1), 350);
  }

  // pallino attivo = pagina il cui inizio è più vicino alla posizione di scorrimento
  function syncDots() {
    const visible = [...pages.querySelectorAll('.gift-page:not([hidden])')];
    const y = pages.scrollTop + pages.clientHeight * 0.35;
    let i = 0;
    visible.forEach((pg, k) => { if (pg.offsetTop <= y) i = k; });
    [...$('#gift-dots').children].forEach((d, k) => d.classList.toggle('is-on', k === i));
    if (dlg.dataset.page !== String(i)) {
      dlg.dataset.page = String(i);
      if (i === 2) $('#page-voucher').classList.add('is-in');
    }
  }

  function open() {
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    pages.scrollTop = 0; // dopo l'apertura: a dialog chiuso lo scroll non si può azzerare
    $('#page-voucher').classList.remove('is-in');
    dlg.dataset.page = '';
    syncDots();
    document.documentElement.classList.add('no-scroll');
    $('#gift-close').focus({ preventScroll: true });
    playComic();
  }

  function close() {
    if (!dlg.open || dlg.classList.contains('is-closing')) return;
    clearTimers();
    if (prefersReducedMotion()) { dlg.close(); return; }
    dlg.classList.add('is-closing');
    setTimeout(() => { dlg.close(); dlg.classList.remove('is-closing'); }, 260);
  }

  function init() {
    fill();
    $('#open-gift').addEventListener('click', open);
    // pop-up: all'arrivo sulla Home si presenta per intero, poi resta la sola faccina
    // (così non copre a lungo le frecce delle curiosità); scorrendo si chiude subito
    const pop = $('#open-gift');
    let shrink;
    const announce = (ms) => {
      pop.classList.remove('is-compact');
      clearTimeout(shrink);
      shrink = setTimeout(() => pop.classList.add('is-compact'), ms);
    };
    announce(7000);
    document.addEventListener('home:reveal', () => announce(9000));
    document.addEventListener('dashboard:tab', (e) => { if (e.detail === 'messaggio') announce(4500); });
    window.addEventListener('scroll', () => { if (window.scrollY > 40) { clearTimeout(shrink); pop.classList.add('is-compact'); } }, { passive: true });
    if (storage.get('local', 'messaggio_aperto') === '1') pop.classList.add('is-read');
    pop.addEventListener('click', () => { storage.set('local', 'messaggio_aperto', '1'); pop.classList.add('is-read'); });
    $('#gift-close').addEventListener('click', close);
    // "avanti": scorre alla pagina successiva (vignette → lettera → buoni)
    const goNext = (e) => {
      e.stopPropagation();
      const page = e.currentTarget.closest('.gift-page');
      pages.scrollTo({ top: page.offsetTop + page.offsetHeight, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    };
    $('#gift-more').addEventListener('click', goNext);
    $('#cm-next').addEventListener('click', goNext);
    $('#page-comic').addEventListener('click', advance);
    pages.addEventListener('scroll', syncDots, { passive: true });
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dlg.addEventListener('close', () => {
      clearTimers();
      document.documentElement.classList.remove('no-scroll');
      $('#open-gift').focus({ preventScroll: true });
    });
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
  else Intro.start(afterIntroPlayed);
}

boot();
