---
title: Promemoria
seoTitle: "Promemoria dei task su Discord: scadenze e ripetizioni"
description: "Associa un orario a un task e TTM avvisa il proprietario in tempo: chi lo riceve, i fusi orari, le ripetizioni."
fonte: 62e840f910f7
---

Con un promemoria non devi tenere a mente un task: è TTM ad avvisarti. Lo imposti una volta e TTM si occupa degli avvisi. Lo aggiungi con **Promemoria** <img class="inline-ic" src="/icons/alertW.png" alt="" />: nel canale, nella seconda riga sotto la lista; nell'Activity, nel pannello di un task.

<div class="howto" id="how-to-do-it"><div class="howto-t">Come si fa</div><div class="howto-grid"><a class="howto-go is-channel" href="/docs/channel-tasks/#reminder"><span class="howto-k"><img class="place-ic" src="/icons/posto-canale.svg" alt="" />Nel canale</span><span class="howto-d">Promemoria, nella seconda riga sotto la lista: la finestra della data e la scheda di riepilogo.</span></a><a class="howto-go is-activity" href="/docs/activity-list/#reminder"><span class="howto-k"><img class="place-ic" src="/icons/activity.png" alt="" />Nell'Activity</span><span class="howto-d">Promemoria, nel pannello di un task: data, ora, fuso orario e ripetizioni insieme.</span></a></div></div>

## Le regole

- **Un promemoria ha una data, un'ora e un fuso orario.** Scatta **una volta sola**, a meno che il tuo server usi i [promemoria ricorrenti](#repeating-reminders), una funzione Premium.

- **Solo un task ancora da fare può averne uno.** Completare un task ferma il suo promemoria: non c'è niente da ripulire dopo.
- **Il promemoria va al proprietario del task**, con un messaggio diretto se il proprietario è una persona. Se il task non ha ancora un proprietario, **lo diventi tu** quando salvi il promemoria.

  Da quel momento solo tu e chi ha *Gestire messaggi* sul canale potete spuntare quel task. Per darlo a qualcun altro, imposta il proprietario prima o dopo aver creato il promemoria: vedi [Proprietari e tag](/docs/owners-and-tags/).

- **Rimuovere il proprietario rimuove il promemoria**, perché non resta nessuno a riceverlo.

