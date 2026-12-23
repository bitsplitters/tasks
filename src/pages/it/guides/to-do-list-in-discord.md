---
layout: ../../../layouts/Articolo.astro
invito: true
title: "Come fare una to-do list su Discord"
seoTitle: "Come fare una to-do list su Discord: 4 modi"
description: "Quattro modi per tenere una to-do list in un server Discord: messaggio fissato, canale forum, thread o bot. Cosa non sa fare ognuno e come scegliere."
updated: "Ultimo aggiornamento: 15 dicembre 2026"
fonte: 1d5cb891fd2b
---

**Discord non ha una to-do list integrata.** Puoi tenerne una in un messaggio fissato, in un canale forum con un post per ogni task, in un thread, oppure con un bot che trasforma la tua lista in una checklist condivisa nel canale. I primi tre non richiedono di installare nulla, ma nessun altro può spuntare un task e nessuno riceve promemoria. Un bot può fare entrambe le cose.

Team Tasks Manager, il bot dell'opzione 4, è il nostro: tienine conto quando leggi quella parte.

## 1. Un messaggio fissato

Scrivi la lista in un messaggio, un task per riga. Poi fissalo: resta a un click di distanza nei messaggi fissati del canale.

```
Torneo di sabato
- Prenotare i canali vocali
- Preparare i tabelloni
- Pubblicare il regolamento
```

- **Va bene per:** una lista breve che una sola persona tiene aggiornata, come il regolamento di un evento o una checklist che cambi di rado.
- **Cosa non sa fare:** solo chi ha scritto il messaggio può modificarlo, quindi nessun altro può spuntare un task. La formattazione di Discord, poi, non ha caselle: «fatto» vuol dire modificare il testo, di solito con ~~testo barrato~~ o con un'emoji. Nessuno viene avvisato quando qualcosa cambia e nulla dice a chi deve fare un task che è in scadenza.

## 2. Un canale forum, un post per ogni task

Crea un canale forum, aggiungi tag come *Da fare*, *In corso* e *Fatto* e apri un post per ogni task. Chiudi il post quando il task è fatto.

- **Va bene per:** i task che hanno bisogno ognuno di una discussione, come segnalazioni di bug, idee o richieste della tua community.
- **Cosa non sa fare:** un forum è un elenco di post, non una checklist: non vedi l'intero progetto in un posto solo, in ordine. Un post ha un autore ma non un proprietario né una scadenza. Lo stato è un tag che qualcuno deve cambiare a mano.

## 3. Un thread per progetto

Avvia un thread da un messaggio e tieni lì i task del progetto e la discussione che li riguarda, fuori dal canale principale.

- **Va bene per:** un piccolo progetto con poche persone che seguono il thread.
- **Cosa non sa fare:** la lista resta un messaggio che può modificare solo il suo autore. Dopo un po' senza messaggi il thread si archivia da solo: esce così dall'elenco dei thread attivi del canale.

## 4. Un bot per to-do list

Un bot può pubblicare la lista come proprio messaggio e modificarla per tutti. Con [Team Tasks Manager](/docs/getting-started/):

- **Scrivi la lista una volta sola.** Digita `/crea-lista`, poi i tuoi task, uno per riga: diventano una checklist nel canale. Gli spazi prima del trattino creano un subtask. Hai già la lista in un messaggio, fissato o no? Fai click destro sul messaggio, apri **App** e scegli **Crea nuova lista da messaggio**.
- **Chiunque può spuntare un task** dal menu sotto la lista e il messaggio si aggiorna da solo. Un task con un proprietario lo spunta solo lui o chi ha *Gestire messaggi*.
- **Ogni task può avere un proprietario**, una persona o un ruolo. Chiunque può prendere un task che non ne ha.
- **I promemoria arrivano in DM** al proprietario del task, nel giorno e all'ora che scegli: una volta sola oppure ricorrenti con Premium.
- **L'Activity** apre la stessa lista in una finestra dentro Discord, dove più persone la modificano insieme e vedono ogni cambiamento dal vivo.

TTM non legge i messaggi della chat e non chiede mai il permesso Amministratore: ecco [i permessi che chiede](/docs/core-concepts/#the-permissions-ttm-asks-for), uno per uno. È disponibile in otto lingue.

Esistono anche altri bot per le liste, ognuno con il suo approccio: abbiamo confrontato i più usati in [I bot Discord per to-do list a confronto](/compare/discord-to-do-list-bots/).

## Quale scegliere

| | Messaggio fissato | Canale forum | Thread | Team Tasks Manager |
|---|---|---|---|---|
| Chiunque può spuntare un task | No: modifica solo l'autore | In parte: tag, a mano | No: modifica solo l'autore | Sì |
| Tutta la lista in un posto solo | Sì | No: un post per task | Sì | Sì |
| Chi fa cosa | No | No | No | Sì: una persona o un ruolo |
| Promemoria | No | No | No | Sì, in DM |
| Configurazione | Nessuna | Un canale forum | Nessuna | Invita il bot |

Se una persona sola tiene la lista e nessuno ha bisogno di promemoria, un messaggio fissato basta. Se il team si divide il lavoro, la lista deve essere qualcosa che tutti possono modificare: a questo serve un bot.

## Provalo in un minuto

Puoi provarlo prima di installare qualcosa: [la demo](/#two-ways) è l'interfaccia vera, nella nostra home.

1. [Aggiungi Team Tasks Manager al tuo server](/invite).
2. Digita `/crea-lista` in un canale qualsiasi e premi **Crea la tua lista**.
3. Scrivi un titolo e i tuoi task, uno per riga, ognuno preceduto da `-`. Poi invia.

La guida completa, con i promemoria: [Per iniziare](/docs/getting-started/).

Preferisci un video? [Il video tutorial](/videos/to-do-list-in-discord/) mostra gli stessi passi in 84 secondi, Activity compresa.
