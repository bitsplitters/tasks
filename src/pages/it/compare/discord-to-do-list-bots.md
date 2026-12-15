---
layout: ../../../layouts/Articolo.astro
title: "I bot Discord per to-do list a confronto"
seoTitle: "Bot Discord per to-do list a confronto (2026)"
description: "Un confronto onesto tra i bot Discord per to-do list: Team Tasks Manager, Todo Bot, To-Do List Bot, Task Manager e Apollo, con la fonte di ogni dato."
updated: "Ultimo aggiornamento: 15 dicembre 2026"
fonte: c1cf76ed2479
---

Team Tasks Manager (TTM) è il nostro bot, quindi questo confronto non può essere neutrale. Per renderlo comunque utile, ogni informazione sugli altri bot riporta la fonte pubblica e la data in cui l'abbiamo verificata. Dove un altro bot è la scelta migliore, lo diciamo.

## La risposta breve

Se ti serve una checklist condivisa in un canale, con proprietari, promemoria e una finestra dentro Discord in cui lavorare insieme (l'Activity), TTM è fatto per questo. Per una lista veloce, senza nulla da configurare, bastano Todo Bot o To-Do List Bot. Per gestire progetti con una bacheca completa dentro Discord, guarda Task Manager. Per gli eventi con iscrizioni usa Apollo: è un bot di calendario, non di task.

## Tabella di confronto

Come leggere la tabella:

- **Sì:** lo dicono le pagine pubbliche del bot.
- **Non indicato:** le pagine del bot non ne parlano, ma questo non prova che la funzione manchi.
- **Non verificato:** non l'abbiamo controllato.

| Funzione | TTM | Todo Bot | To-Do List Bot | Task Manager | Apollo |
|---|---|---|---|---|---|
| Lista di task condivisa in un canale | Sì | Sì | Sì | Sì, come bacheca | Non indicato |
| Lista personale | No | In parte: funziona nei messaggi diretti | Sì | Non indicato | Non indicato |
| Assegnare un task a una persona o a un ruolo | Sì | Sì | Sì | Sì, ai membri | Non indicato |
| Più proprietari per task | Sì, con Premium | Sì, con i team | Non indicato | Non indicato | Non indicato |
| Subtask e gruppi di task | Sì | Non indicato | Non indicato | Progetti e traguardi | Non indicato |
| Promemoria per i task | Sì, in messaggio diretto | Non indicato | Non indicato | Sì, per le scadenze | Sì, per gli eventi |
| Promemoria ricorrenti | Sì, con Premium | Non indicato | Non indicato | Task ricorrenti | Sì, per gli eventi |
| Finestra dentro Discord (Activity) | Sì | No | No | No | Non verificato |
| Calendario, iscrizioni, RSVP | No | Non indicato | Non indicato | Non indicato | Sì |
| Colonne kanban | No | Non indicato | Non indicato | Sì, anche su una bacheca web | Non indicato |
| Webhook quando cambia un task | Sì, con Premium | Non indicato | Non indicato | Non indicato | Non indicato |
| Lingue dell'interfaccia | 7 | Inglese | Diverse | Più di 20 | Non indicato |
| Legge il testo dei messaggi o l'elenco dei membri | No | No | L'elenco dei membri | L'elenco dei membri | Non verificato |

Da dove vengono i dati:

- **TTM:** la nostra documentazione.
- **Gli altri bot:** le loro pagine, lette il 15 dicembre 2026 ([todo-bot.com](https://www.todo-bot.com/), la pagina di To-Do List Bot su [app.xernerx.com](https://app.xernerx.com/bots/todo), quella di Task Manager su [top.gg](https://top.gg/bot/602460094940184587), [apollo.fyi](https://apollo.fyi/)).
- **Activity ed elenco dei membri:** i flag che ogni app dichiara a Discord, come li mostrava [discord.watch](https://discord.watch/) il 18 novembre 2026.
- **Lingua e limite di 13 task di Todo Bot:** i nostri appunti del 17 novembre 2026, non ricontrollati.

I limiti dei piani di TTM sono nelle pagine [Premium](/premium/) e [Limiti noti](/docs/known-limits/).

## Facilità d'uso

Apollo non compare in questa tabella: organizza eventi e non gestisce liste di task.

| | TTM | Todo Bot | To-Do List Bot | Task Manager |
|---|---|---|---|---|
| Comandi per creare e usare una lista | Uno: `/crea-lista` | Uno: `/list` | `/list` e `/item`, con 12 sottocomandi | `/task`, con 23 sottocomandi |
| Spuntare un task | Dal menu sotto la lista | Un click sulla lista | `/item status` | `/task status` |
| Aggiungere task a una lista | Con **Aggiornamento in blocco**, una riga per task, oppure da un messaggio con **Aggiungi a una lista** | Con **Add new item** sulla lista | `/item add`, oppure da un messaggio con **Add to List** | `/task create` |
| Nomi dei comandi nella tua lingua | Sì: `/crea-lista` in sei lingue | Non indicato | Non indicato: le risposte sono nella tua lingua | Non indicato: il bot è in più di 20 lingue |

TTM e Todo Bot funzionano allo stesso modo: con un comando crei la lista, poi il team lavora con i click direttamente sulla lista. To-Do List Bot e Task Manager si usano con i comandi: ce ne sono di più da imparare, ma tutto si fa dalla tastiera. Task Manager mostra i task anche su una bacheca web, fuori da Discord.

Da dove vengono i dati:

- **Comandi:** i cinque più usati che la pagina di ogni app mostra nell'App Directory di Discord ([TTM](https://discord.com/discovery/applications/1531611457152618516), [Todo Bot](https://discord.com/discovery/applications/1344124592616247409), [To-Do List Bot](https://discord.com/discovery/applications/782105629572464652), [Task Manager](https://discord.com/discovery/applications/602460094940184587)), letti il 15 dicembre 2026.
- **Come si spunta e si aggiunge un task:** [todo-bot.com](https://www.todo-bot.com/), [app.xernerx.com](https://app.xernerx.com/bots/todo) e la pagina di Task Manager su [top.gg](https://top.gg/bot/602460094940184587), lette lo stesso giorno.
- **TTM:** [La lista nel canale](/docs/the-task-list/) e [Riferimento dei comandi](/docs/commands/#command-names-in-your-language).

## Scegli TTM se…

- vuoi la lista in un canale, sotto gli occhi di tutti, aggiornata appena qualcuno spunta un task;
- vuoi che il team lavori con i click: dopo `/crea-lista` non ci sono altri comandi da imparare;
- ogni task deve avere un proprietario che riceve il promemoria all'ora stabilita, con **Fatto** e **Rimanda** nel messaggio diretto;
- vuoi aprire la lista in una finestra dentro Discord e lavorarci insieme al team (l'Activity);
- ti servono subtask, la stessa lista clonata in più canali o l'esportazione in un file;
- preferisci un bot senza intent privilegiati: TTM non legge i messaggi della chat né l'elenco dei membri;
- il tuo team non parla inglese come prima lingua: il bot e l'Activity sono in sette lingue.

TTM non è la scelta migliore se cerchi una lista personale nei messaggi diretti, un calendario di eventi o una bacheca kanban. Una lista contiene al massimo 50 task (subtask compresi) e 4000 caratteri: per un backlog molto grande serve altro. I dettagli sono in [Limiti noti](/docs/known-limits/).

## Scegli Todo Bot se…

- vuoi partire nel modo più semplice: un solo comando, `/list`;
- vuoi assegnare una lista intera o singole voci a utenti, ruoli o team e vedere chi ha completato cosa;
- vuoi usarlo anche nei messaggi diretti.

Todo Bot fa meno cose: il suo sito non parla di promemoria. Nei nostri appunti di novembre 2026 risultano anche un limite di 13 task per lista e una sola lingua.

## Scegli To-Do List Bot se…

- vuoi sia una lista personale, che ti segue in ogni server, sia liste condivise nel server;
- vuoi assegnare le voci alle persone, con un bot che si adatta alla tua lingua o a quella del server.

La sua pagina pubblica indica il riordino e le priorità come «in arrivo» e non parla di promemoria né di scadenze.

## Scegli Task Manager se…

- ti serve una bacheca di progetto dentro Discord: colonne, scadenze con promemoria, task ricorrenti, commenti e file, progetti e traguardi;
- vuoi vedere i task anche su una bacheca kanban web, fuori da Discord;
- il team non ha problemi a imparare molti comandi.

Per la gestione dei progetti offre più di TTM.

## Scegli Apollo se…

- organizzi eventi: iscrizioni, liste d'attesa, eventi ricorrenti, promemoria degli eventi, sincronizzazione con Google Calendar.

Il sito di Apollo non parla di liste di task.

## Merita anche un'occhiata

KanbanCord porta le bacheche kanban su Discord, per i team che organizzano il lavoro in colonne più che in checklist. È open source.

## Come abbiamo confrontato

- Il 15 dicembre 2026 abbiamo letto il sito pubblico, la documentazione o la scheda nelle directory di ogni bot, senza accedere ad alcun account e senza usare dati privati. Se una pagina non parla di una funzione, la tabella scrive «Non indicato», non «No».
- Le informazioni che non abbiamo ricontrollato sono segnalate, con la data dei nostri appunti.
- Abbiamo scelto i bot che si trovano cercando to-do list e gestione dei task su Discord, più un bot di calendario per mostrare dove finisce il lavoro di un bot di task.
- Non riportiamo il numero di server: le directory contano le installazioni, non l'uso reale.
- Aggiorniamo la pagina quando un bot cambia e la ritiriamo quando non è più attuale. Hai trovato un errore? [Scrivici](/docs/community/) e lo correggiamo.

Non hai mai usato una lista su Discord? Parti dalla guida [Come fare una to-do list su Discord](/guides/to-do-list-in-discord/). Vuoi provare TTM? [Aggiungilo al tuo server](/invite) oppure leggi [Per iniziare](/docs/getting-started/).
