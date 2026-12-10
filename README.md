# Canto di Natale

Un sito leggero, in italiano, che spiega *A Christmas Carol* (1843) di Charles Dickens:
le cinque strofe una per una, i personaggi, i temi, il contesto vittoriano e la fortuna dell'opera.

Solo HTML e CSS statici, senza framework. Il carattere (Libre Caslon Text, licenza SIL OFL)
è incluso nel sito in `assets/fonts/`, circa 80 KB in tutto, così l'aspetto è lo stesso su ogni dispositivo. Un piccolo script facoltativo
(`assets/tema.js`) gestisce il selettore del tema chiaro/scuro/sistema; senza JavaScript
il sito segue il tema del sistema.

## Struttura

- `index.html`: presentazione e indice
- `strofe/strofa-1.html` … `strofa-5.html`: riassunto e analisi di ogni strofa
- `personaggi.html`, `temi.html`, `contesto.html`, `eredita.html`
- `assets/style.css`: unico foglio di stile (tema chiaro e scuro)
- `assets/tema.js`: selettore del tema e menu scorrevole su telefono
- `assets/fonts/`: Libre Caslon Text (normale, corsivo, grassetto) e licenza

## Vederlo in locale

```sh
python3 -m http.server 8000
```

poi apri <http://localhost:8000>. Funziona anche aprendo direttamente `index.html` nel browser.

## Pubblicazione

Il workflow `.github/workflows/pages.yml` pubblica il sito su GitHub Pages a ogni push su `main`.
Va abilitato una volta sola: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Le citazioni provengono dal testo originale inglese, di pubblico dominio; le traduzioni sono originali.
