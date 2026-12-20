# STARK OS · Archivio di Marco

Sito statico (HTML, CSS e JS vanilla) con intro a fumetti "MARK.25", terminale J.A.R.V.I.S. a 3 domande e una dashboard con lettera, Reading Companion e download del segnalibro in 3D.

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
| `LETTERA` | data, testo (template string: gli a capo vengono mantenuti) e firma |
| `BUONO` | box "Protocollo attivo / Buono regalo" (`attivo: false` lo nasconde) |
| `QUESTIONS` | le domande (con livello), le risposte accettate e gli hint; il numero è libero |
| `JARVIS_ERRORI` | le frasi ironiche per le risposte sbagliate |
| `INTRO_IMAGES` | `null` = l'intro sfoglia le immagini dei numeri (`img` in STORIES) più `INTRO_EXTRA`; `[]` = solo pagine disegnate in CSS; oppure un elenco di file |
| `TAB_STAMPA_ATTIVA` | `false` = solo Messaggio e Archivio; `true` = torna la tab "Stampa 3D" |
| `LIBRO` | titolo e dettagli del volume nel Reading Companion |
| `STORIES` | i 15 numeri del volume con il loro dossier: `img` (`assets/storie/NN.webp`, `null` = copertina disegnata), `trama`, `curiosita`, `film`. Non cambiare gli `id` dopo la consegna: sono le chiavi dei progressi salvati |
| `INTRO_EXTRA` | tavole aggiuntive per l'intro finché non ci sono tutte le immagini dei numeri |
| `INTRO_TITLE`, `INTRO_SUBTITLE` | titolo dell'intro ("MARK.25") e riga sotto |
| `INTRO_FLASH_WORDS` | le parole che compaiono nelle vignette dell'intro |
| `INTRO_TIMING` | tempi dell'intro (sfoglio, ingresso titolo, dissolvenza) |
| `STL_PATH` | percorso del file STL |

Nota sulle storie: le schede del libro elencano 14 voci; *Iron Man #215/216* è stato diviso in due storie per arrivare alle 15 dichiarate. Gli autori mancanti si completano dall'indice del volume.

Per i test: nel footer della dashboard trovi "Rivedi intro" e "Blocca di nuovo".

## Sul telefono

- Da Safari/Chrome: **Condividi → Aggiungi a Home**. Il sito si apre a tutto schermo come un'app, con l'icona del reattore (`assets/icon.svg`, `assets/apple-touch-icon.png`).
- La chat di J.A.R.V.I.S. segue l'altezza reale dello schermo: con la tastiera aperta il campo di risposta resta visibile.
- Nell'Archivio la scheda si chiude trascinandola in basso; scorrendo l'immagine a destra/sinistra si passa alla tavola successiva.