**Serve subito?** Un promemoria aspetta la sua data. Per ricordare subito il task al suo proprietario usa il [Trillo](/docs/channel-tasks/#nudge): una menzione nel canale, con il testo del task.


## Il tuo fuso orario

TTM vuole il nome ufficiale di un fuso orario, come `Europe/Rome`. Cerca il tuo sulla **[mappa dei fusi orari](https://timezones.bitsplitters.app)**: seleziona la tua zona sulla mappa, copia il valore e incollalo nel campo. L'Activity permette anche di cercare per città o paese.

<div class="callout"><div class="callout-t">Scegli il tuo fuso orario</div>Usa <a href="/docs/my-timezone/"><strong>/my timezone</strong></a> in qualsiasi server, o l'ingranaggio nell'Activity, e TTM ti propone il <strong>tuo</strong> fuso ovunque, nel canale e nell'Activity. Finché non ne scegli uno, TTM propone il fuso della lingua del tuo Discord, del tuo dispositivo o del server: la riga sotto il campo ti dice quale. Un fuso diverso in un promemoria vale solo per quella data. I promemoria che scrivi nel testo di una lista usano lo stesso fuso.</div>

## Come arriva il promemoria

Quando arriva l'ora, TTM avvisa il proprietario del task. Il promemoria mostra il task, la data per cui era previsto e un pulsante che porta dritto alla lista.

<picture class="screen-steps" data-schermata="reminder-dm">
  <img alt="Un messaggio diretto di TTM: il testo del task, Trasmettere la finale, poi una scheda col server Game Night, la lista Torneo del sabato, il task 4 in grassetto e quando scadeva, 2 minuti fa. Sotto ci sono Fatto, un pulsante col nome della lista che la apre e il menu Rimanda di…, aperto, col puntatore su 1 ora. Poi lo stesso messaggio dopo la scelta: Te lo ricordo di nuovo tra 1 ora. Resta solo il pulsante della lista." />
</picture>

- Se il proprietario è una **persona**, il promemoria è un **messaggio diretto**.
- Se il proprietario è un **ruolo**, è un **messaggio nel canale della lista** che menziona il ruolo, in risposta alla lista. Discord avvisa tutti quelli che hanno quel ruolo e possono vedere il canale.

In entrambi i casi arriva **entro circa dieci secondi** dall'orario previsto e sempre nel minuto giusto. TTM distribuisce gli invii per restare nei limiti di Discord. Con le [Notifiche push leggibili](/docs/configuration/#readable-push-notifications) spente arriva comunque, ma senza il testo semplice che rende leggibili le anteprime sul telefono.

### Fatto e Rimanda nel messaggio diretto

Il messaggio diretto permette al proprietario di agire sul task senza aprire la lista. Sotto il task ci sono un pulsante **Fatto** e un menu **Rimanda di…**:

- **Fatto** completa il task, come quando lo spunti nel canale: anche i suoi subtask vengono completati e il promemoria si ferma. La lista viene ridisegnata. La notifica, il webhook e la riga nella cronologia partono come per una spunta, con il tuo nome.
- **Rimanda di…** sposta il promemoria a 15 minuti, 1 ora, 3 ore o 1 giorno dal momento in cui scegli. La nuova data compare nella lista e il nuovo promemoria arriva con i suoi Fatto e Rimanda.

Dopo, il messaggio mantiene il link alla lista. Dopo **Rimanda di…** dice quando torna il promemoria; dopo **Fatto** TTM conferma con un messaggio a parte, che porta alla lista.

Li hanno solo i promemoria singoli a una persona: vedi [Fatto e Rimanda: le eccezioni](#done-and-snooze-the-exceptions).

### Non vuoi i promemoria con messaggio diretto?

Decidi tu, dalle impostazioni di Discord:

- **Tenerli senza avviso.** Fai click destro sulla tua conversazione con TTM e scegli *Silenzia*. I promemoria arrivano comunque, in silenzio.
- **Fermarli.** Fai click sul nome del server, poi su *Impostazioni privacy* e disattiva *Messaggi diretti*. Questo blocca i messaggi diretti di tutti i membri di quel server, non solo di TTM.
- **Passare il task a un altro.** Chiedi a chi gestisce la lista di dare il task a qualcun altro, con **Proprietario** <img class="inline-ic" src="/icons/owner.png" alt="" />.

Silenziare il server non basta: silenzia i canali del server, non i tuoi messaggi diretti.

## Promemoria ricorrenti

Di base ogni promemoria è un **evento singolo**: un solo avviso, niente da decidere. Le ripetizioni sono una funzione [Premium](/docs/premium/): con il piano Free ogni promemoria è singolo.

### I campi della ripetizione

I menu sono tre, nel canale e nell'Activity, quindi non c'è niente da scrivere e nessun formato da sbagliare.

| Menu | Significato | Scelte |
| :--- | :--- | :--- |
| **Quante volte, in tutto** | Quanti avvisi invia il promemoria, **il primo compreso**. **1 volta** è un promemoria singolo. Il massimo è 50 con Premium. Dove i promemoria ricorrenti non possono crescere, con il piano Free o con l'interruttore spento, il menu si ferma al numero che il promemoria ha già e la form ne spiega il motivo. | da 1 a 10, poi da 15 a 50 a passi di 5 |
| **Ogni** | Il tempo tra due avvisi, nell'unità del menu successivo. Con **1 volta** non conta. | da 1 a 10, 12, 14, poi da 15 a 50 a passi di 5, 60 e 90 |
| **Unità** | Minuti, ore o giorni. Non ci sono settimane né mesi: una settimana è 7 giorni. | minuti, ore, giorni |

<div class="callout"><div class="callout-t">Ora legale: il dettaglio che conta</div>Nel menu <strong>Unità</strong> i <strong>giorni</strong> mantengono lo <strong>stesso orario sull'orologio</strong> anche con il cambio dell'ora, per esempio sempre alle 09:00. Le <strong>ore</strong> sono <strong>esatte</strong>: ogni 24 ore può slittare di un'ora dopo il cambio degli orologi. Scegli quello che corrisponde a ciò che intendi.</div>

## Leggere un promemoria sul task

Sulla riga del task il promemoria mostra sempre la data del **primo** avviso, resa da Discord nell'ora locale di chi legge. Un promemoria ricorrente aggiunge due valori compatti:

`↻` intervallo · `×` volte in tutto

Quindi `↻1h ×4` significa quattro avvisi, uno all'ora, il primo compreso. Un evento singolo mostra **solo la data**: non c'è nessun badge, perché non c'è niente da ripetere.

Nel testo di una lista lo stesso promemoria è una data nel tuo fuso orario più una tripletta, come `2026-12-08 18:00 [0m,0m,0]`: vedi [Promemoria nel testo](/docs/writing-a-list/#reminders-in-the-text).

## Limiti e casi particolari

### Salvare un promemoria

- **L'inizio deve essere almeno 5 minuti nel futuro.** La form parte da dieci minuti da adesso: per un promemoria «tra poco» non devi scrivere niente.
- **Non cambia niente finché non salvi.** Quando modifichi un promemoria, Salva resta spento finché non cambi la data o la ricorrenza.

### Promemoria che non arrivano

Il proprietario deve accettare i messaggi diretti dai membri di quel server. Dopo un rifiuto TTM aspetta 6 ore prima di riprovare con quella persona: vedi [Promemoria con messaggio diretto](/docs/known-limits/#reminders-by-direct-message).

Un ruolo viene avvisato solo se può essere menzionato. Quando succede e che cosa accade con @everyone o con un ruolo eliminato: vedi [Promemoria a un ruolo](/docs/known-limits/#reminders-to-a-role).

### Fatto e Rimanda: le eccezioni

Quali promemoria li hanno:

- **Un promemoria singolo a una persona:** Fatto e Rimanda.
- **Un promemoria ricorrente:** solo Fatto, che ferma la serie. Rimandare sposterebbe una sola occorrenza: il promemoria del task non può contenerla.
- **Un promemoria a un ruolo:** non cambia niente. Nel canale tutti vedrebbero i comandi e il primo che preme deciderebbe per l'intero ruolo.
- **Un messaggio diretto inviato prima della 2.9.0** mantiene solo il link.

A volte non cambia niente e TTM ti dice perché:

- **Il task non c'è più.** È stato eliminato, o l'intera lista è stata riscritta, per esempio con **Aggiornamento in blocco**, che dà a ogni task una nuova identità. Apri la lista dal link e spunta il task da lì.
- **Il messaggio della lista è stato cancellato.** Il task e il suo promemoria restano come sono. Un amministratore può riportare la lista nel canale da `/config lists` e poi i pulsanti funzionano di nuovo: vedi [Rigenera](/docs/config-lists/#regenerate).
- **Il task non è più tuo.** Qualcuno lo ha dato a un altro.
- **La lista è aperta nell'Activity.** Riprova quando viene chiusa, oppure fallo lì: i comandi restano.
- **Il promemoria è cambiato dopo il messaggio.** Rimanda non sovrascrive la data scelta da qualcun altro.
- **Il task era già fatto.** Il messaggio lo dice.

I permessi del canale del server e i limiti del tuo piano valgono come nel canale.

### Promemoria ricorrenti e piano

Con un piano che le include, le ripetizioni sono comunque su richiesta: chi gestisce il server attiva **Promemoria ricorrenti** in [/config app](/docs/configuration/#recurring-reminders). Fino a quel momento i menu delle ripetizioni li mostra solo un promemoria che è già ricorrente.

<div class="callout"><div class="callout-t">I promemoria ricorrenti che hai già continuano a funzionare</div>Un promemoria che era già ricorrente continua a scattare con il piano Free e con Premium mentre l'interruttore è spento: puoi cambiargli la data, spostarlo su un altro task o diminuire il numero di volte in cui arriva, ma non aumentarlo. Clonare o importare una lista crea promemoria nuovi, quindi dove non se ne possono creare di ricorrenti un clone o un'importazione rifiuta un promemoria ricorrente: clona senza promemoria, oppure imposta le sue ripetizioni a <code>0</code>.</div>

Passando da una volta a più volte, **Ogni** parte da 1 giorno. I menu offrono sempre i valori che il promemoria ha già, anche se non sono nell'elenco:

- un promemoria scritto nel testo di una lista può scattare 37 volte, oppure ogni 48 ore;
- uno che scatta già più di 50 volte mantiene il suo numero;
- un intervallo che mescola le unità, come `1d12h`, appare nella sua unità più piccola, 36 ore: lascia **Ogni** e **Unità** come sono e resta `1d12h`.

### Promemoria passati

TTM non rimuove mai un promemoria da solo. Un promemoria con tutti gli avvisi **nel passato** resta sul suo task, come traccia. Non invia più niente e non conta tra i promemoria in attesa. Per impostarlo di nuovo, scegli una nuova data: finché non lo fai, Salva resta spento.

### Errori comuni

Molti vengono dalla finestra della data nel canale, dove scrivi la data, l'ora e il fuso. Nell'Activity li scegli da menu, quindi lì non si possono sbagliare.

| Messaggio | Che cosa correggere |
| :--- | :--- |
| *Promemoria non valido* | L'inizio deve essere almeno 5 minuti nel futuro. |
| *Un task completato non può avere un promemoria* | Togli prima la spunta al task, se è ancora da fare; oppure scegli un task che non è spuntato. |
| *La data non esiste* | Controlla insieme giorno, mese e anno (per esempio 31 febbraio). |
| *Ora non valida* | Usa il formato a 24 ore `HH:mm`, per esempio `15:30`. |
| *Oltre il piano* o *Oltre il consentito* | Qui i promemoria ricorrenti non sono disponibili: con il piano Free, o spenti in `/config app`. Un promemoria che era già ricorrente può mantenere il numero di volte in cui arriva o diminuirlo. Lo vedi se il piano o l'impostazione sono cambiati mentre la form era aperta: riapri le ripetizioni. |
| *Fuso orario non valido* | Il nome non corrisponde a un fuso ufficiale: copialo dalla mappa dei fusi orari. |

Un promemoria non è arrivato, o è andato storto qualcos'altro? Vedi le [FAQ](/docs/troubleshooting/#reminders).
