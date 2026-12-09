---
title: Dal messaggio al task
description: "Trasforma un messaggio in un task di una lista, o in una lista nuova, dal menu App del messaggio."
fonte: ce7e75e5ef64
---

I piani spesso nascono nella chat: qualcuno scrive cosa c'è da fare e il messaggio scorre via. TTM trasforma quel messaggio in un task, o in un'intera lista, senza ricopiarlo a mano. Fai click destro sul messaggio, o tienilo premuto sul telefono, poi apri **App**: lì trovi **Aggiungi a una lista** e **Crea nuova lista da messaggio**.

Funzionano con qualsiasi messaggio di testo, tuo o di altri. Il messaggio resta com'è: TTM non reagisce e non risponde.

## Aggiungere a una lista

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/it/from-message-add-mobile.png" width="465" height="642" />
  <img src="/screens/it/from-message-add-desktop.png" width="921" height="458" loading="lazy" alt="Il messaggio di Mia in Discord col suo menu aperto: App è evidenziata e, nel menu accanto, il puntatore è su Aggiungi a una lista. Poi la notifica di TTM nel canale, Mia: ho aggiunto un task da un messaggio. Sotto, con Mia come autrice, il task nuovo: 5 Non dimentichiamo di ordinare la pizza per la finale (link)." />
</picture>

Il messaggio diventa un task in fondo a una lista del canale, con un link per tornare al messaggio.

Con **una sola lista** nel canale, il task ci va direttamente. Con **più liste**, TTM chiede quale: il menu le mostra dalla più recente modificata, ciascuna con quanti task sono fatti. Lo dice la notifica nel canale, come per le altre azioni su una lista.

**Solo le liste di questo canale.** Le liste degli altri canali non compaiono. Il task resta vicino alla conversazione da cui nasce: chi legge la lista ritrova il messaggio nello stesso canale. Un altro canale può avere anche permessi suoi, con liste che non puoi vedere o usare.

Il task è il testo del messaggio:

- **Su una riga.** Gli a capo diventano spazi.
- **Con un link per tornare.** Il task finisce con *(link)*: cliccalo per aprire il messaggio. In **Aggiornamento in blocco** si legge `[link](🔗1)`, come ogni altro [link](/docs/writing-a-list/#links-and-emoji-by-name).
- **Com'è stato scritto.** Un `@nome` digitato a mano, un `#` o una data restano testo: il task non ha proprietario né promemoria. Le menzioni vere di persone e ruoli diventano [tag](/docs/owners-and-tags/#tags) e nessuno viene avvisato.
- **Le date di Discord scritte per esteso.** Una data di Discord nel messaggio, come `<t:1765213200:F>`, diventa una data scritta nel tuo fuso orario, così non sparisce.
- **Fino a 1000 caratteri**, il massimo di un task, link compreso. Un messaggio più lungo viene accorciato con «…» e un messaggio che vedi solo tu te lo dice.

Il task non ha proprietario né promemoria: aggiungili con la [seconda riga](/docs/channel-tasks/#the-second-row) sotto la lista. La [notifica](/docs/configuration/#notification-mode) parte come per ogni modifica alla lista. Con la cronologia accesa, una riga nel thread della lista dice chi ha aggiunto un task da un messaggio.

### Quando non aggiunge

TTM ti dice perché, in un messaggio che vedi solo tu:

- **Nel canale non c'è nessuna lista.** Creane una con `/crea-lista`, oppure usa **Crea nuova lista da messaggio**. In un thread non ce n'è mai una: le liste non vivono nei thread.
- **Il messaggio non ha testo**, solo un'immagine, un embed o uno sticker.
- **Il messaggio è una lista di TTM.** Una lista non può diventare un task.
- **La lista è piena**: non c'è spazio per un altro task.
- **Qualcun altro sta modificando la lista.** Riprova quando ha finito.
- **La lista è aperta nell'Activity.** Aggiungi il task lì, oppure riprova più tardi.
- **La lista non c'è più**: è stata eliminata o sigillata dopo che il menu l'ha mostrata.
- **Il menu è scaduto.** Vale 15 minuti: usa di nuovo **Aggiungi a una lista** sul messaggio.
- **Non puoi usare TTM in questo canale**, per i [permessi](/docs/configuration/#sync-permissions) del server.

## Nuova lista da messaggio

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/it/from-message-new-mobile.png" width="460" height="939" />
  <img src="/screens/it/from-message-new-desktop.png" width="916" height="546" loading="lazy" alt="Il messaggio di Leo in Discord, un titolo e una lista con un subtask, col suo menu aperto: App è evidenziata e il puntatore è su Crea nuova lista da messaggio. Poi la form Crea la tua lista attività, compilata con il messaggio: il titolo Torneo del sabato e un task per riga, il subtask rientrato e il link per tornare al messaggio sul primo task." />
</picture>

Il messaggio diventa una lista nuova, un task per riga.

Si apre la form di creazione di `/crea-lista`, compilata con il messaggio. Correggi quello che serve e invia: la lista compare nel canale, come con `/crea-lista`. La form si apre subito, anche se il tuo server mostra prima la spiegazione: il testo è già lì.

Come viene compilata la form:

- **Il titolo.** Se il messaggio ha più righe e la prima non è una voce di lista, la prima riga diventa il titolo, senza i due punti finali. Altrimenti il titolo è vuoto: scrivilo, la form lo richiede. Un titolo più lungo di 90 caratteri viene accorciato.
- **I task.** Ogni altra riga non vuota diventa un task. I punti elenco `*` e `•` e i numeri `1.` e `1)` diventano un trattino `-`; una riga che non ce l'ha lo riceve.
- **I subtask.** Una voce rientrata diventa subtask di quella sopra, come in [Task e subtask](/docs/writing-a-list/#tasks-and-subtasks). Il primo task non può essere un subtask.
- **Titoli e citazioni** perdono il loro segno. Le righe vuote spariscono.
- **Le menzioni** di persone e ruoli diventano tag. Una menzione seguita dai due punti a inizio riga, come `@Ava: prenotare la sala`, rende quella persona il [proprietario](/docs/writing-a-list/#owners-the-mention-with-a-colon): controllalo nella form prima di salvare.
- **Il link per tornare** al messaggio chiude il primo task.

Il testo si ferma all'ultima riga intera che sta nei 4000 caratteri della form. Gli altri limiti di una lista, 50 task e la lunghezza di un messaggio, vengono controllati al salvataggio, con i loro soliti messaggi.

### Quando la form non si apre

- **Il messaggio non ha testo.**
- **Il messaggio è una lista di TTM.** Per copiarla usa **Clona lista** in **Altro**.
- **Il messaggio è in un thread.** Le liste vivono nei canali di testo e nella chat dei canali vocali.
- **Non puoi usare `/crea-lista` in questo canale**, per i [permessi](/docs/configuration/#sync-permissions) del server. Chi gestisce il server può anche limitare i due comandi in *Impostazioni server → Integrazioni*.

## Dove andare dopo

- [Modificare una lista a mano](/docs/writing-a-list/) — cosa può contenere il testo di una lista.
- [Modificare un task nel canale](/docs/channel-tasks/) — proprietario, tag e promemoria per il nuovo task.
