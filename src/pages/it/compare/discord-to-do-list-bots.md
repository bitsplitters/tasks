---
layout: ../../../layouts/Articolo.astro
title: "I bot Discord per liste di cose da fare a confronto"
seoTitle: "Bot Discord per to-do list a confronto (2026)"
description: "Un confronto onesto tra i bot Discord per to-do list e task: Team Tasks Manager, Todo Bot, To-Do List Bot, Task Manager e Apollo, con le fonti."
updated: "A cura del team che fa Team Tasks Manager. Ultimo controllo: 15 dicembre 2026."
fonte: 6a00d0ccb115
---

Facciamo noi Team Tasks Manager (TTM), quindi non siamo neutrali. Abbiamo scritto questa pagina per essere utili lo stesso: dice dove gli altri bot sono la scelta migliore e ogni affermazione su un altro bot ha una fonte pubblica e una data.

## La risposta breve

TTM è fatto per una checklist condivisa che vive in un canale, con proprietari, promemoria e una finestra dal vivo dentro Discord (un'Activity). Per una lista veloce con il minimo di configurazione bastano Todo Bot o To-Do List Bot. Per una bacheca di progetto completa dentro Discord guarda Task Manager. Per gli eventi con iscrizioni usa Apollo: è un bot di calendario, non di task.

## Tabella di confronto

«Sì» vuol dire che lo dicono le pagine pubbliche del bot. «Non indicato» vuol dire che non ne parlano: non prova che manchi. «Non verificato» vuol dire che non l'abbiamo cercato.

| Funzione | TTM | Todo Bot | To-Do List Bot | Task Manager | Apollo |
|---|---|---|---|---|---|
| Lista di task condivisa in un canale | Sì | Sì | Sì | Sì, come bacheca | Non indicato |
| Lista personale | No | In parte: funziona nei DM | Sì | Non indicato | Non indicato |
| Assegnare un task a una persona o a un ruolo | Sì | Sì | Sì | Sì, ai membri | Non indicato |
| Più proprietari su un task | Sì, con Premium | Sì (team) | Non indicato | Non indicato | Non indicato |
| Subtask e gruppi di task | Sì | Non indicato | Non indicato | Progetti e traguardi | Non indicato |
| Promemoria su un task | Sì, in messaggio diretto | Non indicato | Non indicato | Sì, per le scadenze | Sì, per gli eventi |
| Promemoria ricorrenti | Premium | Non indicato | Non indicato | Task ricorrenti | Sì, per gli eventi |
| Finestra dentro Discord (Activity) | Sì | No | No | No | Non verificato |
| Calendario, iscrizioni, RSVP | No | Non indicato | Non indicato | Non indicato | Sì |
| Colonne in stile kanban | No | Non indicato | Non indicato | Sì, anche su una bacheca web | Non indicato |
| Webhook quando un task cambia | Premium | Non indicato | Non indicato | Non indicato | Non indicato |
| Lingue dell'interfaccia | 7 | Inglese | Diverse | Più di 20 | Non indicato |
| Legge il testo dei messaggi o l'elenco dei membri | No | No | Elenco dei membri | Elenco dei membri | Non verificato |

Note. Le righe di TTM vengono dalla nostra documentazione. Le righe degli altri bot vengono dalle loro pagine, lette il 15 dicembre 2026: todo-bot.com, la pagina di To-Do List Bot su app.xernerx.com, la pagina di Task Manager su top.gg e apollo.fyi. Le righe sull'Activity e sull'elenco dei membri vengono dai flag che ogni app dichiara a Discord, come li mostrava discord.watch il 18 novembre 2026. La lingua unica di Todo Bot e il suo limite di 13 task per lista vengono dai nostri appunti del 17 novembre 2026 e non sono stati riletti. TTM ha dei limiti di piano, elencati nelle pagine [Premium](/premium/) e [Limiti noti](/docs/known-limits/).

## Scegli TTM se…

- la lista deve stare in un canale dove la vedono tutti e aggiornarsi quando qualcuno spunta una casella;
- i task hanno bisogno di un proprietario e il proprietario deve ricevere un promemoria a un'ora precisa, con Fatto e Rimanda nel messaggio;
- vuoi aprire la lista in una finestra dentro Discord e lavorarci dal vivo con il tuo team (l'Activity);
- vuoi task con subtask, cloni di una lista tra più canali o una lista esportata in un file;
- preferisci un bot senza intent privilegiati: TTM non legge i messaggi della chat né l'elenco dei membri;
- nel tuo team l'inglese non è la prima lingua: il bot e l'Activity sono in sette lingue.

TTM non è la scelta migliore se vuoi una lista personale nei DM, un calendario di eventi o una bacheca kanban. Una lista contiene al massimo 50 task (subtask compresi) e 4.000 caratteri ([Limiti noti](/docs/known-limits/)): i backlog molto grandi vanno altrove.

## Scegli Todo Bot se…

- vuoi la partenza più semplice: un solo comando `/list`;
- vuoi assegnare una lista intera o singole voci a utenti, ruoli o team e vedere chi ha completato cosa;
- vuoi usarlo anche nei messaggi diretti.

Todo Bot fa meno: il suo sito non parla di promemoria e nei nostri appunti di novembre 2026 abbiamo trovato un limite di 13 task per lista e una sola lingua.

## Scegli To-Do List Bot se…

- vuoi sia una lista personale che ti segue tra i server sia liste per il server;
- ti serve assegnare le voci alle persone, in un bot che si adatta alla tua lingua o a quella del tuo server.

La sua pagina pubblica elenca il riordino e le priorità come «in arrivo» e non parla di promemoria né di scadenze.

## Scegli Task Manager se…

- ti serve una bacheca di progetto dentro Discord: colonne, scadenze con promemoria, task ricorrenti, commenti e file, progetti e traguardi;
- vuoi i tuoi task anche su una bacheca Kanban web, fuori da Discord;
- il team si trova bene con un insieme di comandi più ampio.

È più di quello che TTM offre per i progetti.

## Scegli Apollo se…

- organizzi eventi: iscrizioni, liste d'attesa, eventi ricorrenti, promemoria degli eventi, sincronizzazione con Google Calendar.

Il sito di Apollo non parla di liste di task.

## Vale anche un'occhiata

KanbanCord porta le bacheche kanban su Discord, per i team che pensano in colonne più che in checklist. È open source.

## Come abbiamo confrontato

- Abbiamo letto il sito pubblico, la documentazione o la pagina di directory di ogni bot il 15 dicembre 2026, senza accessi e senza dati privati. Dove una pagina non dice nulla su una funzione, la tabella scrive «Non indicato» e non «No».
- I fatti che non abbiamo riletto sono segnati, con la data dei nostri appunti precedenti.
- Abbiamo scelto i bot che si incontrano cercando bot di to-do list e di task su Discord, più un bot di calendario per mostrare dove si ferma un bot di task.
- I conteggi dei server sono esclusi: le directory mostrano le installazioni, non l'uso.
- Aggiorniamo questa pagina quando un bot cambia e la ritiriamo quando invecchia. Hai trovato un errore? [Scrivici](/docs/community/) e lo correggiamo.

Sei all'inizio con le liste su Discord? Parti da [come fare una to-do list su Discord](/guides/to-do-list-in-discord/). Vuoi provare TTM? [Aggiungilo al tuo server](/invite) o leggi [Per iniziare](/docs/getting-started/).
