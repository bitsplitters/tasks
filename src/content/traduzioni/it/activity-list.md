---
title: Lavorare su una lista nell'Activity
description: Le caselle, la prima riga, il pannello di un task (Trillo, Contenuto, Proprietario, Tag, Promemoria e Webhook) e chi sta modificando che cosa.
fonte: 88f79faa58c7
---

Dentro l'Activity la lista è una pagina a sé: una casella davanti a ogni task, una riga di pulsanti in alto e un pannello per ogni task. Le regole sono quelle del canale: proprietari, impostazioni del server, limiti del piano. Che cosa fa ogni funzione: [Proprietari e tag](/docs/owners-and-tags/), [Promemoria](/docs/reminders/), [Webhook](/docs/webhooks/), [Azioni sulla lista](/docs/list-actions/).

Sotto la lista una riga aiuta chi è nuovo: *Non sai da dove partire? Tocca la casella di un task per spuntarlo o il suo testo per modificarlo.* Segue i [Suggerimenti](/docs/configuration/#tips) del server, come nel canale.

## La prima riga

Questi pulsanti agiscono sull'intera lista.

|  | Pulsante | Che cosa fa |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guida** | Una breve guida all'Activity, in cinque pagine. |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Modifica la lista** | Il titolo e l'intera lista come testo: vedi [Modifica la lista](#edit-the-list). |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Pulisci la lista** | Rimuove i task completati: vedi [Pulisci la lista e Riapri tutti](#clean-the-list-and-reopen-all). |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Riapri tutti** | Riporta da fare i task completati; **Nuova data** sposta i loro promemoria. |
| <img class="inline-ic" src="/icons/back.png" alt="" /> | **Esci** | Riporta la lista nel canale: vedi [Tornare nel canale](/docs/activity/#back-to-the-channel). |

Sopra la riga, **Home** ti porta alla [home del canale](/docs/activity/#the-home-of-the-channel), **News** <img class="inline-ic" src="/icons/news.png" alt="" /> apre l'ultima news di TTM e l'ingranaggio apre [le tue impostazioni](/docs/activity/#your-settings). Clona, Download, Sigilla ed Elimina non sono qui: [restano nel canale](/docs/activity/#what-stays-in-the-channel).

## Spuntare un task

**Tocca la casella** davanti a un task per spuntarlo e toccala di nuovo per riaprirlo. Un gruppo si porta dietro i suoi subtask e risulta spuntato quando lo sono tutti, come nel canale. Ogni task che cambia fa scattare il suo [webhook](#webhook), subtask e gruppo compresi, come nel canale.

## Il pannello di un task

<picture class="screen-steps" data-schermata="activity-task-reminder">
  <img alt="La lista nell'Activity, col puntatore sul testo del task 4, Trasmettere la finale. Poi il pannello di quel task con Promemoria blu: un avviso dice che salvando diventerai il proprietario, perché il task non ne ha uno. Sotto ci sono la data e l'ora a dieci minuti da adesso, il fuso orario di Roma e Salva." />
</picture>

**Tocca il testo di un task** per aprire il suo pannello, intitolato *Scegli che cosa cambiare nel task …*. Ha i pulsanti della seconda riga del canale, **Trillo**, **Proprietario**, **Tag**, **Promemoria** e **Webhook**, più **Contenuto**, che c'è solo qui: nel canale il testo di un task si cambia o si rimuove da **Aggiornamento in blocco**. Il **Trillo** è un tocco, spiegato sotto; ognuno degli altri passa per tre colori:

- <span class="c-grey">Grigio</span>: spento.
- <span class="c-blue">Blu</span>: modifica e il pannello mostra i campi e **Salva**.
- <span class="c-red">Rosso</span>: elimina e il pannello mostra **Elimina**. Su un task che non ha niente da eliminare, la frase in alto lo dice, per esempio *Questo task non ha un proprietario*, e **Elimina** resta spento.

Un terzo tocco rende di nuovo grigio il pulsante. Non succede niente finché non tocchi **Salva** o **Elimina**. Dopo un'azione il pannello resta sullo stesso task, con i pulsanti grigi, pronto per la modifica successiva. Si chiude con **Chiudi**, con un tocco fuori dal pannello o da solo dopo 30 secondi senza attività.

Mentre il pannello è aperto, il task è bloccato per gli altri: vedi [Chi sta modificando che cosa](#who-is-editing-what).

## Trillo<img class="inline-ic" src="/icons/nudge.png" alt="" />

**Toccalo** per ricordare subito al proprietario che quel task è ancora da fare: TTM invia nel canale della lista un messaggio che lo menziona, con il task. Non c'è un secondo colore e non c'è niente da salvare: il pannello dice *Trillo inviato* e il task resta com'era. A differenza delle altre modifiche, le cui menzioni arrivano con il riepilogo a fine sessione, un trillo parte subito.

## Contenuto<img class="inline-ic" src="/icons/task.png" alt="" />

<picture class="screen-steps" data-schermata="activity-content">
  <img alt="Il pannello del task 4, Trasmettere la finale, intitolato Scegli che cosa cambiare nel task 4, col puntatore su Contenuto, il secondo pulsante. Poi Contenuto è blu: Testo del task contiene Trasmettere la finale, pronto da cambiare. Sotto c'è una riga su come menzionare canali e ruoli, poi Chiudi e Salva, ancora spento." />
</picture>

**Blu** mostra il testo del task, per cambiarlo, con i canali per nome, come `#general`. Proprietari, tag, promemoria e webhook scritti lì vengono rimossi: hanno i loro pulsanti. Un proprietario che TTM non conosce non viene salvato: il messaggio ti rimanda a **Proprietario**.

**Rosso** elimina il task. Eliminare un gruppo con dei subtask ti chiede prima conferma, come nel canale. L'ultimo task di una lista non si può eliminare: una lista non può restare vuota. Per eliminare l'intera lista usa il canale.

## Proprietario<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="activity-owner">
  <img alt="Il pannello del task 4, Trasmettere la finale, col puntatore su Proprietario, il terzo pulsante. Poi Proprietario è blu: il task non ha un proprietario, quindi Sam (tu) è già scelto. Sotto ci sono la ricerca tra persone e ruoli, poi Mia da aggiungere, in Ora nell'Activity. Salva è già acceso." />
</picture>

**Blu** mostra una ricerca tra le persone e i ruoli del server, con chi è nell'Activity per primo. Tocca un nome per aggiungerlo, toccalo di nuovo per rimuoverlo, poi **Salva**. Se rimuovi ogni nome, **Salva** rimuove il proprietario, come fa **Rosso**.

**Per prendere un task** senza proprietario, premi **Proprietario** finché diventa blu: il tuo nome è già scelto, quindi **Salva** rende tuo il task.

Per darlo invece a qualcun altro, tocca il suo nome: prende il posto del tuo. Un task che ha già un proprietario lo mostra e cambia solo se scegli qualcuno.

Più persone su un task richiedono Premium: vedi [Premium](#premium).

**Rosso** rimuove il proprietario e anche il suo promemoria: non resta nessuno a riceverlo. Se il promemoria non è ancora scattato, il pannello ti chiede prima di confermare.

## Tag<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="activity-tag">
  <img alt="Il task 4, Trasmettere la finale, ha i tag @Coach e @Mia; il puntatore è su Tag, il quarto pulsante del suo pannello. Poi Tag è blu: @Coach e Mia sono già scelti, Sam (tu) è aggiunto dopo di loro. Così Salva, già acceso, ti tagga." />
</picture>

**Blu** mostra i tag che il task ha adesso, già scelti. Aggiungi e rimuovi persone o ruoli dalla ricerca, fino a 25, poi **Salva**: il task riceve esattamente l'insieme che vedi. Non c'è una modalità di sovrascrittura né la modifica in tempo reale: parti sempre dai tag attuali.

**Per taggarti**, premi **Tag** finché diventa blu: se il tuo tag non c'è, il tuo nome è già aggiunto dopo gli altri, quindi **Salva** ti tagga. Per taggare invece qualcun altro, tocca il suo nome: prende il posto del tuo. Se intanto qualcuno cambia i tag, **Salva** aggiunge il tuo ai tag nuovi.

Toglili tutti e **Salva** rimuove ogni tag, come fa **Rosso**.

**Rosso** rimuove ogni tag. In entrambi i casi un task composto solo da tag li mantiene, perché senza di loro non avrebbe testo.

## Promemoria<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="activity-reminder">
  <img alt="Il pannello del task 4 con Promemoria blu: l'avviso che salvando diventi il proprietario, Data, Ora e il campo Fuso orario sul fuso di Roma, col puntatore sopra. Poi i fusi: la ricerca, Città, paese, Europe/Rome o +5:30. Sotto I tuoi fusi c'è Roma, il fuso di questo dispositivo e del server." />
</picture>

**Blu** mostra insieme **Data**, **Ora** e **Fuso orario** e le ripetizioni quando valgono.

- Un promemoria **nuovo** parte da dieci minuti da adesso, con **Salva** già acceso.
- Un promemoria **esistente** mostra i suoi valori. **Salva** resta spento finché non cambi qualcosa.

Tocca **Fuso orario** per sceglierlo: cerca per città, paese, un nome come `Europe/Rome` o uno scarto come `+5:30`.

- *I tuoi fusi* elenca quelli che contano per te: quello di questo dispositivo, il tuo, quello del server.
- Una riga sotto il campo ti dice da dove viene il fuso: il tuo, quello di questo dispositivo o quello del server, con **Impostazioni** per scegliere il tuo. Un fuso diverso vale solo per quella data: vedi [Il tuo fuso orario](/docs/reminders/#your-time-zone).
- *Su questo dispositivo* mostra lo stesso momento nell'ora del tuo dispositivo, quando il fuso è diverso.

**Rosso** rimuove il promemoria.

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="activity-webhook">
  <img alt="Il pannello del task 4, Trasmettere la finale, col puntatore su Webhook, l'ultimo pulsante. Poi Webhook è blu: i webhook del server per nome, ciascuno col momento in cui scatta: Risultati scrim al completamento, Avvisi staff sempre. Nessuno è ancora scelto, quindi Salva è spento." />
</picture>

I webhook sono una funzione [Premium](/docs/premium/).

**Blu** elenca i webhook del server per nome, ciascuno con il momento in cui scatta: *al completamento*, *alla riapertura* o *sempre*. L'indirizzo non compare mai. Scegline uno, poi **Salva**.

**Rosso** rimuove il webhook dal task.

## Modifica la lista<img class="inline-ic" src="/icons/edit.png" alt="" />

<picture class="screen-steps" data-schermata="activity-edit">
  <img alt="La lista in cui Leo è il proprietario del task 3 e Sam del task 4, che ha un promemoria. Il puntatore è su Modifica la lista, il secondo pulsante della prima riga. Poi la finestra Modifica la tua lista attività. In Titolo della lista c'è Torneo del sabato; in Lista delle attività c'è tutta la lista come testo, con @Leo, @Sam e la data del promemoria. Sotto il testo c'è la riga per le persone nuove con Come si scrive la lista, poi La lista è bloccata per gli altri finché non salvi o annulli. In fondo ci sono Annulla e Salva." />
</picture>

**Modifica la lista** mostra il titolo e ogni task come testo, nel formato spiegato in [Modificare una lista a mano](/docs/writing-a-list/): lo stesso testo dell'**Aggiornamento in blocco** del canale, letto con le stesse regole: persone, ruoli e canali per nome, date dei promemoria nel tuo fuso orario.

Una riga sotto il testo spiega come aggiungere qualcuno di nuovo e rimanda a [Modificare una lista a mano](/docs/writing-a-list/#people-roles-and-channels-by-name). Cambia ciò che ti serve e salva.

## Pulisci la lista<img class="inline-ic" src="/icons/clean.png" alt="" /> e Riapri tutti<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="activity-clean">
  <img alt="La lista con due task spuntati, 1 Prenotare i canali vocali e 2.1 Raccogliere le iscrizioni. Il puntatore è su Pulisci la lista, il terzo pulsante della prima riga. Poi la finestra Pulisci la lista: Rimuovere i 2 task completati di Torneo del sabato? Sotto: Il riepilogo di fine sessione riporterà il numero di task rimossi. In fondo ci sono Annulla e Pulisci, in rosso." />
</picture>

**Pulisci la lista** ti chiede prima di confermare. Il riepilogo di fine sessione registra quanti task hai rimosso. Se nessun task è completato, o se lo sono tutti, lo dice e non cambia niente.

<picture class="screen-steps" data-schermata="activity-reopen">
  <img alt="Tutti i task della lista sono spuntati e la barra verde è piena; Trasmettere la finale ha anche un promemoria. Il puntatore è su Riapri tutti, il quarto pulsante della prima riga. Poi la finestra Riapri tutti: Riaprire i 6 task completati di Torneo del sabato? Tutti i task tornano da fare e i webhook collegati verranno chiamati. Una nota spiega Nuova data, che sposta anche i promemoria. In fondo ci sono Annulla, Nuova data e Riapri." />
</picture>

**Riapri tutti** ti chiede conferma ogni volta. **Nuova data**, nella stessa finestra, sposta i promemoria dei task che riapri. Riaprire fa scattare i webhook di riapertura dei task che riapri. Che cosa cambiano entrambe le azioni: [Azioni sulla lista](/docs/list-actions/).

## Limiti e casi particolari

### Quando una spunta viene rifiutata

Quando una spunta viene rifiutata, un fumetto sulla casella ti dice perché: un task con un proprietario può essere spuntato solo dal suo proprietario e da chi ha *Gestire messaggi* sul canale (vedi [Chi può spuntare un task](/docs/core-concepts/#who-can-tick-a-task)). Su un task che qualcun altro sta modificando, il fumetto dice chi.

### Chi può ricevere un Trillo

Serve un task con un proprietario, non ancora completato: senza, il pannello lo dice e non invia niente. Un task tuo non riceve un trillo, perché serve a ricordare qualcosa a qualcun altro: lì il pulsante è grigio, anche quando sei tra le persone di un ruolo creato da TTM. La stessa persona può riceverne uno ogni 30 minuti in una lista, come nel canale: vedi [Trillo](/docs/channel-tasks/#nudge).

### Premium

- Una persona o un ruolo bastano con ogni piano.
- Più persone diventano un ruolo che TTM crea, su Premium: vedi [I ruoli che crea TTM](/docs/owners-and-tags/#the-roles-ttm-creates). Quando manca qualcosa, **Salva** resta spento e il pannello ne spiega il motivo.

I tre menu della ripetizione compaiono con Premium, con l'interruttore dei [promemoria ricorrenti](/docs/reminders/#repeating-reminders-and-the-plan) acceso, oppure quando il promemoria si ripete già: vedi [I campi della ripetizione](/docs/reminders/#the-repetition-fields).

### Regole dei promemoria

**Salva** resta spento per una data passata o a meno di 5 minuti da adesso: *La data è già passata* ti dice di sceglierne una nuova.

Un task spuntato non può avere un promemoria. Su un task senza proprietario, il pannello dice che salvando ne diventi il proprietario.

### Webhook che non esistono più

Un webhook che non esiste più compare in cima, segnato come *non esiste più*, così puoi sceglierne un altro. Se il server non ne ha, il pannello dice che si creano con [/config webhook](/docs/config-webhook/).

### La lista mentre la modifichi

La lista è bloccata per gli altri dal momento in cui si apre finché non salvi o annulli: **Annulla**, la ✕ e un tocco fuori la sbloccano. Si chiude da sola dopo 30 secondi senza attività. Se il testo non si può salvare, i problemi compaiono sotto: vedi [Quando il testo non si può salvare](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Chi sta modificando che cosa

<picture class="screen-steps" data-schermata="activity-lock">
  <img alt="Quello che vedono gli altri mentre Sam modifica il task 4, Trasmettere la finale: la sua casella è sbiadita e il puntatore è sopra. Poi il fumetto bianco sulla casella: Ora @Sam sta modificando questo task: riprova quando avrà finito." />
</picture>

Due persone non cambiano mai la stessa cosa nello stesso momento:

- La tua prima modifica a un task lo blocca per gli altri. Un tocco sulla sua casella dice loro chi lo sta modificando; gli altri task restano liberi.
- Mentre qualcuno cambia un task, **Modifica la lista**, **Pulisci la lista** e **Riapri tutti** aspettano e dicono chi stanno aspettando.
- **Modifica la lista** blocca l'intera lista: le caselle tornano quando ha finito.

Quando qualcun altro cambia un task, la sua riga si illumina di verde per un attimo, così vedi che cosa è cambiato.

Una modifica lasciata ferma per 20 secondi chiede *Nessuna attività rilevata: la modifica si chiuderà tra 10 secondi*; a 30 si chiude e ciò che non è stato salvato va perso. La lettura non ha limiti di tempo.

Se qualcuno cambia la stessa cosa subito prima che tu salvi, scegli tu: **Sovrascrivi**, che salva la tua modifica e perde la sua; **Ricarica**, con il tuo testo conservato sotto per copiarlo; oppure **Annulla**.

Tutto questo vale solo nell'Activity. Nel canale la lista non si blocca mai: tutti continuano a usarla e chi salva per secondo sceglie. I due posti a confronto: [Quando due persone modificano la stessa lista](/docs/the-task-list/#when-two-people-edit-the-same-list).

## Dove andare dopo

- [L'Activity](/docs/activity/): come entrare, la home del canale e come tornare al canale.
- [Modificare un task nel canale](/docs/channel-tasks/): gli stessi cinque pulsanti, sotto la lista nel canale.
- [FAQ](/docs/troubleshooting/#in-the-activity): risposte rapide ai problemi più comuni.
