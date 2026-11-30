# TonyTubo.tv — nuova versione

Sito statico indipendente, pubblicabile gratuitamente con GitHub Pages.

## Stato della ricostruzione

- Homepage responsive con navigazione e sezioni Dirette, Archivio e Programmazione.
- Ricerca testuale e filtro per categoria.
- Primo import di 6 schede pubbliche dall'archivio originale.
- Schede collegate alle rispettive pagine originali finché non sarà verificata una sorgente player utilizzabile.
- Conferma di accesso 18+ salvata localmente sul dispositivo.
- Nessun font, framework, database o servizio esterno necessario al funzionamento della UI.

## Stack gratuito

- Hosting statico: GitHub Pages.
- Pubblicazione: GitHub Actions con runner standard su repository pubblico.
- Frontend: HTML, CSS e JavaScript vanilla.
- Catalogo: JSON versionato nel repository.

## Limiti tecnici

GitHub Pages non è un server video né un servizio di streaming live. Non caricare file video pesanti nel repository e non tentare di usare Git LFS come CDN. La riproduzione integrata sarà sviluppata solo dopo aver verificato una sorgente video legittima e compatibile.

La conferma 18+ attuale è un semplice gate di dichiarazione lato browser: non costituisce verifica dell'identità o dell'età e non sostituisce gli adempimenti legali e privacy richiesti per la pubblicazione.

## Catalogo

Il file `data/catalog.json` contiene gli elementi pubblici importati. Campi supportati: `id`, `title`, `description`, `category`, `duration`, `publishedLabel`, `sourceUrl`, `type`.

Le nuove schede si aggiungono al JSON senza modificare il layout. Non inserire URL di contenuti privati o protetti senza autorizzazione.

## Pubblicazione

Il workflow in `.github/workflows/tonytubo-pages.yml` pubblica la cartella `site/` su GitHub Pages a ogni push su `main`.

È necessario che GitHub Pages sia configurato nelle impostazioni del repository con sorgente **GitHub Actions**.
