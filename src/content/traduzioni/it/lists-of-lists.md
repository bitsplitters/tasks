---
title: Lista di liste
description: "Un messaggio che raccoglie liste di task del server, anche di altri canali, con quanto è fatto in ognuna."
fonte: 6f4fe16893bc
---

Una squadra con tante liste le perde di vista: ognuna vive nel suo canale e nessuno vede il quadro intero. Una **lista di liste** è un messaggio che le raccoglie, da sole o in gruppi, con quanto è fatto in ognuna. Ogni riga ti porta alla sua lista con un click.

È una funzione Premium: vedi [Premium](#premium) in fondo.

## Creane una

Lancia `/crea-lista` e imposta la sua opzione **`tipo`** su **Lista di liste**. La form si apre subito, con tre campi:

- **Titolo** — fino a 90 caratteri, come per una lista di task.
- **La lista di liste** — le liste che mostra, in ordine. All'inizio è vuoto.
- **Liste non usate** — le liste di task del server che non ci sono ancora. Prima quelle del canale, poi le altre, dalla modificata più di recente. Una lista di un altro canale ha il nome del canale dopo il titolo.

Sposta le righe che vuoi da **Liste non usate** a **La lista di liste**, poi invia: la lista di liste compare nel canale. **Liste non usate** non si salva mai: serve solo a prendere le righe.

## Come si scrivono le righe

- **Una lista** si legge `- [Backend](📋4)`. Il numero dopo 📋 è il numero della lista nel server. Il testo fra parentesi quadre serve solo a te per leggere: al salvataggio TTM scrive il titolo vero.
- **Una lista dal suo link.** Incolla il link del messaggio di una lista: tasto destro sul messaggio, poi *Copia link del messaggio*. Funziona da solo o dentro un link markdown, con o senza `- ` davanti.
- **Un gruppo** è una riga senza link, con o senza `- ` davanti, fino a 90 caratteri. Le liste rientrate sotto di lui ne fanno parte.
- **Il rientro** è uno spazio o una tabulazione a inizio riga, come per i [subtask](/docs/writing-a-list/#tasks-and-subtasks).
- **Le righe vuote** si saltano.

```
Sprint 12
  - [Backend](📋4)
  - [Frontend](📋5)
- [Idee](📋7)
```

Qui **Sprint 12** è un gruppo con due liste e **Idee** è una lista da sola. Quando il server ha più liste di quante ne stiano in **Liste non usate**, la sua ultima riga dice quante ne mancano: aggiungile col loro link. La stessa lista può stare in più liste di liste.

### Quando non si salva

TTM non salva niente ed elenca ogni problema con la sua riga. Il messaggio ti restituisce il testo, con le righe sbagliate segnate, così non lo perdi:

- un gruppo senza liste sotto;
- un gruppo rientrato: i gruppi non stanno uno dentro l'altro;
- una lista rientrata senza un gruppo sopra;
- una riga che non è una lista di questo server, o che è una lista di liste;
- la stessa lista due volte;
- nessuna lista, o più di **40**;
- il nome di un gruppo più lungo di 90 caratteri;
- un messaggio troppo lungo anche coi titoli accorciati: vedi [Limiti noti](/docs/known-limits/#lists-of-lists).

## Cosa mostra il messaggio

Ogni riga è una lista: un'icona, poi il titolo, che ti porta al suo messaggio, anche in un altro canale. Un gruppo è il suo nome in grassetto, con le sue liste rientrate sotto. I titoli vengono sempre dalle liste: rinomina una lista e la lista di liste la segue, al disegno successivo.

L'icona dice quanto è fatto della lista:

| Fatto | Icona |
| :--- | :--- |
| Niente | <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> <span>casella vuota</span> |
| 10–20% | <img class="inline-ic" src="/icons/battery_10.png" alt="" /> <img class="inline-ic" src="/icons/battery_20.png" alt="" /> rosso |
| 30–40% | <img class="inline-ic" src="/icons/battery_30.png" alt="" /> <img class="inline-ic" src="/icons/battery_40.png" alt="" /> arancio |
| 50–70% | <img class="inline-ic" src="/icons/battery_50.png" alt="" /> <img class="inline-ic" src="/icons/battery_60.png" alt="" /> <img class="inline-ic" src="/icons/battery_70.png" alt="" /> giallo |
| 80–90% | <img class="inline-ic" src="/icons/battery_80.png" alt="" /> <img class="inline-ic" src="/icons/battery_90.png" alt="" /> verde |
| Tutto | <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" /> <span>casella spuntata</span> |

L'icona arrotonda per difetto: una lista al 99% mostra il 90% e una lista con almeno un task fatto mostra almeno il 10%. Un gruppo somma i task delle sue liste, quindi la sua casella è spuntata solo quando sono tutte complete.

La barra in fondo conta i task fatti di tutte le liste sul loro totale. L'ultima riga dice quando il messaggio è stato disegnato, come *Aggiornata 5 minuti fa*.

## Non si aggiorna da sola

Nel canale, una lista di liste mostra le liste com'erano quando è stata disegnata. Una lista spuntata, rinominata o eliminata dopo compare com'era finché qualcuno non preme **Aggiorna**. Ridisegnare ogni lista di liste a ogni modifica consumerebbe richieste che Discord limita per tutto il bot, su tutti i suoi server.

Il messaggio si ridisegna anche quando nasce, quando qualcuno salva **Modifica** e con **Rigenera** in `/config lists`. Una lista eliminata perde la sua riga; un gruppo rimasto senza liste sparisce.

## I pulsanti

- **Modifica** <img class="inline-ic" src="/icons/edit.png" alt="" /> — il titolo e le liste, nella stessa form della creazione, con le righe che contiene adesso.
- **Aggiorna** <img class="inline-ic" src="/icons/refresh.png" alt="" /> — ridisegna il messaggio con le liste come sono adesso, titoli e avanzamento. Non cambia niente, quindi lo può premere chiunque veda il messaggio.
- **Altro** <img class="inline-ic" src="/icons/other.png" alt="" /> — la Guida e le novità, poi **Sblocca lista di liste** ed **Elimina lista di liste** quando servono.

### Modifica e il blocco

Mentre qualcuno ha aperta la form di **Modifica**, **Modifica** è spento per gli altri, come sotto una lista di task. **Aggiorna** e **Altro** restano accesi. Se la form si è chiusa senza salvare, chiunque può riaccendere **Modifica** con **Sblocca lista di liste**, in **Altro**.

Se nel frattempo la lista di liste è cambiata, TTM non salva la tua form: il messaggio mostra la lista di liste com'è adesso. Riapri **Modifica** e rifai le tue modifiche da lì.

Chi può modificare una lista di task nel canale può modificare anche una lista di liste, secondo i [permessi](/docs/configuration/#sync-permissions) del server.

### Elimina

**Elimina lista di liste**, in **Altro**, chiede una conferma, poi toglie il messaggio e la lista di liste. Serve *Gestisci messaggi*, come per una lista di task. Le liste che contiene restano come sono, nei loro canali.

Eliminare il messaggio a mano non è la stessa cosa: la lista di liste resta in TTM. [`/config lists`](/docs/config-lists/) può riportarla con **Rigenera**, oppure eliminarla.

## In /config lists

Le liste di liste vengono prima in `/config lists`, per titolo, con **📋 lista di liste** accanto al canale. **Rigenera** ripubblica il messaggio in fondo al suo canale, disegnato da TTM, poi toglie quello vecchio se c'è ancora. **Elimina** funziona come per una lista di task, da sola o con altre. Una lista di liste non si sigilla, quindi il suo pulsante salta **Sigilla**.

## Se il database non è raggiungibile

TTM rifiuta di creare, modificare o aggiornare una lista di liste e dice perché: la lista di liste e l'avanzamento delle sue liste stanno nel database. Riprova fra qualche minuto. Il messaggio resta nel canale com'era.

## Premium

TTM è **completamente sbloccato durante la beta**, quindi questo non vale ancora. Dopo la beta, col piano Free, non puoi creare né modificare una lista di liste. Quelle che hai restano: puoi ancora guardarle, seguire i loro link, aggiornarle ed eliminarle.

Una lista di liste non occupa un posto del tuo piano. Mostrare una lista non conta come lavorarci: vedi [Come funzionano i tre posti](/docs/premium/#how-the-three-places-work).

## Dove andare dopo

- [`/config lists`](/docs/config-lists/) — riporta una lista di liste il cui messaggio è stato eliminato.
- [Limiti noti](/docs/known-limits/#lists-of-lists) — 40 liste al massimo, coi titoli accorciati perché ci stiano.
