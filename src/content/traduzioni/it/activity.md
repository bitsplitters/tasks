---
title: L'Activity
seoTitle: "Una to-do list come Activity di Discord"
description: Apri una lista in una finestra dentro Discord, dove il tuo team ci lavora insieme e vede ogni modifica mentre accade.
fonte: c9b52f59c44a
---

L'**Activity** apre una lista in una finestra dentro Discord, su desktop e su mobile. Più persone ci lavorano insieme (una alla volta sullo stesso task) e vedono ogni modifica in tempo reale. Quando l'ultima esce, la lista torna nel suo canale con un riepilogo di ciò che è cambiato. Parla la lingua del tuo Discord se TTM la supporta, altrimenti l'inglese.

Questa pagina parla di come entrare e uscire. Come lavori sulla lista una volta dentro: [Lavorare su una lista nell'Activity](/docs/activity-list/).

## Quattro modi per entrare

- **Da una lista in un canale** — premi **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, il primo pulsante sotto la lista. Si apre quella lista. Vedi [Apri una lista nell'Activity](#open-a-list-in-the-activity).
- **Dalla barra dei messaggi** — in un canale di testo apri il **Launcher delle app** di Discord, scegli Team Tasks Manager, poi **Avvia**. Vedi [La home del canale](#the-home-of-the-channel).
- **Da una chiamata vocale** — premi il pulsante Attività della chiamata e scegli Team Tasks Manager.
- **Da qualcuno già dentro** — premi **Entra nell'Activity** sotto la lista, **Unisciti** di Discord sul suo profilo oppure l'invito che ti invia. Vedi [Unirti agli altri](#join-the-others).

Il Launcher delle app e la chiamata vocale aprono la home del canale, con tutte le sue liste: lì ne scegli una oppure ne crei una nuova.

## Apri una lista nell'Activity

<picture class="screen-steps" data-schermata="activity-open">
  <img alt="La lista nel canale, col puntatore su Activity, il primo pulsante sotto la lista. Poi la finestra dell'Activity con la stessa lista: una casella da toccare per ogni task. Sotto la lista ci sono i suoi pulsanti e l'avviso di uscire con Esci." />
</picture>

Premi **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, il primo pulsante della [prima riga](/docs/the-task-list/#row-1--acts-on-the-whole-list), in un canale di testo o nella chat di un canale vocale. Una lista più vecchia riceve il pulsante la prima volta che cambia.

Se l'Activity è già aperta in quel canale, **Activity**, o **Entra nell'Activity**, porta alla lista la finestra che hai già aperto. Una lista in cui eri da solo torna nel canale, come con **Home**.

## Unirti agli altri

<picture class="screen-steps" data-schermata="activity-join">
  <img alt="La lista nel canale mentre è nell'Activity: l'ultima riga dice La lista è in lavorazione nell'Activity e sotto la lista c'è solo Entra nell'Activity, col puntatore sopra. Poi la finestra dell'Activity con la stessa lista." />
</picture>

Finché una lista è nell'Activity, il suo messaggio tiene un solo pulsante, **Entra nell'Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, e l'ultima riga dice <img class="inline-ic" src="/icons/activity_blue.png" alt="" /> *La lista è in lavorazione nell'Activity*. Funziona anche **Unisciti** di Discord, sul profilo di chi è dentro. Nel frattempo niente cambia la lista dal canale.

Per portare dentro qualcuno, premi **Invita** <img class="inline-ic" src="/icons/invite.png" alt="" />, in alto a destra nella home e in ogni lista. Discord apre la sua finestra, dove scegli gli amici o un canale a cui inviare l'invito.

## Il tuo stato su Discord

Mentre sei nell'Activity, il tuo profilo Discord mostra Team Tasks Manager con *Pianifica i task con il team*, nella tua lingua. Non dice nulla sulla lista, sul server o sul canale.

Discord te lo chiede prima, nella finestra in cui fai sapere a TTM chi sei. Se rifiuti, l'Activity ti propone una seconda richiesta, limitata alla conferma della tua identità: se la accetti, si apre senza quella riga.

## La home del canale

<picture class="screen-steps" data-schermata="activity-home">
  <img alt="La lista nell'Activity, col puntatore su Home, in alto a sinistra. Poi la home del canale, col titolo #scrims: in alto a destra News, Invita e l'ingranaggio, sotto il titolo Nuova lista. In Ora nell'Activity c'è Torneo del sabato con 0/6; in Nel canale ci sono Lega mensile con 3/8 e Premi e sponsor con la casella spuntata e 5/5." />
</picture>

Quando parti dal **Launcher delle app** o da una **chiamata vocale** (vedi [Quattro modi per entrare](#four-ways-in)), TTM apre la home del canale, con il nome del canale come titolo. Thread, post dei forum, canali annunci e stage restano fuori. La home ha tre parti:

- **Nuova lista**, sotto il titolo — una lista di task oppure una [lista di liste](/docs/activity-lists-of-lists/#create-one-from-the-home). Una lista di task è un titolo e i task, scritti come in [Crea la tua prima lista](/docs/getting-started/#2-create-your-first-list), creati qui e già nell'Activity.

  Il riepilogo che la riporta nel canale comincia con la sua creazione e può menzionare i proprietari dei suoi task: vedi [Quando una lista viene creata](/docs/configuration/#when-a-list-is-created). I file si importano con `/crea-lista`, nel canale.
- **Ora nell'Activity** — le liste già aperte e chi le sta modificando. Tocca una lista per unirti.
- **Nel canale** — le liste, dalla più recente. Quando nel canale ci sono liste di liste, questa parte si divide in due: prima **Liste di liste**, per titolo, poi **Liste di task**. Ogni riga dice quanto è fatto, con l'icona all'inizio e i task fatti in fondo. Tocca una lista per leggerla, poi **Porta nell'Activity**. Una lista di liste si apre in sola lettura, con **Modifica** per disporla: vedi [Lista di liste nell'Activity](/docs/activity-lists-of-lists/).

Il pulsante **Home** <img class="inline-ic" src="/icons/home.png" alt="" />, in alto a sinistra in ogni lista, ti riporta lì.

In alto a destra, qui e in ogni lista, **News** <img class="inline-ic" src="/icons/news.png" alt="" /> apre l'ultima news di TTM. Finché non l'hai letta, una luce dorata attraversa l'icona. Con «riduci animazioni» attivo sul dispositivo, la luce resta ferma. Sotto la news, **Server Discord** apre il nostro server di supporto.

## Tornare nel canale

<picture class="screen-steps" data-schermata="activity-exit">
  <img alt="La lista nell'Activity, col puntatore su Esci, l'ultimo pulsante della prima riga. Poi la finestra Esci dall'Activity: Sulla lista sta lavorando anche un'altra persona. Puoi uscire solo tu, lasciando lavorare gli altri, o riportare la lista nel canale per tutti. Sotto c'è quello che resta nel canale: Clona, Download, Sigilla, Elimina e l'import da file. In fondo ci sono Riporta nel canale per tutti ed Esci solo tu, in blu." />
</picture>

**Esci** riporta la lista quando sei solo. Con altre persone scegli tu:

- **Esci solo tu** — gli altri continuano;
- **Riporta nel canale per tutti** — l'Activity si chiude per tutti.

La lista torna anche 30 secondi dopo che l'ultima persona se n'è andata, compresi la chiusura della finestra o il blocco del telefono. **Esci** e **Home** lo fanno subito.

Poi segue un **riepilogo**, una riga per modifica con chi l'ha fatta: nel canale come dice la tua [Modalità notifica](/docs/configuration/#notification-mode) e per intero nel thread della [cronologia](/docs/configuration/#history-tracking). Usa la lingua di chi ha portato la lista nell'Activity.

## Cosa resta nel canale

**Clona**, **Download**, **Sigilla**, **Elimina** e l'importazione da file: vedi [Azioni sulla lista](/docs/list-actions/).

Un amministratore può comunque **Eliminare**, **Sigillare** o **Rigenerare** una lista nell'Activity da [`/config lists`](/docs/config-lists/). Elimina la rimuove anche per chi è dentro; Sigilla la riporta prima nel canale.

## Le tue impostazioni

<picture class="screen-steps" data-schermata="activity-settings">
  <img alt="La lista nell'Activity, col puntatore sull'ingranaggio, in alto a destra. Poi la finestra Impostazioni. Sotto Per te, ovunque c'è Fuso orario sul fuso di Roma, UTC+1, con Scelto da te: vale anche nel canale e in ogni server. Accanto c'è Togli il mio fuso. Sotto Su questo dispositivo ci sono Dimensione del testo e Tema su Come Discord, Righe distanziate e Ricordami su questo dispositivo con l'interruttore spento, il secondo col motivo per cui TTM lo chiede, poi Valgono solo per te, su questo dispositivo. In fondo c'è Chiudi." />
</picture>

L'ingranaggio in alto a destra ha due gruppi. Sotto **Per te, ovunque**, **Fuso orario** è il tuo fuso orario, lo stesso di [/my timezone](/docs/my-timezone/): TTM te lo propone nel canale e in ogni server, e **Togli il mio fuso** lo dimentica.

Sotto **Su questo dispositivo**, **Dimensione del testo**, **Tema** e **Righe distanziate**, più spazio per toccare su un telefono, valgono solo per te, su quel dispositivo.

**Ricordami su questo dispositivo** è spento finché non lo accendi tu. A ogni apertura, l'Activity richiede a Discord l'autorizzazione che conferma la tua identità. Attivando questa opzione, l'autorizzazione viene conservata sul tuo dispositivo per un massimo di 7 giorni e i tempi di apertura si riducono: da telefono, circa 1 secondo invece di 5. L'Activity te lo chiede una volta, in fondo alla home o alla lista. Puoi disattivarla qui in qualsiasi momento: l'autorizzazione salvata viene eliminata subito.

## Limiti e casi particolari

### Quando la lista non si apre

Se la finestra non si connette entro 30 secondi, TTM ti avvisa e la lista resta nel canale.

Il pulsante segue le regole del resto della lista, come i [permessi sincronizzati](/docs/configuration/#sync-permissions) in `/config app`. TTM rifiuta anche, con un messaggio che vedi solo tu:

- senza il permesso di Discord *Usa attività* sul canale, che un amministratore concede in *Permessi* del canale;
- dove a TTM manca il permesso *Visualizzare il canale* o *Leggere la cronologia dei messaggi*: il suo messaggio dice quale e come aggiungerlo;
- mentre il database non risponde;
- dove Discord non offre l'Activity nella tua regione: la lista continua a funzionare nel canale;
- quando il tuo piano non ha posti liberi: vedi [Come funzionano i tre posti](/docs/premium/#how-the-three-places-work).

### In un canale vocale

Nella chat di un canale vocale, **Activity** ti collega anche alla chiamata, perché è lì che Discord apre l'Activity. Quando esci dall'Activity resti nella chiamata finché non ti disconnetti.

### Invitare altre persone

Serve il permesso di Discord *Creare invito* sul canale: senza, TTM te lo dice sul pulsante e spiega come lo concede un amministratore.

### Quali liste mostra la home

La home mostra solo le liste di questo canale, mai quelle degli altri: vedi [Limiti noti](/docs/known-limits/#the-activity).

### Quando il database non risponde

Nessuna lista entra nell'Activity e la home nasconde **Nuova lista**. Una lista già dentro diventa di sola lettura finché il database non torna e una striscia offre di riportarla nel canale.

## Dove andare dopo

- [Lavorare su una lista nell'Activity](/docs/activity-list/) — le caselle, il pannello di un task e chi sta modificando che cosa.
- [Lista di liste nell'Activity](/docs/activity-lists-of-lists/) — disponi una lista di liste trascinando le sue righe.
- [La lista nel canale](/docs/the-task-list/) — ogni pulsante sotto la lista, nel canale.
- [Cosa sblocca Premium](/docs/premium/) — i posti del tuo piano e che cosa aggiunge il piano a pagamento.
- [FAQ](/docs/troubleshooting/#in-the-activity) — risposte rapide ai problemi più comuni.
