---
title: Note di rilascio
description: Le novità di Team Tasks Manager, dalla più recente.
fonte: 4b355d7998bb
---

Ogni cambiamento che vedi in Discord è elencato qui, dal più recente. Ogni voce rimanda alla pagina che lo spiega.

## 2.13.3 — I messaggi dicono che cosa non va

Released 2026-12-31

- **[Un task troppo lungo ha il suo messaggio](/docs/writing-a-list/#title-and-list-size)** — un task può avere fino a 1000 caratteri, tag compresi. Quando uno è più lungo, adesso TTM ti dice quale, quanto è lungo e come comincia. Prima diceva che era troppo lunga l'intera lista.
- **[Fatto e Rimanda, quando la lista non è più nel canale](/docs/reminders/#done-and-snooze-the-exceptions)** — se qualcuno ha cancellato il messaggio della lista, il promemoria nei tuoi messaggi diretti adesso te lo dice e ti spiega come riportarla. Prima vedevi solo un errore interno.
- **[L'Activity, dove TTM non può leggere il canale](/docs/activity/#when-the-list-doesnt-open)** — quando a TTM manca *Visualizzare il canale* o *Leggere la cronologia dei messaggi*, **Activity** adesso ti dice quale permesso aggiungere e come. Prima l'Activity si apriva e si fermava a un errore interno.
- **[L'Activity spiega perché serve la tua autorizzazione](/docs/activity/#your-status-on-discord)** — se rifiuti la richiesta di Discord, adesso una schermata ti dice a che cosa serve l'autorizzazione e che cosa condividi con TTM. Da lì puoi accettare una seconda richiesta, limitata alla conferma della tua identità. Prima Discord ripeteva subito la domanda e un secondo rifiuto finiva in un errore generico.
- **[I permessi hanno il nome che leggi in Discord](/docs/core-concepts/#the-permissions-ttm-asks-for)** — in tedesco, francese, spagnolo e portoghese alcuni permessi avevano un altro nome nei messaggi di TTM: nelle impostazioni di Discord erano difficili da trovare.

## 2.13.2 — Una lista di liste si apre in lettura

Released 2026-12-30

- **[Aprire una lista di liste nell'Activity non la occupa](/docs/activity-lists-of-lists/#who-is-editing)** — **Activity**, sotto una lista di liste nel canale, adesso la apre in sola lettura, con **Modifica** sotto. Prima andava subito all'editor: mentre la leggevi e basta, nessun altro poteva modificarla.
- **[TTM dice qual è il canale che non vede](/docs/troubleshooting/#the-bot-says-a-permission-is-missing)** — quando gli manca *Visualizzare il canale*, per esempio nel canale in cui vuoi clonare una lista, il suo messaggio adesso nomina quel canale. Prima lo chiamava *#hidden*.

## 2.13.1 — L'Activity chiede prima di ricordarti

Released 2026-12-29

- **[Ricordami su questo dispositivo](/docs/activity/#your-settings)** — l'accesso che Discord dà a TTM resta sul tuo dispositivo solo se lo accendi. Serve ad aprire l'Activity più in fretta: dal telefono, in circa 1 secondo invece di 5. L'Activity te lo chiede una volta e puoi cambiare idea nelle sue impostazioni. Prima l'accesso restava per 7 giorni senza chiederti niente.
- **[Una lista nascosta torna con un pulsante](/docs/troubleshooting/#the-list-is-gone-and-only-its-buttons-are-left)** — la **×** che Discord mostra sul messaggio nasconde a tutti il contenuto della lista: restano solo i pulsanti. Adesso, qualunque pulsante premi, TTM ti dice che cosa è successo. Se hai *Gestire messaggi* sul canale, trovi anche **Rigenera**, che pubblica di nuovo la lista in fondo al canale. Prima niente ti diceva come riportarla. Lo stesso vale per le liste di liste.

## 2.13.0 — Nel canale la lista non si blocca più

Released 2026-12-28

- **[La lista resta accesa mentre qualcuno la modifica](/docs/the-task-list/#when-two-people-edit-the-same-list)** — nel canale **Aggiornamento in blocco**, un promemoria e **Clona** non bloccano più la lista: tutti continuano a spuntare i task e a usare ogni pulsante. Quando salvi **Aggiornamento in blocco**, restano insieme al tuo testo le spunte, i proprietari, i tag, i promemoria e i webhook cambiati nel frattempo. Prima la lista si spegneva per tutti finché qualcuno non salvava o premeva **Sblocca**.
- **[Scegli solo quando due modifiche si scontrano](/docs/the-task-list/#in-the-channel)** — se qualcuno ha cambiato un task che hai cambiato anche tu, oppure ha aggiunto, tolto o riscritto dei task, TTM dice chi ha aggiornato la lista e chiede: **Sovrascrivi**, **Ricarica** o **Annulla**.
- **[Clona si apre in un messaggio solo per te](/docs/the-task-list/#clone-options)** — il canale, le spunte e i promemoria della copia stanno in un messaggio che solo tu puoi vedere. Prima prendevano il posto dei pulsanti della lista, per tutti. Il messaggio mostra come sarà la copia e cambia a ogni click.
- **[Un promemoria segue il suo task](/docs/the-task-list/#when-the-list-changes-while-you-edit-it)** — se mentre scegli la data altri task vengono aggiunti o tolti, il promemoria va comunque a quello che avevi scelto.
- **[L'Activity non aspetta il canale](/docs/the-task-list/#in-the-activity)** — puoi portarci una lista anche mentre qualcuno la modifica nel canale. Lì dentro un task lo modifica ancora una persona alla volta, mentre gli altri vedono chi è.
- **[Lo stesso per le liste di liste](/docs/lists-of-lists/#editing-and-deleting)** — nel canale due persone possono aprire **Modifica** insieme. Se nel frattempo la lista di liste è cambiata, TTM non salva, ti restituisce il tuo testo e la mostra com'è adesso.
- **[Altro ha tre sezioni](/docs/the-task-list/#whats-inside-more)** — **News**, **Guida** e **Azioni**. **Sblocca** non c'è più, perché non resta niente da sbloccare.
- **[Le liste rimaste bloccate si riaccendono](/docs/troubleshooting/#the-buttons-under-the-list-are-off)** — una lista lasciata bloccata da una versione precedente riprende i suoi pulsanti appena qualcuno apre **Altro**, o alla prima modifica.
- **[Valgono anche le caselle scritte come su GitHub](/docs/writing-a-list/#tasks-and-subtasks)** — `- [ ]` adesso è un task da fare, come `- []`. Prima le quadre restavano nel testo del task.

## 2.12.1 — Promemoria, Trillo e task da un messaggio, corretti

Released 2026-12-26

- **[Il promemoria non copre la modifica di un altro](/docs/channel-tasks/#reminder)** — se mentre scegli la data il task viene completato, o qualcuno ne mette, cambia o toglie il promemoria, il tuo non si salva e TTM ti dice che cosa è cambiato. Prima il tuo prendeva il posto di quello dell'altro, oppure restava su un task completato, dove non suona mai.
- **[Il Trillo dice come dare un proprietario a un task](/docs/channel-tasks/#nudge-rules)** — quando nella lista non c'è nessun task da ricordare, il messaggio di TTM ti dà i passi, col pulsante da premere.
- **[Il Trillo nell'Activity, quando nessuno viene avvisato](/docs/channel-tasks/#nudge-rules)** — se il proprietario è un ruolo che nessuno può menzionare in quel canale, ora il pannello dice che nessuno è stato avvisato e come sistemarlo. Prima diceva solo *Trillo mandato*.
- **[Aggiungi a una lista, senza i segni di titoli e citazioni](/docs/from-a-message/#add-to-a-list)** — il `#` di un titolo, il `>` di una citazione e il `-#` di un testo piccolo non finiscono più nel task. **Crea nuova lista da messaggio** ora toglie anche l'ultimo.

## 2.11.0 — TTM ora parla giapponese

Released 2026-12-21

- **[Giapponese](/docs/commands/#command-names-in-your-language)** — se il tuo Discord è in giapponese, lo è anche TTM: comandi, pulsanti, messaggi e Activity, senza niente da impostare. Il comando per creare una lista è `/リスト作成`.

## 2.10.1 — L'Activity e il canale, corretti

Released 2026-12-18

- **[L'Activity aperta va alla lista](/docs/activity/#open-a-list-in-the-activity)** — con l'Activity già aperta nel canale, **Activity** sotto una lista, o **Entra nell'Activity**, porta la tua finestra a quella lista. Prima non cambiava niente: dopo 30 secondi TTM diceva di non vedere ancora l'Activity.
- **[Dove Discord non offre l'Activity](/docs/activity/#when-the-list-doesnt-open)** — il messaggio di TTM ti arriva anche quando Discord perde la prima risposta: prima vedevi solo l'errore di Discord sull'interazione non riuscita.
- **[Due account nello stesso browser](/docs/activity/#open-a-list-in-the-activity)** — nell'Activity ogni account entra come sé stesso. Con due account Discord dello stesso server nello stesso browser il secondo entrava come il primo e salvava a suo nome.
- **[Il Trillo nell'Activity, sul tuo task](/docs/activity-list/#who-can-be-nudged)** — il pulsante è grigio su un task tuo, anche quando sei fra le persone di un ruolo creato da TTM. Prima sembrava acceso e rifiutava solo il bot.
- **[Il Trillo con lo stato mantenuto](/docs/channel-tasks/#nudge)** — con [Mantieni lo stato dopo la selezione](/docs/configuration/#keep-the-state-after-a-selection) acceso, **Trillo** resta blu dopo ogni trillo: puoi mandarne subito un altro a un'altra persona.
- **[Un ruolo che nessuno può menzionare](/docs/channel-tasks/#nudge-rules)** — un trillo a quel ruolo non fa più partire l'attesa di 30 minuti: quando il ruolo si può menzionare, puoi mandarne subito un altro.
- **[Una lista non si svuota per sbaglio](/docs/the-task-list/#bulk-update)** — **Aggiornamento in blocco** salvato senza nessun task dà un avviso, ti restituisce quello che avevi scritto e sblocca la lista. Prima la lista si salvava vuota: arrivava l'errore interno e da lì ogni spunta falliva. Per eliminare una lista usa **Altro → Elimina**. Anche in `/crea-lista` una lista vuole almeno un task.
- **[Il secondo Invia salva](/docs/the-task-list/#bulk-update)** — quando Discord lascia aperta la form di **Aggiornamento in blocco** dopo **Invia**, perché la prima risposta è arrivata tardi, un secondo **Invia** salva. Prima TTM diceva che la form era troppo vecchia.
- **[Le form si aprono pulite](/docs/list-actions/#clone)** — **Clona**, la nuova data di **Riapri tutti** e la form del promemoria mostrano ogni volta i valori di TTM. Discord rimetteva quello che avevi scritto in una form chiusa con **Annulla**.
- **Titoli con una menzione** — una lista con `@everyone`, `@here` o una menzione nel titolo tiene il suo link nelle notifiche, nella cronologia e in `/config lists`. Prima la riga mostrava le parentesi e l'indirizzo.
- **[Un webhook nuovo tiene il suo nome](/docs/config-webhook/#creating-a-webhook)** — quando crei un webhook con `/config webhook`, i suggerimenti propongono il nome che hai scritto: Invio non lo sostituisce più con un webhook esistente.
- **[Il Tutorial finisce con una lezione che puoi fare](/docs/getting-started/#2-create-your-first-list)** — senza *Gestire messaggi* l'ultima lezione ti invita a scrivere la tua lista, invece di chiederti di eliminare quella di prova da **Altro**, dove **Elimina** lo vede solo chi ha il permesso.

## 2.10.0 — Tutte le liste a colpo d'occhio

Released 2026-12-14

- **[Lista di liste](/docs/lists-of-lists/)** (Premium) — un messaggio solo raccoglie liste di task del server, anche di altri canali, da sole o in gruppi. Lancia `/crea-lista` con **`tipo`** su **Lista di liste**, poi sposta le liste che vuoi da **Liste non usate** a **La lista di liste**. Ogni riga mostra quanto è fatto della sua lista, dal rosso al verde; la sua ↗ ti porta alla lista con un click. Una lista completa diventa piccola e grigia, come un task completato. **Aggiorna** ridisegna il messaggio con le liste come sono adesso; **Modifica** la cambia, una persona alla volta.
- **[Lista di liste nell'Activity](/docs/activity-lists-of-lists/)** — **Activity**, sotto il messaggio, la apre nell'Activity, dove la disponi senza scrivere: trascini le righe al loro posto. Lì si aggiorna da sola mentre le sue liste cambiano. **Nuova lista**, nella home del canale, ne crea una da zero; la home mostra le liste di liste in una parte loro, sopra le liste di task.
- **[Liste di liste in /config lists](/docs/lists-of-lists/#in-config-lists)** — vengono prima, per titolo. **Rigenera** ripubblica il messaggio in fondo al suo canale; **Elimina** funziona come per una lista di task.
- **[Cronologia in un canale a scelta](/docs/configuration/#history-tracking)** — in `/config app`, **Tracciamento cronologia** ha un'opzione nuova, **In un canale a scelta**: i thread della cronologia di tutte le liste vanno nel canale che indichi. Anche le liste nei canali vocali finalmente hanno la loro. Ogni lista si sposta lì alla sua prossima azione, col link al thread di prima. Chi vede quel canale vede la cronologia di tutte le liste: scegline uno che vedono solo le persone giuste.
- **[Server Discord nella news dell'Activity](/docs/activity/#the-home-of-the-channel)** — la finestra della news nell'Activity ha **Server Discord** in basso a sinistra, lo stesso pulsante che sta sotto la news di `/news`: apre il nostro server di supporto.

## 2.9.0 — Da un messaggio a un task

Released 2026-12-09

- **[Aggiungi a una lista](/docs/from-a-message/#add-to-a-list)** — fai click destro su un messaggio, o tienilo premuto sul telefono, poi apri **App** e scegli **Aggiungi a una lista**: il messaggio diventa un task in fondo a una lista del canale, col link per tornarci. Con più liste nel canale TTM chiede quale.
- **[Crea nuova lista da messaggio](/docs/from-a-message/#new-list-from-message)** — dallo stesso menu si apre la form di creazione di `/crea-lista`, già compilata col messaggio: la prima riga diventa il titolo, le altre i task, le voci rientrate i subtask. Correggi quello che serve, poi salva.
- **[Fatto e Rimanda nel promemoria](/docs/reminders/#done-and-snooze-in-the-direct-message)** — il messaggio diretto di un promemoria ha due comandi. **Fatto** completa il task come la spunta nel canale. **Rimanda di…** sposta il promemoria di 15 minuti, 1 ora, 3 ore o 1 giorno. Un promemoria ricorrente ha solo **Fatto**, che ferma la serie; un promemoria a un ruolo non cambia.
- **[L'Activity si apre prima](/docs/activity/#open-a-list-in-the-activity)** — dalla seconda volta sullo stesso dispositivo l'Activity riusa per 7 giorni l'accesso a Discord della volta prima. La lista compare subito, senza aspettare il messaggio nel canale: sul telefono circa un secondo invece di cinque. I nomi che TTM non ricorda arrivano un attimo dopo.

## 2.8.0 — Ricorda un task con un trillo

Released 2026-12-01

- **[Trillo](/docs/channel-tasks/#nudge)** — la seconda riga comincia con **Trillo**, al posto di **Contenuto**. Cliccalo finché diventa blu, poi scegli un task con un proprietario: TTM scrive nel canale un messaggio che menziona il proprietario, col task. Un trillo ogni 30 minuti per la stessa persona in una lista; la pulizia delle notifiche lascia il messaggio al suo posto finché il task non viene spuntato o eliminato.
- **[Il Trillo nell'Activity](/docs/activity-list/#nudge)** — anche il pannello del task ha **Trillo**, acceso quando il task ha un proprietario diverso da te e non è completato. Il messaggio va nel canale della lista, con la stessa attesa di 30 minuti.
- **[Contenuto lascia il canale](/docs/the-task-list/#bulk-update)** — per cambiare o eliminare un task nel canale usa **Aggiornamento in blocco**; nell'Activity **Contenuto** resta. Su una lista pubblicata prima della 2.8.0 il vecchio pulsante ridisegna la riga nuova e ti dice dove andare. Anche il tutorial e la Guida usano **Aggiornamento in blocco**.
- **[Link ed emoji per nome](/docs/writing-a-list/#links-and-emoji-by-name)** — in **Aggiornamento in blocco**, in **Modifica la lista** e in **Contenuto** dell'Activity un link si legge `[testo](🔗1)` e un'emoji del server `:nome:`; quando salvi tornano l'indirizzo e il codice. Una lista con tanti link che non entrava nella form ora si apre e si salva.
- **[Altro in due sezioni](/docs/the-task-list/#whats-inside-more)** — **Altro** si apre con **Info**: l'ultima news, col titolo e la prima frase, poi la **Guida**. Seguono le **Azioni**: Sblocca, Clona, Download, Sigilla ed Elimina. **News** apre la news in un messaggio nuovo: il pannello resta.
- **Le news non ti sfuggono** — quando esce una news, **Altro** sotto le liste si illumina finché qualcuno del server non la apre. Nel pannello una riga dice se l'hai letta: **News** è blu e animata finché non la leggi, grigia dopo. La Home di `/help` mostra la stessa news in fondo. Nell'Activity la news ha il suo pulsante **News** in alto a destra, con una cometa intorno finché non la leggi. Per tenere **Altro** fermo spegni [Notifica news](/docs/configuration/#news-notification) in `/config app`.

### Bug risolti

- **[Le date di Discord non spariscono più](/docs/writing-a-list/#links-and-emoji-by-name)** — una data di Discord incollata nel testo di un task, per esempio `<t:1765213200:F>`, diventa la data scritta col fuso di chi salva invece di sparire. Succede anche in un file importato con `/crea-lista`.

## 2.7.0 — Taggarti con un click

Released 2026-11-27

- **[Taggarti con un click](/docs/channel-tasks/#tag)** — nel canale clicca **Tag** finché diventa blu, poi scegli un task senza scegliere nessuno: il tuo tag entra fra i suoi, dopo quelli che ha già. Su un task che ha già il tuo tag la stessa scelta lo toglie: solo il tuo, gli altri restano. Prima il menu vuoto veniva rifiutato. Il canale mostra cosa hai fatto senza menzionarti. Con [Mantieni lo stato dopo la selezione](/docs/configuration/#keep-the-state-after-a-selection) acceso, un task scelto col menu vuoto carica i suoi tag nel menu, come prima.
- **[Nell'Activity Tag aggiunge te](/docs/activity-list/#tag)** — premi **Tag** su un task che non ha il tuo tag: il tuo nome è già aggiunto dopo gli altri, quindi **Salva** ti tagga. Per taggare invece qualcun altro, tocca il suo nome: prende il posto del tuo. Se intanto qualcuno cambia i tag, **Salva** aggiunge il tuo ai tag nuovi.
- **[Chiedi chi c'è](/docs/tips/#ask-whos-in)** — scrivi una domanda come un task, per esempio *Chi c'è per un 1v1 stasera?*, poi aggiungi il tuo tag. Chi c'è spunta il task: la notifica della spunta ti menziona.

## 2.6.1 — La guida nella tua lingua

Released 2026-11-26

- **La guida nella tua lingua** — i link nei messaggi di TTM aprono il sito nella lingua in cui TTM ti parla. In italiano, tedesco, francese, spagnolo o portoghese la guida, queste note di rilascio e le pagine Beta e Premium si aprono in quella lingua, qualunque sia la lingua del browser.
- **[Se ne vanno anche le notifiche vecchie](/docs/configuration/#notification-mode)** — quando la modalità notifica cancella le notifiche, ora se ne vanno anche quelle con più di 14 giorni. Discord rifiutava di cancellarle in blocco, così restavano nel canale: ora TTM le toglie poche alla volta, a ogni notifica nuova.
- **[I file vecchi si importano di nuovo](/docs/commands/#create-list)** — un file del **Download** di una lista creata prima del 4 ottobre 2026, col titolo oltre i 90 caratteri, non ferma più `/crea-lista`: TTM accorcia il titolo a 90 caratteri. Quando un canale del file è un post archiviato di un forum, il messaggio ti dice di riaprirlo.
- **[`@nome:` dentro un task resta testo](/docs/writing-a-list/#owners-the-mention-with-a-colon)** — un nome seguito dai due punti imposta il proprietario solo all'inizio del task. Altrove resta com'è scritto: nessuno diventa proprietario per sbaglio. Per menzionare qualcuno lì, lascia uno spazio prima dei due punti: `@Ava :`.

## 2.6.0 — Il tuo fuso orario, ovunque

Released 2026-11-24

- **[Scegli il tuo fuso orario una volta sola](/docs/my-timezone/)** — **/my timezone**, in qualsiasi server, mostra il tuo fuso orario e da dove viene. **Scegli** imposta il tuo e TTM te lo propone in ogni server, nel canale e nell'Activity. **Togli il mio fuso** torna a quello proposto.
- **[Un fuso diverso vale solo per quella data](/docs/my-timezone/)** — il fuso che lasci in un promemoria non diventa più il tuo e TTM dimentica quelli che aveva imparato così: ti propone il tuo solo quando lo scegli. Sotto il fuso orario di **Quando**, una riga ti dice da dove viene il fuso e come scegliere il tuo.
- **[Anche nell'Activity](/docs/activity/#your-settings)** — l'ingranaggio ha il tuo fuso orario sotto **Per te, ovunque**, uguale a `/my timezone`. Sotto il fuso orario di un promemoria, la riga rimanda lì.

## 2.5.0 — Nomi al posto dei codici

Released 2026-11-23

- **[Persone, ruoli e canali per nome](/docs/writing-a-list/#people-roles-and-channels-by-name)** — **Aggiornamento in blocco** mostra `@Ava`, `@Moderatori` e `#generale` al posto dei codici di Discord; la form **Contenuto** mostra i canali per nome. Scrivi `@` e un nome per ogni ruolo, ogni canale e chiunque sia già nella lista. Aggiungi qualcuno di nuovo con **Proprietario** o **Tag**, oppure scrivi il suo codice. Un nome che TTM non conosce resta testo, tranne come proprietario: allora TTM te lo dice e non salva nulla.
- **[Contenuto è solo il testo](/docs/activity-list/#content)** — la form **Contenuto** non mostra più i tag del task, come nell'Activity: restano sul task e **Tag** li cambia. Un tag scritto nella form viene rimosso e TTM te lo dice.
- **[Date dei promemoria leggibili](/docs/writing-a-list/#reminders-in-the-text)** — nel testo di una lista la data di un promemoria è `2026-12-08 18:00`, nel tuo fuso orario, al posto di un codice. Cambiala e salva: il promemoria si sposta. Per conservare un orario che qualcuno ti ha dato nel suo fuso, scrivi il fuso dopo la data: `2026-12-08 18:00 America/New_York`.
- **[La guida a un click](/docs/writing-a-list/#people-roles-and-channels-by-name)** — sotto il testo di **Aggiornamento in blocco** e di `/crea-lista`, una riga dice come aggiungere qualcuno di nuovo e rimanda alla guida. Quando un nome o una data non si possono salvare, il messaggio rimanda alla parte della guida che lo spiega.
- **[Anche nell'Activity](/docs/activity-list/#edit-the-list)** — **Modifica la lista** mostra i nomi e le date nel tuo fuso orario. Sotto il testo, **Modifica la lista** e **Nuova lista** hanno la stessa riga, con il link alla guida. I link ora si aprono, nel testo di un task e nei messaggi: Discord ti chiede conferma prima di portarti fuori.
- **[I codici funzionano ancora](/docs/writing-a-list/#the-codes-behind-the-names)** — un codice che scrivi o incolli viene salvato com'è e il file di Download conserva i codici, quindi i file di prima si importano come sono.

## 2.4.1 — Webhook e date, corretti

Released 2026-11-21

- **[Webhook con virgolette nel testo](/docs/config-webhook/#tokens)** — un task, una variabile o un nome con virgolette, una barra rovesciata o un'andata a capo non rompe più il corpo della chiamata: TTM fa l'escape del valore, così il servizio riceve un JSON valido.
- **[Ogni formato di `@time` imposta il promemoria](/docs/writing-a-list/#reminders-in-the-text)** — le date negli stili `s` e `S` di Discord, la data breve con l'ora, ora contano come data del promemoria. `S` è il primo formato del menu di `@time`: finora TTM non lo vedeva, quindi il promemoria si contava da quando salvavi e la data restava nel testo.

## 2.4.0 — La seconda riga ti mostra la strada

Released 2026-11-20

- **[Il rosso mostra solo ciò che puoi rimuovere](/docs/channel-tasks/#the-second-row)** — con **Proprietario**, **Tag**, **Promemoria** o **Webhook** in rosso, il selettore dei task elenca solo i task che hanno un proprietario, dei tag, un promemoria o un webhook da rimuovere. Se nessuno li ha, il selettore è spento e lo dice, per esempio *Nessun proprietario da eliminare*. Ricevi anche una nota su cosa fare invece.
- **[Lo dice anche l'Activity](/docs/activity-list/#the-panel-of-a-task)** — in modalità rossa, il pannello di un task senza nulla da rimuovere lo dice in alto ed **Elimina** resta spento.
- **[Contenuto e Promemoria dicono cosa fare dopo](/docs/channel-tasks/#the-second-row)** — premi **Contenuto** o **Promemoria** e un messaggio visibile solo a te dice quale task scegliere nel selettore sopra i pulsanti, con un pulsante che ti riporta alla lista. Si ferma quando hai scelto un task in quel modo, su qualsiasi server.

## 2.3.0 — Le liste nuove si annunciano

Released 2026-11-19

- **[Una lista nuova si annuncia](/docs/configuration/#when-a-list-is-created)** — quando crei, importi o cloni una lista, sotto di essa compare una notifica con un link alla lista. Menziona i proprietari dei task, così Discord li avvisa. Con il tracciamento della cronologia attivo, il thread parte con la lista.
- **[Una spiegazione per lista](/docs/configuration/#tips)** — con i suggerimenti attivi, la prima notifica di una lista nuova spiega, una volta sola, perché TTM pubblica le notifiche e dove impostarle.
- **[`/config app` in un nuovo ordine](/docs/configuration/)** — i **Suggerimenti** vengono per primi, con un pulsante verde o grigio. **Comportamento** riunisce le notifiche push leggibili, il mantenimento dello stato dopo la selezione e la nuova opzione **Menziona i proprietari nelle liste nuove**, attiva di default. I promemoria ricorrenti mostrano l'emoji Premium.
- **[Ogni task che cambia fa partire il suo webhook](/docs/webhooks/#when-a-webhook-fires)** — spunta l'ultimo subtask e anche il gruppo risulta completato: ora partono i webhook di entrambi. Spunta un gruppo e i suoi subtask fanno partire i loro. Le chiamate escono nell'ordine della lista e l'intera spunta conta come un solo click.
- **[Riapri tutti fa partire i webhook di riapertura](/docs/webhooks/#when-a-webhook-fires)** — dei task che riapre, nel canale e nell'Activity.
- **[Un avviso per webhook](/docs/webhooks/#when-a-webhook-fails)** — quando lo stesso webhook è su più task che cambiano insieme e la chiamata fallisce, ricevi un solo avviso.
- **[I promemoria partono nel tuo fuso orario](/docs/reminders/#your-time-zone)** — finché non scegli un fuso orario, la form **Quando** propone quello della tua lingua di Discord: `America/Sao_Paulo` in portoghese brasiliano, `Europe/Rome` in italiano. Lo usano anche i promemoria che scrivi nel testo di una lista, nel canale e nell'Activity. Una lingua parlata in più fusi, come l'inglese (US), mantiene il fuso del server.
- **[Invita dall'Activity](/docs/activity/#join-the-others)** — **Invita**, in alto a destra nella home e in ogni lista, apre la finestra di Discord per invitare amici o inviare l'invito a un canale.
- **[Il tuo stato su Discord mostra l'Activity](/docs/activity/#your-status-on-discord)** — mentre ci sei dentro, il tuo profilo dice *Pianifica i task con il team*, nella tua lingua, senza nulla sulla lista. Discord te lo chiede prima: se rifiuti, l'Activity si apre lo stesso.

## 2.2.0 — Prendi un task

Released 2026-11-18

- **[Prendi un task da solo](/docs/channel-tasks/#owner)** — clicca **Proprietario** finché diventa blu, poi scegli un task senza scegliere nessuno: è tuo e il canale mostra chi lo ha preso. Un task che ha già un proprietario resta com'è: per sostituirlo, scegli prima te stesso nel menu. Con **Mantieni lo stato dopo la selezione** prendi un task dopo l'altro senza cliccare di nuovo **Proprietario**.
- **[Prendi un task nell'Activity](/docs/activity-list/#owner)** — su un task senza proprietario, **Proprietario** si apre con il tuo nome già scelto: **Salva** lo rende tuo.
- **[Chi riceve un task lo sa](/docs/channel-tasks/#owner)** — dai un task a qualcun altro o a un ruolo: la notifica nel canale lo menziona, così Discord lo avvisa. Quando prendi un task da solo, nessuno viene menzionato.

## 2.1.0 — Le novità nel bot

Released 2026-11-17

- **[`/news`](/docs/commands/#news)** — le ultime novità su Team Tasks Manager, nella tua lingua, in un messaggio visibile solo a te. Sotto ogni novità, **Server Discord** apre il nostro server di supporto e **Note di rilascio** apre quella versione in questa pagina. I pulsanti **Precedente** e **Successiva** vanno alle novità più vecchie e più recenti.
- **[Ogni versione in `/news`](/docs/commands/#news)** — dalla 1.0.0 in poi, ciascuna con il giorno in cui è uscita: torna indietro con **Precedente**.
- **[Una riga per le novità che nessuno ha letto](/docs/commands/#news)** — quando ci sono novità che nessuno del tuo server ha ancora aperto, l'ultima riga dei pannelli del bot lo dice finché qualcuno non apre `/news`: poi sparisce per tutti nel server.

## 2.0.1 — La modalità Activity nel Tutorial

Released 2026-11-16

- **[Una lezione sulla modalità Activity](/docs/getting-started/#2-create-your-first-list)** — la lista di prova del Tutorial ha sette lezioni: prima dell'ultima, spunta un task in modalità Activity, più fluida e libera dai limiti dei canali di testo.

## 2.0.0 — L'Activity

Released 2026-11-15

- **[L'Activity](/docs/activity/)** — una lista si apre in una finestra dentro Discord, su desktop e su dispositivi mobili. Più persone ci lavorano insieme e ognuno vede ogni modifica mentre accade. Quando l'ultima persona esce, la lista torna nel suo canale, con un riepilogo delle modifiche.
- **[Un nuovo primo pulsante](/docs/activity/#open-a-list-in-the-activity)** — **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" /> porta la lista nell'Activity, nei canali di testo e nella chat dei canali vocali. Richiede il permesso di Discord *Usa Activity* sul canale. Una lista già nei tuoi canali lo riceve alla prossima modifica.
- **[Clona lista è in Altro](/docs/the-task-list/#whats-inside-more)** — sopra **Download**. C'è anche quando la lista è bloccata. Lo dice anche la Guida.
- **[Mentre una lista è nell'Activity](/docs/activity/#join-the-others)** — il suo messaggio nel canale ha solo **Entra nell'Activity** e la lista non si può modificare lì.
- **[Avvia](/docs/activity/#the-home-of-the-channel)** — il **Launcher delle app** di Discord, o il pulsante delle Activity di una chiamata vocale, apre le liste del canale. Entra in una, porta un'altra nell'Activity, o creane una nuova.
- **[`/config lists`](/docs/activity/#what-stays-in-the-channel)** — una lista nell'Activity è segnata come *nell'Activity*. **Elimina** la rimuove per tutti; **Sigilla** prima la riporta nel canale.
- **[L'offerta Founder](/premium/#founder)** — per un periodo limitato prima della fine della beta, ogni server può sbloccare il badge Founder; i primi 5000 Founder che acquistano (1000 dal 22 novembre 2026) ottengono il piano annuale a 20 € invece di 36 €, IVA esclusa.
- **Promemoria di ruolo in DM** — quando il bot non può scrivere nel canale della lista, l'avviso che accompagna il promemoria è nella lingua di chi ha scelto le persone del ruolo.

## 1.5.0 — Ricorrenza da menu

Released 2026-11-07

- **[Scegli la ricorrenza dai menu](/docs/reminders/#the-repetition-fields)** — **Modifica ricorrenza** apre una form con tre menu al posto di due campi da scrivere: **Quante volte, in tutto**, **Ogni** e **Unità** (minuti, ore o giorni). Non c'è nessun intervallo da scrivere e nessun formato da sbagliare: per quattro notifiche scegli 4.
- **[Il badge conta ogni notifica](/docs/reminders/#reading-a-reminder-on-the-task)** — sulla riga del task, `↻1d ×4` ora significa quattro notifiche, una al giorno, la prima compresa. Prima `×` contava le ripetizioni dopo la prima. Una lista scritta prima di questa versione mostra il vecchio numero finché qualcuno non la cambia.
- **[Fino a 50 volte in tutto](/docs/known-limits/#reminders)** — con Premium un promemoria arriva al massimo 50 volte, la prima compresa. Un promemoria che ne aveva già di più le mantiene. In **Aggiornamento in blocco** la tripletta continua a contare le ripetizioni dopo la prima: al massimo 49.

## 1.4.0 — Tutorial, liste nei canali vocali

Released 2026-11-05

- **[Un tutorial per la tua prima lista](/docs/getting-started/#2-create-your-first-list)** — la spiegazione mostrata da `/crea-lista` ha un pulsante **Tutorial** accanto a **Crea la tua lista**. Trasforma la spiegazione in una lista di prova di sei lezioni nella tua lingua e ti manda la Guida, la stessa di **Altro** → **Guida**, in un messaggio visibile solo a te. La lista di prova è una lista normale: eliminala da **Altro** quando hai finito. Il pulsante compare con i Suggerimenti attivi; la card di benvenuto e `/help` rimandano a lui.
- **[Le emoji dei pulsanti hanno nomi brevi](/docs/writing-a-list/#button-emoji)** — in **Aggiornamento in blocco**, nella form del testo di un task e nel file di Download, l'emoji di un pulsante della lista, come quelle delle lezioni del Tutorial, compare come `:owner:`, `:reminder:`, `:content:` e `:more:` al posto di un codice lungo. Scrivi uno di questi nomi in un task e la lista mostra l'emoji.
- **[Liste nei canali vocali](/docs/known-limits/#voice-channels)** — `/crea-lista` funziona nella chat di un canale vocale e **Clona lista** offre anche i canali vocali. Una lista lì fa tutto ciò che fa in un canale di testo tranne la cronologia, perché Discord non permette thread nei canali vocali: chi ne crea una riceve un breve messaggio che lo spiega. In un canale vocale TTM ha bisogno di *Connetti* al posto dei due permessi della cronologia.

## 1.3.0 — Spazio intorno ai gruppi

Released 2026-11-03

- **Spazio intorno ai gruppi** — una nuova opzione di `/config app`: disattivala e le tue liste perdono le righe vuote sopra e sotto i task che hanno dei subtask, per una lista più compatta. Attiva di default: vedi [Spazi tra i gruppi](/docs/configuration/#space-around-groups).
- **[L'aspetto della lista è un unico menu a tendina](/docs/configuration/#list-appearance)** — **Suggerimenti**, **Task completati in secondo piano** e **Spazi tra i gruppi** sono ora opzioni dello stesso menu a tendina in `/config app`: spunta quelle che vuoi attive.
- **[La Guida dice come spuntare un task](/docs/the-task-list/#the-check-selector)** — la sua prima pagina e la pagina dei pulsanti dei task lo dicono in grassetto: per spuntare un task o togliere la spunta, ogni pulsante della seconda riga deve essere spento.
- **[Una lista bloccata dice chi la sta modificando](/docs/the-task-list/#when-two-people-edit-the-same-list)** — mentre qualcuno modifica la lista, la sua ultima riga dice chi è e come sbloccarla se resta bloccata: **Altro → Sblocca lista**. Prende il posto della riga dei Suggerimenti e compare anche con i Suggerimenti nascosti.

## 1.2.1 — Spunta un task

Released 2026-11-01

- **[Il menu dei task dice *Spunta task](/docs/channel-tasks/#the-second-row)*** — con ogni pulsante dei task grigio, il menu sopra i pulsanti dice a cosa serve, invece di mostrare il titolo della lista.
- **[Le form che bloccano la lista dicono come sbloccarla](/docs/troubleshooting/#the-buttons-under-the-list-are-off)** — **Aggiornamento in blocco** e la form del testo di un task finiscono con una riga: chiuderle con **Annulla** o con la ✕ lascia la lista bloccata: **Altro → Sblocca lista** la sblocca.

## 1.2.0 — Suggerimenti, barra di avanzamento, lista completata

Released 2026-11-01

- **[Il menu dei task dice cosa viene dopo](/docs/channel-tasks/#the-second-row)** — mentre un pulsante dei task è blu o rosso, il menu sopra i pulsanti mostra l'azione, come *Modifica task* o *Elimina task*: scegli lì il task. Con ogni pulsante grigio mostra di nuovo il titolo della lista.
- **Suggerimenti sotto ogni lista** — una piccola ultima riga rimanda a **Guida** (in **Altro**) e a questo sito. L'impostazione della legenda di `/config app` ora si chiama **Suggerimenti** e spegne sia la riga sia la spiegazione mostrata da `/crea-lista`: vedi [Suggerimenti](/docs/configuration/#tips).
- **Una barra di avanzamento** — una sottile barra verde in fondo a ogni lista, a passi del 5%. È piena solo quando ogni casella è spuntata e una lista sigillata la mantiene: vedi [Sotto la lista](/docs/the-task-list/#under-the-list).
- **Lista completata** — la spunta che completa una lista lo dice nella sua notifica e nel thread della cronologia: vedi [Modalità di notifica](/docs/configuration/#notification-mode).
- **La Guida** dice cosa fare dopo aver premuto un pulsante dei task: scegli il task dal menu.
- **Altro** inizia con **Guida** e **Download**, poi **Sigilla lista** ed **Elimina lista**. Su una lista bloccata, **Sblocca lista** resta in cima: vedi [Cosa c'è in Altro](/docs/the-task-list/#whats-inside-more).

## 1.1.0 — Card di invito, messaggio di benvenuto, suggerimenti nello stato

Released 2026-10-26

- **`/invite`** — una card pubblica con il logo, cosa fa il bot e come iniziare (la stessa presentazione della sua pagina nell'App Directory) e tre pulsanti: aggiungerlo a un altro server (la pagina di autorizzazione di Discord, direttamente dal bot), la guida, il server di supporto. Stesso nome in ogni lingua: vedi [Comandi](/docs/commands/).
- **Una card di benvenuto al primo ingresso** — una sola volta nella vita di un server, nel suo canale di sistema: cosa fa il bot, tre passi per iniziare con `/crea-lista` e `/config app`, quali permessi chiede e perché: vedi [Concetti di base](/docs/core-concepts/#the-permissions-ttm-asks-for). Mai un DM. Non viene inviato nulla quando il server non ha un canale di sistema, vi nasconde le notifiche di ingresso, o il bot non può scrivervi.
- **`/help` dice chi vede i comandi di configurazione** — la pagina Configurazione ora dice che Discord mostra i tre sottocomandi di `/config` solo a chi ha *Gestisci server* e dove un amministratore può cambiarlo.
- **`/config app` ti dice quando il fuso orario è ancora quello predefinito** — una riga sotto il fuso attuale, finché non scegli quello del tuo team.
- **Suggerimenti nello stato del bot** — la riga sotto il nome del bot cambia ogni dieci minuti.
- **Il pannello Altro** si chiude con il piè di pagina, come ogni altra pagina.

## 1.0.1 — Traduzioni riviste

Released 2026-10-24

- **Spagnolo, portoghese, francese e tedesco, rivisti per intero** — una parola per ogni funzione, un solo tono dall'inizio alla fine e i nomi dei permessi come li mostra Discord. Lo spagnolo latinoamericano ora dice *tú*, non *vos*.
- **Opzioni di `/config webhook` con gli accenti** nelle lingue che li usano, come *acción*, *événement* o *löschen*: vedi [/config webhook](/docs/config-webhook/).

## 1.0.0 — Primo rilascio pubblico

Released 2026-10-23

Il primo rilascio di Team Tasks Manager di **bitsplitters**. Cosa porta:

### Liste

- **Liste di task condivise** — scrivi una lista come testo semplice, con task, subtask e gruppi di task: vedi [Per iniziare](/docs/getting-started/#2-create-your-first-list).
- **[Il pannello dei pulsanti](/docs/the-task-list/)** — una riga agisce sull'intera lista, una riga di pulsanti a tre stati su un singolo task.
- **Pulisci lista** rimuove i task completati, dopo una conferma che ti dice quanti sono e cosa se ne va con loro: vedi [Pulisci lista](/docs/the-task-list/#clean-list).
- **Riapri tutti** riporta ogni task completato da fare e può spostare i promemoria a una nuova data: vedi [Riapri tutti](/docs/the-task-list/#reopen-all).
- **Sigilla lista** conserva nel canale una lista finita come resoconto senza pulsanti; **Elimina lista** la rimuove per sempre: vedi [Cosa c'è in Altro](/docs/the-task-list/#whats-inside-more).
- **Sblocca lista** — una lista rimasta bloccata, perché qualcuno ha chiuso una form con la ✕, si sblocca da **Altro**: vedi [Quando due persone modificano la stessa lista](/docs/the-task-list/#when-two-people-edit-the-same-list).
- **Proprietari** — il proprietario di un task può essere una persona, un ruolo, o più persone che condividono un ruolo creato da TTM (Premium): vedi [Proprietari e tag](/docs/owners-and-tags/#owner-a-person-a-role-or-several-people).
- **[Solo il proprietario spunta un task](/docs/core-concepts/#who-can-tick-a-task)** — o un membro del ruolo proprietario, o chi ha *Gestisci messaggi* sul canale.
- **[Tutti gli errori di un aggiornamento in blocco insieme](/docs/writing-a-list/#when-the-text-cant-be-saved)** — quando un aggiornamento in blocco non si può salvare, un solo messaggio elenca tutti i problemi.
- **`/config lists`** mostra ogni lista del server e ne rigenera, sigilla o elimina più d'una alla volta: vedi [/config lists](/docs/config-lists/).

### Download e importazione

- **Download** ti invia la lista come file `.txt`, in un messaggio visibile solo a te: vedi [Cosa c'è in Altro](/docs/the-task-list/#whats-inside-more).
- **Importare una lista da un file** — l'opzione `file` di `/crea-lista` ricostruisce una lista da quel file, anche su un altro server: vedi [`/crea-lista`](/docs/commands/#create-list).

### Promemoria

- **I promemoria** raggiungono il proprietario del task nel minuto giusto. Una persona riceve un messaggio diretto, un ruolo una menzione nel canale della lista: vedi [Promemoria](/docs/reminders/).
- **I promemoria ricorrenti** (Premium) aggiungono un intervallo e delle ripetizioni; un server li attiva in `/config app`: vedi [Promemoria ripetuti](/docs/reminders/#repeating-reminders).
- **Salva solo ciò che è cambiato** — sulla card di riepilogo di un promemoria esistente, **Salva** si accende quando cambi qualcosa. Un promemoria salvato senza modifiche non invia nessuna notifica: vedi [Modificare o rimuovere](/docs/channel-tasks/#editing-or-removing).
- **I promemoria restano finché non li rimuovi** — TTM non rimuove mai un promemoria da solo. Uno le cui notifiche sono passate resta sul suo task. Uno senza proprietario o senza data, o che non si riesce a leggere, ferma il salvataggio e il messaggio indica il task da correggere: vedi [Leggere un promemoria sul task](/docs/reminders/#reading-a-reminder-on-the-task). Rimuovere il proprietario di un task il cui promemoria non è ancora partito chiede conferma, perché il promemoria se ne va con lui.

### Piani, configurazione e webhook

- **Il piano Free e Premium** — dopo la beta il piano Free ha dei limiti e Premium li toglie: vedi [Cosa sblocca Premium](/docs/premium/). Cosa costruisci durante la beta: vedi [Come funziona la beta](/docs/beta/).
- **Configurazione** — `/config app` imposta per il server notifiche, cronologia, promemoria, fuso orario e permessi: vedi [/config app](/docs/configuration/).
- **I webhook** (Premium) inviano una richiesta HTTP che definisci quando un task viene completato o riaperto. Accettano i token `{{ }}` e solo indirizzi `https` pubblici: vedi [/config webhook](/docs/config-webhook/).
- **Avvisato dove serve** — quando TTM non può scrivere nel canale di una lista, lo dice in privato a chi ha agito. Anche un webhook fallito riceve un avviso: vedi [Il bot dice che manca un permesso](/docs/troubleshooting/#the-bot-says-a-permission-is-missing) e [Quando un webhook fallisce](/docs/webhooks/#when-a-webhook-fails).
- **Interfaccia localizzata** — i testi del bot e alcuni nomi dei comandi compaiono nella tua lingua: vedi [I nomi dei comandi nella tua lingua](/docs/commands/#command-names-in-your-language). Questo sito funziona con la traduzione del tuo browser.

---

<div class="callout"><div class="callout-t">In arrivo</div>Una vista dei task solo del proprietario e una dashboard di avanzamento sono in arrivo. Questa pagina terrà traccia di ogni passo.</div>
