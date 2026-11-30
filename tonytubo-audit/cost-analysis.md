# TonyTubo.tv — prima analisi costi

Data: 30 novembre 2026. Tutte le cifre sono prezzi pubblici indicativi, non fatture o piani effettivamente verificati.

## 1. Infrastruttura osservata

La scansione pubblica ha rilevato WordPress 7.1.5, tema VidMov, Elementor 4.4.2, BeeTeam368 Extensions/Pro, player DPlayer caricato da `play.webvideocore.net`, chat su `chat.webvideocore.net`, Iubenda, EventON e Daily View. Il sito è dietro Cloudflare; il server di origine non è identificabile dal DNS pubblico.

Il collegamento tra WebVideoCore e StreamingVideoProvider è supportato dalla documentazione del provider e dai domini effettivamente caricati dal sito. Il piano commerciale non è visibile.

## 2. Costi pubblici che possono essere coinvolti

| Voce | Prezzo pubblico | Ricorrenza | Stato |
|---|---:|---|---|
| StreamingVideoProvider Pro | $99/mese | Mensile | Piano possibile, non confermato |
| StreamingVideoProvider Premium | $399/mese | Mensile | Piano possibile, non confermato |
| Iubenda Essentials | da €4,99/mese | Annuale | Servizio rilevato, piano ignoto |
| Iubenda Advanced | da €19,99/mese | Annuale | Servizio rilevato, piano ignoto |
| EventON Daily View | $50/anno | Annuale | Add-on rilevato |
| EventON Full | $60 | Una tantum | Plugin rilevato |
| Tema VidMov | $59 | Una tantum | Tema rilevato |

Il piano Pro di StreamingVideoProvider pubblica 750 GB/mese, 150 GB di storage e live streaming. Premium pubblica 4.000 GB/mese, 600 GB e 20 ore/mese di live transcoding. Non sappiamo quale piano sia stato acquistato. Il piano Plus non include live streaming.

Il prezzo di EventON Daily View è annuale. La presenza dei file del plugin non dimostra che la licenza sia attualmente pagata o rinnovata. La stessa cautela vale per Iubenda e gli altri componenti.

## 3. Alternativa proposta senza rifare il sito

Mantenere WordPress, VidMov ed Elementor. La pagina prodotto VidMov dichiara già il supporto a Bunny Stream: non serve sostituire il CMS o rifare l'archivio da zero.

- VOD: Bunny Stream, con player e transcodifica inclusi; storage da $0,01/GB e distribuzione da $0,005/GB.
- Live + chat: Owncast, software open source, su un VPS europeo.
- Registrazioni: registrare in OBS e caricare i file su Bunny Stream, mantenendo gli URL/integrazione del tema VidMov.
- Calendario: mantenere EventON per ora; valutare più avanti una pagina programma più semplice se Daily View non è indispensabile.

### Stima del VOD Bunny Stream

| Uso ipotetico | Storage | Traffico/mese | Costo mensile indicativo |
|---|---:|---:|---:|
| Simile al Pro | 150 GB | 750 GB | $5,25–9 |
| Simile al Premium | 600 GB | 4 TB | $26–46 |

Intervallo basato sul prezzo di storage e su un costo CDN da $0,005 a $0,01/GB. La tariffa effettiva dipende dalla rete/area selezionata.

### Stima live self-hosted

Un Hetzner CPX22 è pubblicato a circa €23,19/mese IVA inclusa, con 2 vCPU, 4 GB RAM, 80 GB NVMe e 20 TB di traffico incluso in EU Central. È una taglia iniziale da provare, non una garanzia di capacità.

Esempio Owncast con bitrate 4 Mbps e una diretta di 2 ore al giorno:
- 25 spettatori medi: circa 2,7 TB/mese
- 50 spettatori medi: circa 5,4 TB/mese
- 100 spettatori medi: circa 10,8 TB/mese
- 200 spettatori medi: circa 21,6 TB/mese

La banda e il picco di throughput vanno verificati con il numero reale di spettatori. Owncast non registra automaticamente l'archivio VOD: la registrazione OBS e il caricamento su Bunny fanno parte del flusso operativo.

## 4. Risparmio potenziale, condizionato

| Situazione attuale ipotizzata | Nuovo live + VOD | Risparmio indicativo |
|---|---:|---:|
| StreamingVideoProvider Pro ($99/mese) | circa €23,19 + $5–9/mese | circa $64–68/mese (conversione indicativa €1 ≈ $1,10), prima di costi accessori |
| StreamingVideoProvider Premium ($399/mese) | circa €23,19 + $26–46/mese per volumi da 4 TB | circa $328–348/mese, prima di costi accessori |

Questi confronti non includono il costo dell'hosting WordPress già esistente, dominio, Iubenda, backup, monitoraggio, eventuali add-on e lavoro di gestione. Sono scenari, non risparmi garantiti.

Se TonyTubo fosse già sul piano Pro, spostare soltanto il VOD su Bunny e mantenere il Pro non farebbe risparmiare: aggiungerebbe un costo. Il risparmio vero richiede di sostituire anche il live oppure di scendere da Premium a Pro quando il carico lo consente.

## 5. Dati ancora non pubblici

Non è possibile ricavare dal sito pubblico:
- fattura e piano SVP effettivo;
- GB reali di VOD e traffico mensile;
- spettatori contemporanei massimi;
- ore di live transcoding usate;
- hosting WordPress originario;
- eventuali licenze/abbonamenti negoziati per BeeTeam368, Iubenda e altri plugin.

La decisione corretta va presa dopo aver stimato il traffico e la simultaneità con dati pubblici osservabili e aver provato la soluzione su una diretta di test.

## Fonti pubbliche

- StreamingVideoProvider prezzi: https://www.streamingvideoprovider.com/prices/
- WebVideoCore / documentazione SVP e RTMP: https://help.streamingvideoprovider.com/en/articles/4821711-optimize-your-live-stream-essential-steps-for-a-smooth-professional-broadcast
- VidMov ThemeForest: https://themeforest.net/item/vidmov-video-wordpress-theme/35542187
- Bunny Stream: https://bunny.net/pricing/stream/
- Iubenda: https://www.iubenda.com/it/prezzi/
- EventON Full: https://myeventon.com/full/
- EventON Daily View: https://myeventon.com/addons/daily-view/
- Hetzner prezzi 2026: https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/
- Owncast requisiti e banda: https://owncast.online/docs/resources-requirements/
