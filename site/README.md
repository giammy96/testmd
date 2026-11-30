# TonyTubo.tv — nuova versione

Sito statico indipendente, pubblicabile gratuitamente con GitHub Pages.

## Stato

Prima base UI: homepage responsive, sezioni Dirette / Archivio / Programmazione, ricerca e filtro categoria. Il catalogo è alimentato da `data/catalog.json`.

## Vincoli gratuiti

- Hosting statico: GitHub Pages.
- Build e pubblicazione: GitHub Actions.
- Nessun backend, database gestito o servizio esterno a pagamento.
- Nessun video viene copiato o ospitato in questo repository.

GitHub Pages non è un server video né un servizio di streaming live. La riproduzione verrà collegata solo dopo aver verificato una sorgente video legittima e compatibile con il modello gratuito.

## Catalogo

Ogni elemento di `data/catalog.json` può avere: `id`, `title`, `description`, `category`, `date`, `thumbnail`, `embedUrl`. Non inserire URL di contenuti privati o protetti senza autorizzazione.

## Pubblicazione

Il workflow in `.github/workflows/tonytubo-pages.yml` pubblica la cartella `site/` su GitHub Pages a ogni push su `main`.
