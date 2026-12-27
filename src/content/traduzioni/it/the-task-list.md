---
title: La lista nel canale
seoTitle: "Bot Discord per checklist: la lista condivisa"
description: "Il messaggio della lista in un canale Discord: il menu di spunta, la prima riga di pulsanti, Altro e che cosa succede quando due persone modificano la stessa lista."
fonte: 00081eadf92f
---

Quando una lista esiste, TTM mostra un **menu di spunta** e **due righe di pulsanti** sotto di essa. Quasi niente qui richiede un comando: basta un click. La prima riga agisce sull'intera lista ed è spiegata qui. La seconda agisce su un singolo task: vedi [Modificare un task nel canale](/docs/channel-tasks/).

<picture class="screen-steps" data-schermata="list-map">
  <img alt="La lista Torneo del sabato in Discord, con quattro segni numerati a sinistra. L'1 raggruppa la riga d'aiuto sotto i task e la barra di avanzamento. Il 2 indica il menu di spunta, Spunta task. Il 3 indica la prima riga di pulsanti, da Activity ad Altro. Il 4 indica la seconda riga, da Trillo a Webhook." />
</picture>

1. [Sotto la lista](#under-the-list) — la riga d'aiuto e la barra di avanzamento.
2. [Il menu di spunta](#the-check-selector) — spunta un task o scegli quello su cui agisce un pulsante.
3. [Riga 1](#row-1--acts-on-the-whole-list) — agisce sull'intera lista, [Altro](#whats-inside-more) compreso.
4. [Riga 2](#row-2--acts-on-a-single-task) — agisce su un singolo task.

## Sotto la lista

La lista termina con una sottile **barra di avanzamento**: la quota di caselle spuntate, task e subtask insieme, a passi del 5%. Si muove appena spunti una casella ed è piena solo quando lo sono tutte. Una lista sigillata la conserva e mostra dove la lista si è fermata.

Sopra la barra, una piccola riga aiuta chi è nuovo: *Non sai cosa fanno i pulsanti? Altro → Guida*. **Guida**, in [Altro](#whats-inside-more), spiega ogni pulsante senza uscire da Discord. Se il tuo team non ne ha bisogno, nascondi i **Suggerimenti** in [/config app](/docs/configuration/#tips): la riga sparisce e la barra resta.

Mentre la lista è nell'[Activity](/docs/activity/), la riga lo dice e **Entra nell'Activity** è l'unico pulsante sotto la lista.

## Il menu di spunta

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="Il menu di spunta sotto la lista, Spunta task, è aperto: il puntatore è su 1 Prenotare i canali vocali. Poi la lista con quel task spuntato e in grigio, con la barra verde che comincia a riempirsi." />
</picture>

Sopra i pulsanti c'è il **menu di spunta**: il menu a tendina che dice *Spunta task*. Serve a:

1. **Segnare i task come fatti o aperti**: spunta un task per completarlo, toglici la spunta per riaprirlo. La sua casella mostra <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> oppure <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />.
2. **Scegliere il task su cui agisce un pulsante attivo** (vedi [la seconda riga](/docs/channel-tasks/#the-second-row)).

Spuntare o togliere la spunta a un gruppo fa lo stesso ai suoi subtask. Completare tutti i suoi subtask completa il gruppo.

<div class="callout"><div class="callout-t">Tieni spenti i pulsanti dei task</div>Per spuntare o togliere la spunta ai task, <strong>ogni pulsante della seconda riga deve essere spento</strong>. Se un pulsante dei task è attivo (blu o rosso), scegliere un task applica quell'azione invece di spuntarlo.</div>

## Riga 1: agisce sull'intera lista

Questi pulsanti non toccano mai un singolo task: agiscono sull'**intera lista**. Che cosa fa ogni azione, nei due posti: [Azioni sulla lista](/docs/list-actions/).

|  | Pulsante | Che cosa fa |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Apre la lista nell'Activity, una finestra dentro Discord dove ci lavorate insieme. Vedi [L'Activity](/docs/activity/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Aggiornamento<br>in blocco** | Modifica il titolo e l'intera lista come testo, in un unico modulo. Per il proprietario, i tag, il promemoria o il webhook di un solo task usa la [seconda riga](#row-2--acts-on-a-single-task).
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Pulisci lista** | Rimuove ogni task completato, dopo una conferma. |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Riapri tutti** | Riporta da fare ogni task completato. Puoi anche spostare i loro promemoria a una nuova data. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Altro** | Apre un pannello con le azioni che ti servono meno spesso, in tre sezioni: **News**, la **Guida** dentro Discord e **Azioni** (clonare, scaricare, sigillare o eliminare la lista). Finché il server ha una novità non aperta, **Altro** è animato. |

### Aggiornamento in blocco<img class="inline-ic" src="/icons/edit.png" alt="" />

**Aggiornamento in blocco** apre un modulo con il titolo e l'intera lista come testo: una riga per task, nel formato spiegato in [Modificare una lista a mano](/docs/writing-a-list/). Cambia ciò che ti serve e invia.

- Persone, ruoli e canali compaiono per nome e le date dei promemoria nel tuo fuso orario.
- Una riga sotto il testo spiega come aggiungere qualcuno di nuovo: vedi [Persone, ruoli e canali per nome](/docs/writing-a-list/#people-roles-and-channels-by-name).
- Mentre il modulo è aperto, tutti gli altri continuano a usare la lista: vedi [Quando due persone modificano la stessa lista](#when-two-people-edit-the-same-list).

Se il testo non si può salvare, TTM te lo mostra di nuovo con tutti i problemi: vedi [Quando il testo non si può salvare](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Pulisci lista<img class="inline-ic" src="/icons/clean.png" alt="" />

Una finestra di conferma ti dice quanti task se ne vanno e che cosa se ne va con loro. Inviala per confermare, oppure chiudi la finestra per annullare. Che cosa rimuove Pulisci e che cosa conserva: [Pulisci](/docs/list-actions/#clean).

### Riapri tutti<img class="inline-ic" src="/icons/reopen.png" alt="" />

Il bot ti chiede in un messaggio che solo tu puoi vedere: **Riapri**, **Nuova data** oppure **Annulla**. **Nuova data** apre la finestra della data, la stessa di un [promemoria](/docs/channel-tasks/#reminder): scegli la data a cui si sposta il primo promemoria. Che cosa cambia Riapri tutti: [Riapri tutti](/docs/list-actions/#reopen-all).

### Che cosa c'è in Altro<img class="inline-ic" src="/icons/other.png" alt="" />

<picture class="screen-steps" data-schermata="channel-more">
  <img alt="Il puntatore su Altro, l'ultimo pulsante della prima riga. Poi il pannello che vedi solo tu, in tre sezioni: News, con l'ultima news già letta; Guida; Azioni sulla lista Torneo del sabato, con Clona, Download, Sigilla ed Elimina. Ogni voce dice che cosa fa e ha il suo pulsante." />
</picture>

Discord permette cinque pulsanti per riga, quindi le azioni che ti servono meno spesso stanno in un pannello che solo tu puoi vedere. Ha tre sezioni: **News**, **Guida** e **Azioni**. Mostra solo le voci che puoi usare:

**News** e **Guida**

|  | Pulsante | Che cosa fa |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/news.png" alt="" /> | **News** | L'ultima novità su TTM. <span class="c-blue">Blu</span> e animata finché non la leggi, poi <span class="c-grey">grigia</span>. È la stessa di [`/news`](/docs/commands/#news). |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guida** | La guida rapida dentro Discord, con un link che torna a questa documentazione. |

**Azioni**

|  | Pulsante | Che cosa fa |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | **Clona** | Copia la lista in un altro canale. Vedi [Opzioni di clonazione](#clone-options). |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | **Download** | Un file `.txt` della lista, inviato **solo a te**. Vedi [Download](/docs/list-actions/#download). |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | **Sigilla** | Conserva nel canale una lista finita come resoconto, senza pulsanti né menu. Vedi [Sigilla](/docs/list-actions/#seal). |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | **Elimina** | Elimina la lista **in modo definitivo**. Vedi [Elimina](/docs/list-actions/#delete). |

**Sigilla** ed **Elimina** richiedono *Gestire messaggi* sul canale: lo stesso permesso che ti permette di eliminare a mano il messaggio della lista.

Senza, queste due voci non ci sono. Guida, Clona e Download ci sono per tutti. News c'è per tutti, quando c'è una novità.

### Opzioni di clonazione<img class="inline-ic" src="/icons/clone.png" alt="" />

**Clona**, in **Altro**, apre un messaggio che solo tu puoi vedere. Intanto la lista tiene i suoi pulsanti, per te e per tutti gli altri. Nel messaggio scegli:

- **Il canale**, nel menu: canali di testo e canali vocali. Quando ne scegli uno, il primo pulsante <img class="inline-ic" src="/icons/clone.png" alt="" /> si accende e ne prende il nome. Premilo per clonare lì la lista.
- **Le spunte**, con la casella <img class="inline-ic" src="/icons/ce_white.png" alt="" />: mantienile nella copia, oppure no.
- **I promemoria**, con la campanella <img class="inline-ic" src="/icons/alertW.png" alt="" />: mantienili nella copia, oppure no. La campanella c'è solo quando la lista ha promemoria.

Con i [suggerimenti](/docs/configuration/#tips) attivi, due piccole righe nel messaggio spiegano la casella e la campanella.

Che cosa conserva una copia e i limiti del tuo piano: [Clona](/docs/list-actions/#clone).

## Riga 2: agisce su un singolo task

La seconda riga ha cinque pulsanti (Trillo, Proprietario, Tag, Promemoria e Webhook). Proprietario, Tag, Promemoria e Webhook sono interruttori a tre stati: spento, modifica o elimina; il Trillo ha solo spento e acceso. Accendine uno e poi scegli il task. Per cambiare o eliminare il testo di un task usa **Aggiornamento in blocco** (prima riga). Ogni pulsante, i suoi moduli e i suoi menu: [Modificare un task nel canale](/docs/channel-tasks/).

## Quando due persone modificano la stessa lista

Nei due posti funziona in modo diverso. **Nel canale la lista non si blocca mai**: mentre la modifichi, tutti continuano a usarla. **Nell'Activity un task lo modifica una persona alla volta**: gli altri aspettano il loro turno.

|  | Nel canale | Nell'Activity |
| :--- | :--- | :--- |
| **Mentre qualcuno modifica** | Gli altri continuano a usare tutta la lista: spunte, menu e pulsanti. | Gli altri non possono toccare quel task, oppure tutta la lista durante **Modifica la lista**. Vedono chi sta modificando. |
| **Due persone sullo stesso task** | Lo possono cambiare tutte e due. Chi salva per secondo sceglie che cosa tenere. | La seconda aspetta che la prima finisca. |
| **Come finisce il blocco** | Il blocco non c'è. | Da solo: quando quella persona salva o annulla, dopo 30 secondi senza tocchi, oppure quando esce. |

Il motivo sta in come funziona Discord. Non dice al bot quando qualcuno chiude una finestra senza inviarla, quindi nel canale un blocco resterebbe lì per tutti. L'Activity è una pagina a sé: dice a TTM quando qualcuno smette o esce.

### Nel canale

Mentre scrivi in **Aggiornamento in blocco**, o scegli la data di un promemoria, gli altri continuano a lavorare sulla lista. Quando salvi **Aggiornamento in blocco**, TTM mette insieme le due cose: il tuo testo e le spunte, i proprietari, i tag, i promemoria e i webhook cambiati nel frattempo.

Ti chiede che cosa fare solo quando non può tenere tutte e due le cose, perché qualcuno ha cambiato un task che hai cambiato anche tu, oppure ha aggiunto, tolto o riscritto dei task. In quel caso non viene salvato ancora niente: un messaggio che solo tu puoi vedere dice chi ha aggiornato la lista, mostra il testo che hai scritto e offre tre scelte:

- **Sovrascrivi**: salva il tuo testo. Gli aggiornamenti fatti nel frattempo si perdono.
- **Ricarica**: riapre **Aggiornamento in blocco** con la lista aggiornata. Il tuo testo resta nel messaggio, per copiarlo.
- **Annulla**: lascia la lista com'è, con gli aggiornamenti.

### Nell'Activity

Dalla tua prima modifica un task resta tuo finché non salvi o annulli. Gli altri leggono chi lo sta modificando. Che cosa aspetta e per quanto: [Chi sta modificando che cosa](/docs/activity-list/#who-is-editing-what).

## Limiti e casi particolari

### Spuntare i task

- Una lista con più di 25 task ha due menu: ognuno mostra anche la posizione del suo ultimo task, per esempio *Spunta task · ...25*.
- Un task con un proprietario può essere spuntato solo dal suo proprietario e da chi ha *Gestire messaggi* sul canale: vedi [Chi può spuntare un task](/docs/core-concepts/#who-can-tick-a-task). Un rifiuto arriva solo a chi ha scelto il task.

### Il pannello Altro

- Il piè di pagina del pannello non porta la riga sulle novità non lette: la novità è già in cima.
- Anche il pulsante **Altro** sotto la lista si anima, finché il server ha una novità che nessuno ha aperto. Appena qualcuno del server la apre, il pulsante si ferma, ma solo alla prossima azione su ogni lista: fino ad allora una lista tiene la sua animazione. Se preferisci **Altro** sempre fermo, spegni [Notifica news](/docs/configuration/#news-notification) in `/config app`: la novità resta in cima al pannello.

### Quando la lista cambia mentre la modifichi

- TTM tiene gli aggiornamenti degli altri senza chiedere solo quando hanno lasciato com'erano il titolo e il testo dei task. Se qualcuno ha aggiunto, tolto, spostato o riscritto un task, per esempio con **Pulisci lista** o da un messaggio, te lo chiede.
- Il messaggio dice il nome di chi ha aggiornato la lista per ultimo. Quando TTM non lo sa, per esempio perché nel frattempo si è riavviato, dice solo che la lista è stata aggiornata.
- Se la lista viene sigillata, eliminata o portata nell'Activity mentre scrivi, non viene salvato niente. Il bot te lo dice e ti restituisce il testo che avevi scritto.
- Un promemoria segue il suo task: se mentre scegli la data altri task vengono aggiunti o tolti, va comunque a quello che avevi scelto. Se quel task è stato completato o tolto, oppure il suo promemoria è cambiato, il tuo non viene salvato e TTM ti dice perché.
- Se la lista viene sigillata prima che tu confermi **Pulisci lista** o **Riapri tutti**, non cambia niente e TTM te lo dice.

## Dove andare dopo

- [Modificare un task nel canale](/docs/channel-tasks/): la seconda riga, cioè trillo, proprietario, tag, promemoria e webhook.
- [L'Activity](/docs/activity/): lavorate insieme su una lista, in una finestra dentro Discord.
- [Modificare una lista a mano](/docs/writing-a-list/): menzioni, proprietari, link e promemoria nel testo di Aggiornamento in blocco.
- [/config app](/docs/configuration/): controlla notifiche, cronologia e permessi.
- [FAQ](/docs/troubleshooting/#in-the-channel): risposte rapide ai problemi più comuni.
