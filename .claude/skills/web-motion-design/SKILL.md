---
name: web-motion-design
description: Progetta e implementa siti web editoriali e comparatori con motion design premium, animazioni GSAP e interazioni responsive. Usa quando si lavora su landing page, cataloghi, directory, siti promozionali o quando l'utente chiede un'esperienza web animata.
---

# Web Motion Design

## Obiettivo
Realizzare interfacce web memorabili e curate, con motion design intenzionale. Le animazioni devono valorizzare gerarchia, contenuto e brand, non essere decorazione casuale.

## Processo obbligatorio
1. Ispeziona struttura, CSS, JS, contenuti e comportamento esistente prima di modificare.
2. Mantieni intatti dati, link, tracking, filtri, ricerca, ordinamenti e funzioni già presenti, salvo richiesta esplicita.
3. Definisci una direzione visiva coerente con pubblico e marchio; evita template generici e card tutte uguali.
4. Crea una gerarchia motion: ingresso iniziale, transizioni tra sezioni, reveal durante lo scroll, microinterazioni e dettagli ambientali.
5. Implementa progressive enhancement: il sito deve restare utilizzabile se GSAP/CDN non carica.
6. Rispetta `prefers-reduced-motion`; non animare elementi essenziali in modo che spariscano per chi riduce il movimento.
7. Ottimizza mobile e touch: niente hover obbligatori, cursori custom o animazioni pesanti su dispositivi piccoli.
8. Usa animazioni GPU-friendly (transform/opacity), limita blur e filtri costosi, evita layout thrashing e listener non necessari.
9. Verifica navigazione da tastiera, focus visibile, contrasto, semantica e link esterni con rel appropriato.
10. Alla fine controlla sintassi JS, selettori, path asset, conteggio contenuti e regressioni delle funzioni.

## Stack consigliato
- GSAP per timeline e orchestrazione.
- ScrollTrigger per reveal e animazioni sincronizzate allo scroll.
- CSS transitions/keyframes per hover e dettagli semplici.
- Three.js solo se una scena 3D aggiunge valore reale; non aggiungerlo per moda.
- Lenis solo se serve davvero uno scroll custom; non sostituire lo scroll nativo senza una ragione.
- Nessuna dipendenza obbligatoria per il rendering dei contenuti.

## Regole di art direction
- Hero con un punto focale chiaro e una sequenza d'ingresso.
- Tipografia espressiva ma leggibile, con ritmo e spaziatura.
- Alterna densità, dimensioni e composizione; evita griglie monotone.
- Usa profondità, luce, texture e movimento con moderazione.
- Le animazioni devono avere timing coerente (in genere 0.4–1.1s per ingressi, 1.5–5s per loop ambientali).
- Non bloccare lo scroll, non introdurre intro obbligatorie e non nascondere contenuti in attesa di animazioni.

## Verifica
- Testa viewport mobile e desktop.
- Testa filtri, ricerca, ordinamento e zero risultati dopo ogni render dinamico.
- Testa caricamento senza rete o senza GSAP.
- Testa prefers-reduced-motion.
- Non dichiarare test visuali o browser completati se non sono stati realmente eseguiti.
