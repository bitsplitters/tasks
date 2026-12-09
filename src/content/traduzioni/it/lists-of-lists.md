---
title: Lista di liste
description: "Un messaggio che raccoglie liste di task del server, anche di altri canali, con quanto è fatto in ognuna."
fonte: 1bd5205f1833
---

Una squadra con tante liste le perde di vista: ognuna vive nel suo canale e nessuno vede il quadro intero. Una **lista di liste** è un messaggio che le raccoglie, da sole o in gruppi, con quanto è fatto in ognuna. Ogni riga ti porta alla sua lista con un click. Nell'[Activity](#in-the-activity) la disponi trascinando le righe.

È una funzione Premium: vedi [Premium](#premium) in fondo.

## Creane una

<picture class="screen-steps" data-schermata="lists-create">
  <img alt="Il campo del messaggio di Discord con /crea-lista e l'opzione tipo da riempire. Sopra, la descrizione dell'opzione, Cosa creare: una lista di task, quella di sempre, o una lista di liste, poi i suoi due valori, Lista di task e Lista di liste. Il puntatore è su Lista di liste. Poi, col comando inviato, la form Nuova lista di liste com'è appena aperta: Titolo vuoto, col suggerimento Per esempio: Progetto Alfa; le regole delle righe; il campo La lista di liste, vuoto; Liste non usate, che non si salva, con le liste del server. Prima le tre del canale, Torneo del sabato, Lega mensile e Premi e sponsor, poi Lista di prova e Bozza, con · #staff dopo il titolo. Ogni riga è una lista col suo numero dopo 📋, come - [Lega mensile](📋2)." />
</picture>

Lancia `/crea-lista` e imposta la sua opzione **`tipo`** su **Lista di liste**. La form si apre subito, con tre campi:

- **Titolo** — fino a 90 caratteri, come per una lista di task.
- **La lista di liste** — le liste che mostra, in ordine. All'inizio è vuoto.
- **Liste non usate** — le liste di task del server che non ci sono ancora. Prima quelle del canale, poi le altre, dalla modificata più di recente. Una lista di un altro canale ha il nome del canale dopo il titolo.

Sposta le righe che vuoi da **Liste non usate** a **La lista di liste**, poi invia: la lista di liste compare nel canale. **Liste non usate** non si salva mai: serve solo a prendere le righe.

Puoi crearne una anche nell'Activity, senza scrivere: vedi [Crearne una dalla home](#create-one-from-the-home).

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

<picture class="screen-steps" data-schermata="lists-message">
  <img alt="La lista di liste Eventi nel canale. Sotto il titolo, il gruppo Tornei in grassetto, con una batteria rossa. Le sue due liste sono rientrate sotto di lui: Torneo del sabato con la casella vuota e Lega mensile con una batteria arancio. Poi Premi e sponsor da sola, piccola e grigia, con la casella spuntata perché è completa. Ogni lista finisce con una piccola ↗. L'ultima riga dice Aggiornata 5 minuti fa. Sotto, la barra piena al 40% e quattro pulsanti blu: Activity, Modifica, Aggiorna e Altro." />
</picture>

Ogni riga è una lista: un'icona, il titolo, poi una piccola ↗ che ti porta al suo messaggio, anche in un altro canale. Un gruppo è il suo nome in grassetto, con le sue liste rientrate sotto. I titoli vengono sempre dalle liste: rinomina una lista e la lista di liste la segue, al disegno successivo.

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

Nell'Activity invece si aggiorna da sola: vedi [Lì si aggiorna da sola](#it-updates-by-itself-there).

Il messaggio si ridisegna anche quando nasce, quando qualcuno salva **Modifica** e con **Rigenera** in `/config lists`. Una lista eliminata perde la sua riga; un gruppo rimasto senza liste sparisce.

## I pulsanti

|  | Pulsante | Che cosa fa |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Apre la lista di liste nell'Activity, per disporla trascinando: vedi [Nell'Activity](#in-the-activity). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Modifica** | Il titolo e le liste, nella stessa form della creazione, con le righe che contiene adesso. |
| <img class="inline-ic" src="/icons/refresh.png" alt="" /> | **Aggiorna** | Ridisegna il messaggio con le liste come sono adesso, titoli e avanzamento. Non cambia niente, quindi lo può premere chiunque veda il messaggio. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **Altro** | La Guida e le novità, poi **Sblocca** ed **Elimina** quando servono. |

### Modifica e il blocco

Mentre qualcuno ha aperta la form di **Modifica**, **Modifica** e **Activity** sono spenti per gli altri, come sotto una lista di task. **Aggiorna** e **Altro** restano accesi. Se la form si è chiusa senza salvare, chiunque può riaccendere **Modifica** con **Sblocca**, in **Altro**.

Se nel frattempo la lista di liste è cambiata, TTM non salva la tua form: il messaggio mostra la lista di liste com'è adesso. Riapri **Modifica** e rifai le tue modifiche da lì.

Chi può modificare una lista di task nel canale può modificare anche una lista di liste, secondo i [permessi](/docs/configuration/#sync-permissions) del server.

### Elimina<img class="inline-ic" src="/icons/delete.png" alt="" />

**Elimina**, in **Altro**, chiede una conferma, poi toglie il messaggio e la lista di liste. Serve *Gestisci messaggi*, come per una lista di task. Le liste raccolte restano intatte nei loro canali.

Eliminare il messaggio a mano non è la stessa cosa: la lista di liste resta in TTM. [`/config lists`](/docs/config-lists/) può riportarla con **Rigenera**, oppure eliminarla.

## Nell'Activity

L'[Activity](/docs/activity/) è dove disponi una lista di liste senza scrivere: trascini le righe al loro posto. La apri lì per cambiarla; per leggerla basta il messaggio nel canale.

### Gli ingressi

- **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, sotto la lista di liste — l'Activity si apre direttamente sulla lista di liste, nell'editor se è libera.
- **La home del canale** — le liste di liste hanno una parte loro, **Liste di liste**, sopra le liste di task, per titolo, con la loro icona e i task fatti di tutte le loro liste. Toccane una per vederla, con sotto **Modifica** per cominciare a disporla. Una in modifica nel canale si vede, ma non si apre.
- **Entra nell'Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, sotto una lista di liste che qualcuno sta disponendo — entri e la vedi bloccata finché non ha finito.

L'Activity appartiene al canale da cui si apre: la sua home mostra solo le liste di quel canale. La lista di liste è il modo di vedere le liste di tutto il server da un canale solo. Vedi [Limiti noti](/docs/known-limits/#the-activity).

### Una persona alla volta

Chi apre una lista di liste libera da **Activity** sotto il suo messaggio, o preme **Modifica**, la prende: la pagina diventa l'editor. Gli altri vedono le sue righe in sola lettura, sempre aggiornate, con *In modifica: Marco* sotto.

Intanto il messaggio nel canale tiene le sue righe e i link, con sotto solo **Entra nell'Activity**; l'ultima riga dice *In modifica nell'Activity: Marco*.

Quando la lista di liste torna libera, **Modifica** si accende per tutti quelli che la guardano: il primo che lo preme la prende. Il turno finisce con **Salva** o **Annulla**, dopo 30 secondi senza tocchi (un avviso arriva a 20), oppure quando la connessione cade e non torna entro 30 secondi. Chi ha finito resta sulla lista di liste; **Home** <img class="inline-ic" src="/icons/home.png" alt="" /> riporta alla home.

Per questo blocco non c'è **Sblocca**: finisce da solo.

### Disporla

- **Il titolo** è il campo in alto, fino a 90 caratteri.
- **Trascina** una riga dalla sua maniglia, a sinistra, col mouse o col dito. Da tastiera, porta il fuoco sulla maniglia e usa ↑ e ↓. Una linea mostra dove cade, rientrata quando la lista entra in un gruppo. Un gruppo si porta dietro le sue liste. Una lista lasciata sotto il nome di un gruppo entra nel gruppo; in fondo a un gruppo, spostala verso sinistra per farla uscire.
- **Aggiungi** una lista da **Liste non usate**: a fianco delle righe su una finestra larga, oppure sul telefono in un foglio aperto dal pulsante con un foglio e un più, in basso accanto ad **Annulla**. Cerca per titolo o canale, poi trascina la lista al suo posto, oppure premi **+** per metterla in fondo.
- Il pulsante con una **cartella e un più**, accanto, aggiunge un gruppo e ne apre il nome. I due restano in vista in basso con **Annulla** e **Salva** mentre le righe scorrono.
- **×** toglie una riga. Una lista torna fra quelle non usate; un gruppo lascia le sue liste fuori dai gruppi.

Qui una riga non va mai a capo: su uno schermo stretto un titolo lungo finisce con «…», e la ↗ dopo resta in vista. Come nel canale, la ↗ ti porta al messaggio della lista, anche in un altro canale: Discord chiede conferma prima di uscire dall'Activity.

**Salva** resta spento se niente è cambiato o se una regola non torna. Le regole sono quelle di [Quando non si salva](#when-it-doesnt-save); un gruppo senza liste dice perché sulla sua riga. Quando salvi, TTM ridisegna il messaggio nel canale.

### Crearne una dalla home

**Nuova lista**, nella home del canale, chiede prima il **Tipo di lista**: **Lista di task** o **Lista di liste**. Per una lista di liste hai il titolo e lo stesso editor, vuoto, con le liste del server sotto. Premi **Crea**: la lista di liste nasce libera nel canale dell'Activity e la pagina passa a lei.

### Lì si aggiorna da sola

Mentre l'Activity è aperta, le righe seguono le loro liste: icone e titoli cambiano quando le liste vengono spuntate o rinominate, nell'editor, in sola lettura e nella home. L'ordine che hai scelto non cambia mai. Una lista eliminata nel frattempo esce dalle righe: la striscia in alto la nomina.

## In /config lists

Le liste di liste vengono prima in `/config lists`, per titolo, con **📋 lista di liste** accanto al canale. **Rigenera** ripubblica il messaggio in fondo al suo canale, disegnato da TTM, poi toglie quello vecchio se c'è ancora. **Elimina** funziona come per una lista di task, da sola o con altre. Una lista di liste non si sigilla, quindi il suo pulsante salta **Sigilla**.

## Se il database non è raggiungibile

TTM rifiuta di creare, modificare o aggiornare una lista di liste e dice perché: la lista di liste e l'avanzamento delle sue liste stanno nel database. Riprova fra qualche minuto. Il messaggio resta nel canale com'era.

Nell'Activity una lista di liste non si apre e non si può creare. Un editor già aperto resta com'è, senza aggiornamenti: non può salvare finché il database non torna.

## Premium

TTM è **completamente sbloccato durante la beta**, quindi questo non vale ancora. Dopo la beta, col piano Free, non puoi creare né modificare una lista di liste, né aprirla nell'Activity. Quelle che hai restano: puoi ancora guardarle, seguire i loro link, aggiornarle ed eliminarle.

Una lista di liste non occupa un posto del tuo piano. Mostrare una lista non conta come lavorarci: vedi [Come funzionano i tre posti](/docs/premium/#how-the-three-places-work).

## Dove andare dopo

- [`/config lists`](/docs/config-lists/) — riporta una lista di liste il cui messaggio è stato eliminato.
- [Limiti noti](/docs/known-limits/#lists-of-lists) — 40 liste al massimo, coi titoli accorciati perché ci stiano.
