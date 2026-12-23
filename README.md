# STARK OS · Archivio di Marco

Sito statico (HTML, CSS e JS vanilla) con intro a fumetti "MARKVEL", chat con J.A.R.V.I.S. (6 domande con indizi e spiegazioni) e una dashboard con lettera, Reading Companion e download del segnalibro in 3D.

```
index.html               struttura della pagina
css/style.css            design system "Stark OS"
js/app.js                logica + CONFIGURAZIONE in cima al file
assets/                  storie/ (immagini dei numeri: 01.webp … 15.webp), archivio/ (tavole provvisorie), segnalibro_marco.stl
segnalibro_ironman.scad  modello 3D parametrico del segnalibro
robots.txt               blocca l'indicizzazione
```

## 1. Esportare l'STL

Apri `segnalibro_ironman.scad` con [OpenSCAD](https://openscad.org) e modifica le variabili in cima (testo, data, misure).

- **Interfaccia grafica:** F6 (render completo), poi *File › Export › Export as STL* e salva come `assets/segnalibro_marco.stl`.
- **Da terminale:**
  ```bash
  openscad -o assets/segnalibro_marco.stl segnalibro_ironman.scad
  ```

Finché il file non c'è, la tab "Stampa 3D" mostra "File in arrivo" al posto del pulsante di download.

## 2. Pubblicare

- **Netlify:** trascina l'intera cartella su <https://app.netlify.com/drop>.
- **GitHub Pages:** fai il push della cartella in un repository, poi *Settings › Pages › Deploy from a branch* (`main`, cartella `/root`).

Nota: se apri `index.html` con un doppio clic (`file://`), il controllo sull'STL non funziona e vedrai sempre "File in arrivo". Per provarlo in locale usa un piccolo server, ad esempio:

```bash
python3 -m http.server 8000
```

## 3. Modificare i contenuti

Tutto si trova nel blocco **CONFIGURAZIONE** in cima a `js/app.js`:

| Costante | Cosa contiene |
|---|---|
| `FUMETTO` | la tavola a fumetti che si apre per prima dalla busta: didascalia, le tre battute di Iron Man (una per vignetta, compaiono una alla volta) e la battuta sopra i buoni. Una parola tra \*asterischi\* è scritta con forza. Il personaggio è `assets/ironman-vignetta.webp` |
| `LETTERA` | mittente, testo e firma. Nel testo una riga con soli trattini (`---`) separa i foglietti; dopo i trattini si può scrivere il momento (`--- notte`), che cambia la luce e il disegnino: `strada`, `fumetti`, `monitor`, `notte`, `pioggia`, `natale`; `<3` diventa un cuore disegnato; gli a capo vengono mantenuti |
| `BUONI` | ultima pagina del regalo: "Stark Industries presenta", titolo, lista dei buoni (titolo + testo) e firma. `attivo: false` la toglie |
| `PENSIERINO` | il messaggio che J.A.R.V.I.S. scrive la prima volta che si entra dopo il quiz (si vede una volta sola; per rivederlo cancella `pensierino_visto` dal localStorage) |
| `JARVIS_HOME` | Home. Le frasi di J.A.R.V.I.S. sotto il nucleo: come introduce una domanda (`prima`), cosa dice a ogni colpo di fila (`rabbia`, un gruppo per colpo, nell'ultimo si spegne), quando lo si tocca da spento, quando torna, quando fa pace, quando lo si tiene premuto, quando nessuno lo tocca. Se ne aggiungono quante se ne vuole; i gruppi di `rabbia` devono restare sei.. Anche `trottola` (se lo si fa girare), `serie` (dopo un po' di domande) e le frasi del nome in alto: `archivio`, `finito`, `armature`, `canzoni`, `film` |
| `ARMATURE` | tab Media → Armature. Nel riquadro «Nei fumetti» ci sono tre gruppi, `fumetti` (Le classiche), `missioni` e `speciali`; `film` ha il suo riquadro a parte. Ogni armatura ha nome, dove, anno, `nota`, `aneddoto` («Lo sapevi?») e `img` (in assets/armature/). Quelle dei fumetti hanno anche `storia` (cosa succede), `albi` (dove trovarla: numero, anno, cosa c'è dentro) e, se compaiono nel volume, `volume` (numero della storia da 1 a 15 e in che modo): toccando la scheda si apre un foglio con tutto questo. |
| `assets/sfondi/` | le immagini già sfocate che stanno dietro alle schede delle armature dei fumetti e ai film. Hanno lo stesso nome e la stessa sottocartella dell'originale; se ne manca una, dietro resta semplicemente scuro. |
| `RILIEVO` | le immagini dei fumetti in 3D (armature dei fumetti e copertine dell'Archivio): per ognuna due file in assets/rilievo/, `<nome>-dietro.webp` (la tavola senza la figura) e `<nome>-davanti.webp` (la figura ritagliata). Un'immagine nuova che non è in questa lista si vede piatta, senza errori L'ombra a puntini, il contorno e il salto con le linee d'impatto li aggiunge il CSS («RILIEVO · stampa a fumetti»): `--pop` dice quanto esce la figura, `--punto` quanto è grande il puntino |
| `GIRO` | le 8 armature dei film in 3D sul palco dei Media: quanto ruota ognuna verso sinistra e verso destra (0.35 = circa 18 gradi, 0.56 = circa 30) e la proporzione dell'immagine. Toccando quella al centro si apre la «sala» a schermo intero, dove si gira e si avvicina (`sala` in js/app.js, `MAX` è lo zoom massimo). Il motore e le immagini sono nella cartella `effetti/`; se manca, sul palco restano le immagini normali |
| `CANZONI` | tab Media → Canzoni: titolo, artista, film, scena. Il tasto apre la ricerca su Spotify |
| `FILM` | tab Media → Film: titolo, anno, descrizione e `id` della pagina Disney+ (la parte finale dell'indirizzo). `poster`: locandina in assets/film/ (senza, si vede una locandina disegnata). `saga: true` = trilogia di Iron Man |
| `CURIOSITA` | le curiosità della Home (`cat` + `testo`), una a ogni tocco del nucleo di J.A.R.V.I.S. |
| `QUESTIONS` | le domande: livello, risposte accettate, `soluzione`, `giusta` (cosa dice J.A.R.V.I.S. al primo colpo), `quasi` (battute per certe risposte incomplete o sbagliate), `indizi` (dal più vago al più esplicito) e `spiegazione` mostrata dopo; il numero è libero |
| `JARVIS_BENVENUTO` | i messaggi di benvenuto; `{natale}` diventa "Oggi è Natale", "È la vigilia di Natale"… secondo la data |
| `JARVIS_ULTRON`, `JARVIS_REGOLE` | le risposte ai pulsanti "Chi è Ultron?" e "Come funziona?" |
| `JARVIS_ERRORI`, `JARVIS_OK_DOPO`, `JARVIS_FINALE` | le frasi per le risposte sbagliate, per quelle giuste dopo un errore o un indizio, e la chiusura |
| `JARVIS_CONVERSAZIONE` | cosa risponde se Marco gli parla d'altro («ciao», «grazie», «ti amo»…); non conta come errore |
| `JARVIS_ATTESA`, `JARVIS_SILENZIO` | cosa dice se Marco scrive altro prima di cominciare, e se resta fermo per mezzo minuto |
| `INTRO_IMAGES` | `null` = l'intro usa le tavole di `INTRO_TAVOLE` e le copertine dei numeri (`img` in STORIES); oppure un elenco di file |
| `TAB_STAMPA_ATTIVA` | `false` = solo Messaggio e Archivio; `true` = torna la tab "Stampa 3D" |
| `LIBRO` | titolo e dettagli del volume nel Reading Companion |
| `STORIES` | i 15 numeri del volume con il loro dossier: `img` (`assets/storie/NN.webp`, `null` = copertina disegnata), `trama` (ogni ` |` comincia una vignetta nuova), `quadri` (cosa inquadra ogni vignetta della copertina: x, y, ingrandimento), `tinta` (colore del foglio), `curiosita` (tra *asterischi* le parole in evidenza), `film`. Per le armature le inquadrature sono in `QUADRI`. Non cambiare gli `id` dopo la consegna: sono le chiavi dei progressi salvati |
| `INTRO_TAVOLE` | tavole interne per i primi piani a inchiostro e in seppia all'inizio dell'intro |
| `INTRO_TITLE`, `INTRO_SUBTITLE` | titolo dell'intro ("MARKVEL", lettere bucate) e sotto, su due righe: `prima` ("IO SONO") e `da` ("MARK"), che glitcha e diventa `a` ("IRON MAN"); tempo in `INTRO_TIMING.glitchAt` |
| `INTRO_FLASH_WORDS` | le tre scritte che passano in trasparenza sul montaggio, una per fase |
| `INTRO_TIMING` | tempi dell'intro, in stile Marvel Studios: montaggio veloce (inchiostro, seppia, colore), titolo in metallo 3D con le lettere bucate, dissolvenza al buio verso J.A.R.V.I.S. |
| `STL_PATH` | percorso del file STL |

Nota sulle storie: le schede del libro elencano 14 voci; *Iron Man #215/216* è stato diviso in due storie per arrivare alle 15 dichiarate. Gli autori mancanti si completano dall'indice del volume.

Per i test: nel footer della dashboard trovi "Rivedi intro" e "Blocca di nuovo".

## Sul telefono

- **Copia sul telefono** (`sw.js`): nel browser restano in memoria le cose già viste; aperto dall'icona sulla schermata Home, il sito si salva tutto (circa 13 MB) una volta sola e si apre anche senza rete. Quando esce una versione nuova si scaricano solo i file cambiati.
- **Prima di pubblicare** lancia sempre `python3 prepara.py`: aggiorna in `sw.js` l'elenco dei file e alza da solo il numero di versione `?v=`.
- Da Safari/Chrome: **Condividi → Aggiungi a Home**. Il sito si apre a tutto schermo come un'app, con l'icona del reattore azzurro di J.A.R.V.I.S. (`assets/apple-touch-icon.png` per iPhone, `assets/icon-192.png` e `icon-512.png` per Android, `assets/favicon-32.png` per la scheda del browser).
- La chat di J.A.R.V.I.S. segue l'altezza reale dello schermo: con la tastiera aperta il campo di risposta resta visibile.
- Nell'Archivio la scheda si chiude trascinandola in basso; scorrendo l'immagine a destra/sinistra si passa alla tavola successiva.
