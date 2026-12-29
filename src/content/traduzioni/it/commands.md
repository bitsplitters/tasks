---
title: Riferimento dei comandi
description: Tutti gli slash command in un posto solo, con la pagina che li spiega. Gran parte di TTM si trova nei pulsanti, non nei comandi.
fonte: 044fbb6f566a
---

TTM tiene i comandi al minimo: una volta creata una lista, fai tutto con pulsanti e menu. Per eseguire un comando, scrivi `/` nella casella dei messaggi e sceglilo. Puoi anche aprire il **Launcher delle app** nella barra dei messaggi e scegliere **Team Tasks Manager** sotto *App in questo server*.

Se il tuo Discord è in un'altra lingua, alcuni nomi sono tradotti: vedi [Nomi dei comandi nella tua lingua](#command-names-in-your-language) in fondo.

| Comando | A cosa serve | Dove è spiegato |
| :--- | :--- | :--- |
| `/crea-lista` | Crea una lista o una lista di liste, o ricostruisce una lista da un file | [Crea la tua prima lista](/docs/getting-started/#2-create-your-first-list); le sue opzioni [qui sotto](#create-list) |
| `/config` | I tre comandi per chi si occupa di TTM nel server | [/config](/docs/config/) |
| `/config app` | Le impostazioni del server: notifiche, cronologia, suggerimenti, promemoria, fuso orario, permessi | [/config app](/docs/configuration/) |
| `/config lists` | Tutte le liste del server: rigenerarne, sigillarne o eliminarne più d'una insieme | [/config lists](/docs/config-lists/) |
| `/config webhook` | Crea, visualizza, modifica o elimina un webhook | [/config webhook](/docs/config-webhook/) |
| `/my timezone` | Il tuo fuso orario, uguale in ogni server | [/my timezone](/docs/my-timezone/) |
| `/beta` | Che cosa significa la beta per il tuo server | [Come funziona la beta](/docs/beta/) |
| `/help` | Il tuo punto di partenza dentro Discord | [Qui sotto](#help) |
| `/invite` | Una scheda per aggiungere TTM a un altro server | [Qui sotto](#invite) |
| `/news` | Le ultime novità su TTM | [Qui sotto](#news) |
| **Aggiungi a una lista** | Nel menu di un messaggio: il messaggio diventa un task di una lista | [Dal messaggio al task](/docs/from-a-message/) |
| **Crea nuova lista da messaggio** | Nel menu di un messaggio: il messaggio diventa una lista nuova | [Dal messaggio al task](/docs/from-a-message/) |

## `/crea-lista`

Per creare una lista da zero, vedi [Crea la tua prima lista](/docs/getting-started/#2-create-your-first-list). Questa sezione parla delle due opzioni del comando, che puoi omettere: **`tipo`** e **`file`**.

**`tipo`** sceglie cosa creare: **Lista di task**, quella solita, oppure **Lista di liste**, un messaggio che raccoglie le liste del server. Vedi [Lista di liste nel canale](/docs/lists-of-lists/). Una lista di liste non può venire da un file, quindi TTM rifiuta **Lista di liste** insieme a `file`.

Con **`file`**, allega il file `.txt` che ti dà il **Download** di una lista. Ha il nome della lista e può arrivare da un altro server. TTM ricostruisce allora la lista dal file invece di aprire la form di creazione.

La lista torna con i suoi task e il loro stato, i proprietari, i tag, i promemoria e i webhook. Come ogni lista nuova, richiede un posto libero nel tuo piano (vedi [Come funzionano i tre posti](/docs/premium/#how-the-three-places-work)).

→ Vedi [Riusa una lista ovunque](/docs/tips/#reuse-a-list-anywhere).

## `/help`

<picture class="screen-steps" data-schermata="command-help">
  <img alt="Il pannello di /help, che vedi solo tu, sulla Home: il titolo TEAM TASKS MANAGER, un invito a dare un boost al tuo team, poi Per iniziare, Configurazione, Premium e Chi siamo, ognuno con la sua icona blu e una riga. In fondo l'ultima novità, 2.8.0 — Ricorda un task con un trillo: Letta sopra il titolo, la prima frase sotto e accanto il pulsante News grigio. Sotto il pannello i cinque pulsanti con le icone: Home è spento, perché è la schermata in vista." />
</picture>

Questo comando è il tuo punto di partenza dentro Discord. Apre un pannello con cinque pulsanti:

|  | Pulsante | Che cosa fa |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/home.png" alt="" /> | **Home** | Una panoramica dell'app. |
| <img class="inline-ic" src="/icons/start.png" alt="" /> | **Per iniziare** | Una guida rapida, con un link a questa documentazione. |
| <img class="inline-ic" src="/icons/config.png" alt="" /> | **Configurazione** | A che cosa servono `/config app`, `/config lists` e `/config webhook`. |
| <img class="inline-ic" src="/icons/premium.png" alt="" /> | **Premium** | Come sarà il piano a pagamento quando la beta finirà, compresi i limiti del piano Free. |
| <img class="inline-ic" src="/icons/aboutus.png" alt="" /> | **Chi siamo** | Chi costruisce TTM. |

Nella Home, in fondo, la voce **News** mostra l'ultima novità, con il titolo e la prima frase, quando ce n'è una. Sopra, una riga dice se **tu** l'hai letta (*Da leggere* o *Letta*); **News** è blu e animata finché non la leggi, grigia con l'icona ferma dopo. È lo stesso blocco di [Altro](/docs/the-task-list/#whats-inside-more). Premila per aprirla come con [`/news`](#news).

## `/invite`

Mostra una scheda per aggiungere Team Tasks Manager a un altro server: la stessa presentazione della sua pagina nella App Directory (che cosa fa, come iniziare), il pulsante **Aggiungi a Discord**, la guida e il server di supporto.

**Aggiungi a Discord** apre la pagina di autorizzazione di Discord per il bot, con gli stessi permessi di https://tasks.bitsplitters.app/invite.

La scheda è visibile a tutti nel canale, così puoi eseguire il comando dove possono vederla le persone che configureranno l'altro server. Non legge nulla dal server e non richiede permessi.

## `/news`

<picture class="screen-steps" data-schermata="command-news">
  <img alt="Il messaggio di /news, che vedi solo tu, con la novità della 2.8.0: l'immagine della versione, il titolo 2.8.0 — Ricorda un task con un trillo, la data sotto, 1 dicembre 2026, poi il testo in brevi sezioni. Sotto il testo i pulsanti Server Discord e Note di rilascio, con la freccia dei link che portano fuori da Discord. Sotto il messaggio, Precedente e Successiva." />
</picture>

Le ultime novità su Team Tasks Manager, nella tua lingua: che cosa c'è di nuovo nel bot e come usarlo. Le novità si aprono in un messaggio che vedi solo tu, con la data sotto il titolo. Puoi aprirle anche da **Altro → News**, sotto una lista, e dal fondo della Home di `/help`.

Sotto il testo, **Server Discord** apre il nostro server di supporto e **Note di rilascio** apre quella versione nella pagina [Note di rilascio](/docs/release-notes/). Quando ci sono novità più vecchie o più recenti, i pulsanti **Precedente** e **Successiva** ti ci portano.

Tornando indietro trovi ogni versione dalla prima, la 1.0.0, ciascuna con il giorno in cui è uscita. Funziona solo nei server e non richiede permessi.

## Da un messaggio

Due comandi non si scrivono: stanno nel menu di un messaggio. Clicca con il tasto destro su un messaggio, o tienilo premuto sul telefono, poi apri **App**:

- **Aggiungi a una lista** — il messaggio diventa un task in fondo a una lista del canale, con un link per tornare al messaggio.
- **Crea nuova lista da messaggio** — il messaggio riempie la form di creazione di `/crea-lista`, un task per riga.

→ Vedi [Dal messaggio al task](/docs/from-a-message/).

## Nomi dei comandi nella tua lingua

Discord mostra ogni comando nella lingua della tua app Discord e in inglese per una lingua in cui TTM non è tradotto. `/config app`, `/config lists`, `/config webhook` (con la sua opzione `webhook`), `/my timezone`, `/beta`, `/help`, `/invite` e `/news` hanno lo stesso nome ovunque.

| Lingua | `/create-list` | le sue opzioni | opzioni di `/config webhook` |
| :--- | :--- | :--- | :--- |
| Inglese e qualsiasi altra lingua | `/create-list` | `type` · `file` | `action` · `trigger` |
| Italiano | `/crea-lista` | `tipo` · `file` | `azione` · `evento` |
| Español | `/crear-lista` | `tipo` · `archivo` | `acción` · `evento` |
| Português (Brasil) | `/criar-lista` | `tipo` · `arquivo` | `ação` · `evento` |
| Français | `/creer-liste` | `type` · `fichier` | `action` · `événement` |
| Deutsch | `/liste-erstellen` | `typ` · `datei` | `aktion` · `ereignis` |
| 日本語 | `/リスト作成` | `種類` · `ファイル` | `操作` · `トリガー` |

Anche le scelte dentro le opzioni (lista di task, lista di liste; visualizza, crea, modifica, elimina; completamento, riapertura) compaiono nella tua lingua.

Anche i due comandi nel menu di un messaggio sono tradotti:

| Lingua | Aggiungi a una lista | Crea nuova lista da messaggio |
| :--- | :--- | :--- |
| Inglese e qualsiasi altra lingua | **Add to a list** | **New list from message** |
| Italiano | **Aggiungi a una lista** | **Crea nuova lista da messaggio** |
| Español | **Añadir a una lista** | **Crear lista desde mensaje** |
| Português (Brasil) | **Adicionar a uma lista** | **Criar lista da mensagem** |
| Français | **Ajouter à une liste** | **Créer une liste du message** |
| Deutsch | **Zu einer Liste hinzufügen** | **Neue Liste aus Nachricht** |
| 日本語 | **リストに追加** | **メッセージから新しいリスト** |

## Limiti e casi particolari

### File che TTM rifiuta

TTM rifiuta subito un file che non sia un `.txt` o che pesi più di **64 KB**. Negli altri casi TTM legge il file. Se trova un errore, TTM non crea niente ed elenca tutti i problemi in un solo messaggio, ognuno con la sua riga o il suo task:

- **Il formato** — il file non è testo UTF-8 o non inizia con `#!ttm/1`. Il titolo manca.

  Una riga non è un task, oppure un promemoria è scritto in mesi (`M`) o scritto male. Un webhook è collegato a un task senza testo, la lista inizia con un subtask o non ci sono task.
- **La dimensione** — la lista è troppo lunga per un messaggio o ha più task di quanti ne possa contenere una lista o ne consenta il tuo piano.
- **I promemoria** — un promemoria non ha un proprietario, non ha una data e ha una distanza pari a zero, oppure si ripete più volte di quanto consenta il tuo piano. Un promemoria ricorrente viene rifiutato dove non se ne possono creare di nuovi (vedi [Promemoria](/docs/reminders/#repeating-reminders-and-the-plan)). Ci sarebbero troppi promemoria in attesa nello stesso momento.
- **Questo server** — un ruolo, un canale o un webhook del file non esiste qui oppure un utente del file non è un membro.

I promemoria i cui avvisi sono tutti nel passato non sono un problema: tornano sui loro task e non inviano più nulla.

### La riga delle news non lette

Quando ci sono novità che nessuno nel tuo server ha ancora letto, l'ultima riga dei pannelli del bot lo dice, al posto del solito piè di pagina: in `/help` (tranne la Home), nella Guida, in `/config app` e nella spiegazione che mostra `/crea-lista`. **Altro** e la Home di `/help` non hanno la riga: la novità è già lì, con il tuo *Da leggere* o *Letta*.

Appena qualcuno nel server apre `/news`, la riga sparisce per tutti. Un server che aggiunge TTM dopo una novità non ottiene la riga: la novità è in `/news`.
