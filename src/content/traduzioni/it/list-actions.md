---
title: Azioni sulla lista
description: Pulisci, Riapri tutti, Clona, Download, Sigilla ed Elimina — cosa fa ognuna all'intera lista e dove la trovi.
fonte: 184399e196eb
---

Queste azioni lavorano sull'**intera lista**, mai su un singolo task. Due esistono in entrambi i posti; le altre solo nel canale.

|  | Azione | Nel canale | Nell'Activity |
| :---: | :--- | :---: | :---: |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | [**Pulisci**](#clean) | sì | sì |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | [**Riapri tutti**](#reopen-all) | sì | sì |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | [**Clona**](#clone) | sì | — |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | [**Download**](#download) | sì | — |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | [**Sigilla**](#seal) | sì e in `/config lists` | solo da `/config lists` |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | [**Elimina**](#delete) | sì e in `/config lists` | solo da `/config lists` |

<div class="howto" id="how-to-do-it"><div class="howto-t">Come si fa</div><div class="howto-grid"><a class="howto-go is-channel" href="/docs/the-task-list/#row-1--acts-on-the-whole-list"><span class="howto-k"><img class="place-ic" src="/icons/posto-canale.svg" alt="" />Nel canale</span><span class="howto-d">La prima riga sotto la lista. In Altro ci sono Clona, Download, Sigilla ed Elimina.</span></a><a class="howto-go is-activity" href="/docs/activity-list/#the-first-row"><span class="howto-k"><img class="place-ic" src="/icons/activity.png" alt="" />Nell'Activity</span><span class="howto-d">Pulisci la lista e Riapri tutti, in alto nella lista.</span></a></div></div>

## Pulisci<img class="inline-ic" src="/icons/clean.png" alt="" />

<picture class="screen-steps" data-schermata="action-clean">
  <img alt="La lista con due task spuntati, 1 Prenotare i canali vocali e 2.1 Raccogliere le iscrizioni. Il puntatore è su Pulisci lista, il terzo pulsante sotto la lista. Poi la finestra di conferma, Pulisci la lista: Rimuovere i 2 task completati di Torneo del sabato?" />
</picture>

**Pulisci lista** rimuove ogni task completato, subtask compresi, e rinumera i task che restano. Un gruppo non completato resta, anche quando alcuni dei suoi subtask vengono rimossi.

Prima, una conferma ti dice quanti task saranno rimossi e che cosa si perde con loro. La rimozione è **definitiva**: riguarda anche i loro promemoria e tag, se ne hanno.

## Riapri tutti<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="action-reopen">
  <img alt="Tutti i task della lista sono spuntati e la barra verde è piena; Trasmettere la finale ha anche un promemoria. Il puntatore è su Riapri tutti, il quarto pulsante sotto la lista. Poi la domanda che vedi solo tu: Riaprire i 6 task completati di Torneo del sabato? Sotto ci sono tre pulsanti: Riapri; Nuova data, che sposta anche i promemoria; Annulla." />
</picture>

**Riapri tutti** riporta da fare ogni task completato. Testo, proprietari, tag e promemoria restano come sono.

Prima, il bot ti chiede di scegliere:

- **Riapri** — riapre subito ogni task.
- **Nuova data** — riapre e sposta i promemoria dei task che riapri. Il primo di quei promemoria in calendario si sposta alla data che scegli, almeno 5 minuti da adesso. Gli altri mantengono la stessa distanza da lui.

  I promemoria dei task ancora da fare restano come sono. Questa scelta compare solo quando un task che riapri ha un promemoria.
- **Annulla** — lascia la lista com'è.

## Clona<img class="inline-ic" src="/icons/clone.png" alt="" />

<picture class="screen-steps" data-schermata="action-clone">
  <img alt="Il puntatore su Clona, la prima delle Azioni nel pannello aperto da Altro. Poi il messaggio che vedi solo tu: Clonazione lista, col nome Torneo del sabato. Sotto Configurazione dice di scegliere il canale e di premere il pulsante con l'icona di Clona, poi riassume le scelte, una per riga: Canale, da scegliere; Spunte, non copiate, i task della copia sono tutti da fare; Promemoria, copiati, a partire dalla data che scegli dopo. Sotto, il menu chiede In quale canale vuoi ricreare questa lista? Infine tre pulsanti: quello che clona, spento finché non scegli un canale; la casella delle spunte, vuota; la campanella dei promemoria, accesa." />
</picture>

**Clona** copia la lista in un altro canale, come lista nuova. In un messaggio che solo tu puoi vedere, scegli:

- il canale: canali di testo e canali vocali;
- se la copia mantiene le spunte;
- se mantiene i promemoria.

Solo nel canale.

## Download<img class="inline-ic" src="/icons/download.png" alt="" />

<picture class="screen-steps" data-schermata="action-download">
  <img alt="Il puntatore su Download, il pulsante con la freccia in giù tra le Azioni. Poi il messaggio che vedi solo tu, col file Torneo del sabato.txt e l'anteprima delle prime righe. Il testo sotto dice che puoi reimportare la lista con /crea-lista." />
</picture>

**Download** ti dà un file `.txt` della lista, scritto come spiegato in [Modificare una lista a mano](/docs/writing-a-list/) e inviato **solo a te**. Il file mantiene i codici di Discord al posto dei nomi: vedi [I codici dietro i nomi](/docs/writing-a-list/#the-codes-behind-the-names).

Tienilo come backup, oppure ricostruisci la lista da lì con `/crea-lista`, anche su un altro server: vedi [Riusa una lista ovunque](/docs/tips/#reuse-a-list-anywhere).

Solo nel canale.

## Sigilla<img class="inline-ic" src="/icons/seal.png" alt="" />

<picture class="screen-steps" data-schermata="action-seal">
  <img alt="Il puntatore su Sigilla, il pulsante verde tra le Azioni. Poi la lista finita, con tutti i task spuntati, senza pulsanti né menu. In fondo c'è la scritta Lista sigillata." />
</picture>

**Sigilla** conserva nel canale una lista finita come resoconto, con la scritta *Lista sigillata*, senza pulsanti né menu. I suoi promemoria si fermano e libera un [posto del tuo piano](/docs/premium/#how-the-three-places-work). Cosa resta e cosa viene rimosso: [Sigilla](/docs/config-lists/#seal).

Sigillare non si può annullare e il bot ti chiede prima di confermare. Se pensi di riusare la lista, scaricala prima di sigillarla.

## Elimina<img class="inline-ic" src="/icons/delete.png" alt="" />

<picture class="screen-steps" data-schermata="action-delete">
  <img alt="Il puntatore su Elimina, il pulsante rosso, l'ultima delle Azioni. Poi la breve ricevuta che prende il posto della lista nel canale, col nome di Sam: ho eliminato la lista Torneo del sabato." />
</picture>

**Elimina** rimuove la lista **definitivamente**, con i suoi task, proprietari, tag e promemoria. Il messaggio viene rimosso e al suo posto compare nel canale una breve ricevuta.

Eliminare non si può annullare e il bot ti chiede prima di confermare.

<div class="callout"><div class="callout-t">Perché eliminare invece di rimuovere il messaggio?</div>Se elimini il messaggio a mano, i dati della lista restano e i suoi promemoria continuano ad arrivare. <strong>Elimina lista</strong> si porta via anche i promemoria. Se un messaggio non c'è già più, <a href="/docs/config-lists/"><code>/config lists</code></a> ti permette di fare pulizia, o di riportare la lista.</div>

## Limiti e casi particolari

### Pulisci e Riapri tutti: casi particolari

- Nel canale, se la configurazione del tuo server lo prevede, la notifica nel canale della lista o nel suo thread mostra i task rimossi: vedi [Modalità notifica](/docs/configuration/#notification-mode). Nell'Activity finiscono nel riepilogo alla fine della sessione.
- **Nessun task completato**: non c'è niente da rimuovere e il bot lo dice subito.
- **Ogni task completato**: Pulisci rifiuta, perché una lista non può essere vuota. Togli la spunta ad almeno un task, oppure elimina l'intera lista con [Elimina](#delete), nel canale.
- Se nessun task è completato, il bot dice che non c'è niente da riaprire.
- Riaprire fa partire i **webhook di riapertura** dei task che riapre e ignora i proprietari: chiunque può modificare la lista può riaprirla.

### Clona: casi particolari

- Una copia in un canale vocale ha la cronologia solo se il tuo server ha scelto un canale della cronologia: vedi [Canali vocali](/docs/known-limits/#voice-channels).
- Una copia riceve promemoria nuovi, quindi un promemoria ricorrente può essere rifiutato: vedi [Promemoria ricorrenti](/docs/reminders/#repeating-reminders-and-the-plan).
- La copia pubblica la propria notifica nel canale nuovo e può menzionare i proprietari dei suoi task: vedi [Quando una lista viene creata](/docs/configuration/#when-a-list-is-created). Il canale della lista originale riceve la solita notifica della copia, senza menzioni.
- Una copia è una lista nuova: le serve un posto libero e non può avere più task di quanti ne consente il tuo piano. Vedi [Cosa sblocca Premium](/docs/premium/).

### Download: la dimensione

Un messaggio di Discord è limitato a 2000 caratteri, quindi Download non pubblica mai la lista come testo: è sempre un file.

### Sigilla ed Elimina: i permessi

- Nel canale, da **Altro**, sigillare richiede *Gestire messaggi* sul canale. Da [`/config lists`](/docs/config-lists/) valgono i permessi di `/config` e un amministratore può sigillare anche una lista nell'Activity: prima torna nel canale.
- I permessi di Elimina sono gli stessi di [Sigilla](#seal).
- Da `/config lists`, eliminare una lista nell'Activity la rimuove anche per chi ci sta dentro.
