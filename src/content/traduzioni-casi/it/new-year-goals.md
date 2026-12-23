---
title: Porta i tuoi obiettivi di Capodanno oltre gennaio
seoTitle: Bot Discord per i buoni propositi dell'anno nuovo
name: Obiettivi di Capodanno
description: "Quattro amici scrivono i loro obiettivi 2027 in una sola lista sul loro server: ognuno prende i suoi, ogni domenica dell'anno un promemoria li chiama a fare il punto e un obiettivo raggiunto si pubblica da solo in #traguardi."
highlights: "Una lista importata da un file, obiettivi presi e assegnati, un tag per unirsi a un obiettivo, un obiettivo aggiunto da un messaggio, promemoria ogni giorno e ogni domenica, un webhook per i traguardi."
result: "Quattro amici fanno il punto sui loro obiettivi ogni domenica dell'anno."
intro: |
  Mia, Noah, Priya e Theo sono amici dai tempi della scuola e **Night Owls** è il loro server: ci giocano quasi ogni sera. Ogni gennaio giurano che questo è l'anno giusto, poi a febbraio nessuno ricorda cosa ha giurato. Stavolta Mia mette gli obiettivi dove già parlano, con un ping ogni domenica sera. Parte dalla lista di questa pagina, che puoi <a href="/templates/i-nostri-obiettivi-2027.txt" download>scaricare</a> e importare anche tu. È la settimana da lunedì 28 dicembre 2026 a domenica 3 gennaio 2027.
order: 7
weekOf: 2026-12-28
team:
  guild: Night Owls
  zone: America/Los_Angeles
  people:
    - { id: "11879044175621001", name: Mia, username: mia.owl, color: "#eb459e", about: "Ha aperto il server. Porta la lista." }
    - { id: "11879044175621002", name: Noah, username: noah.plays, color: "#3ba55c", about: "Trova sempre i voli più economici. Vuole imparare la chitarra." }
    - { id: "11879044175621003", name: Priya, username: priya.moves, color: "#f0b232", about: "Quest'anno vuole muoversi di più." }
    - { id: "11879044175621004", name: Theo, username: theo.builds, color: "#5865f2", about: "Ha una libreria montata a metà da marzo." }
  roles:
    - { id: "11879044175622001", name: Owls, about: "Tutti e quattro.", members: ["11879044175621001", "11879044175621002", "11879044175621003", "11879044175621004"] }
  channels:
    - { id: "11879044175623001", name: obiettivi, about: "Dove vive la lista e dove ne parlano." }
    - { id: "11879044175623002", name: traguardi, about: "Dove un obiettivo raggiunto si pubblica da solo." }
list:
  title: I nostri obiettivi 2027
  channel: "11879044175623001"
  at: 2027-01-01T12:00
  spaced: true
  look: |
    Ogni area è un gruppo, con una riga vuota intorno. Il punto della domenica chiude il modello. Dopo viene l'obiettivo di Theo, aggiunto dal suo messaggio. «Disdire gli abbonamenti che nessuno usa» è fatto e sbiadito, con **Traguardi** nella riga sopra: il webhook che l'ha pubblicato in #traguardi. La chitarra e il punto della domenica mostrano i loro promemoria e ogni quanto tornano: ogni giorno, 30 volte; ogni 7 giorni, 50 volte. «Leggere un libro al mese» è di Mia e finisce con i due amici che si sono uniti.
  text: |
    - [] Salute
     - [] <@11879044175621003>: Muoversi 30 minuti, tre volte a settimana
     - [] Bere più acqua, meno bibite
     - [] <@11879044175621004>: A letto prima di mezzanotte nei giorni feriali
    - [] Imparare
     - [] <@11879044175621001>: Leggere un libro al mese <@11879044175621004> <@11879044175621003>
     - [] <t:1798858800> [0m,1d,29] <@11879044175621002>: Chitarra, 20 minuti al giorno
    - [] Soldi
     - [] Mettere da parte qualcosa ogni mese
     - [X] {{wb=Traguardi}} <@11879044175621002>: Disdire gli abbonamenti che nessuno usa
    - [] Insieme
     - [] Una serata di giochi ogni mese
     - [] <@11879044175621002>: Organizzare un viaggio col gruppo
     - [] Vedersi di persona almeno una volta
    - [] <t:1799035200> [0m,7d,49] <@&11879044175622001>: Il punto della domenica: cosa è andato avanti questa settimana?
    - [] {{wb=Traguardi}} <@11879044175621004>: Finire la libreria che ho iniziato a marzo. Stavolta niente scuse. ([link](https://discord.com/channels/1187904417562000000/11879044175623001/1187904417562399001))
webhooks:
  - name: Traguardi
    service: discord
    trigger: completion
    method: POST
    url: https://discord.com/api/webhooks/<id>/<token>
    headers: "Content-Type: application/json"
    body: |
      {"content": "🎉 **Obiettivo raggiunto!**\n{{task}}", "allowed_mentions": {"parse": []}}
    postsAs: { name: Traguardi, channel: "11879044175623002", color: "#f0b232" }
    setup: |
      Mia apre le impostazioni di #traguardi, poi *Integrazioni → Webhook → Nuovo webhook*. Lo chiama Traguardi e preme **Copia URL del webhook**: è l'URL qui sopra. L'URL è una password del canale: chiunque lo abbia può postarci, quindi lo incolla solo in `/config webhook`.

      `{{task}}` è l'obiettivo con il suo proprietario davanti, così il messaggio dice di chi è il traguardo. `allowed_mentions` con un `parse` vuoto significa che il messaggio non avvisa nessuno: il nome si vede e i telefoni restano in silenzio. L'evento è solo il completamento: togliere la spunta a un obiettivo per errore non pubblica nulla.
settings:
  - setting: Spazi tra i gruppi
    choice: Attivo
    why: "Ogni area è un gruppo: una riga vuota mostra dove finisce Salute e dove inizia Imparare."
  - setting: Task e liste completati in secondo piano
    choice: Attivo
    why: "Un obiettivo raggiunto sbiadisce e quello ancora aperto risalta. Su una lista che dura un anno, è quasi tutto ciò che guardano."
  - setting: Promemoria ricorrenti
    choice: Ricorrenti attivati
    why: "Il punto della domenica torna ogni domenica, la chitarra ogni sera. Con l'impostazione disattivata, ogni promemoria scatta una volta sola."
    premium: true
  - setting: Tracciamento cronologia
    choice: Accanto a ogni lista
    why: "Il thread della lista tiene una riga per ogni obiettivo preso, cambiato o raggiunto, con chi l'ha fatto e quando. A dicembre è il diario del loro anno."
week:
  - at: 2026-12-28T21:00
    text: "Mia scarica la lista di questa pagina e lancia `/crea-lista` in #obiettivi, con il file nell'opzione **file**. TTM crea «I nostri obiettivi 2027»: quattro aree con i loro obiettivi e un punto della domenica, ancora senza proprietari. Poi crea il webhook **Traguardi** con `/config webhook` per #traguardi. Infine scrive sotto la lista: «Prendetevi i vostri e aggiungete quelli che mancano.»"
  - at: 2026-12-28T21:20
    text: "Priya **prende** «Muoversi 30 minuti, tre volte a settimana»: preme **Proprietario** finché diventa blu, poi sceglie l'obiettivo senza scegliere nessuno. Il canale dice che l'ha preso lei e non menziona nessuno: lo sa già."
    card: { kind: notice, type: claimed, by: "11879044175621003", task: "1.1" }
  - at: 2026-12-29T22:30
    text: "Theo scrive il suo obiettivo in #obiettivi: «Finire la libreria che ho iniziato a marzo. Stavolta niente scuse.» Apre **App** sul suo messaggio e sceglie **Aggiungi a una lista** <img class=\"inline-ic\" src=\"/icons/task.png\" alt=\"\" />: il messaggio diventa l'ultimo task della lista, con un link per tornarci. Lo prende con **Proprietario** e lo collega a Traguardi con **Webhook** <img class=\"inline-ic\" src=\"/icons/api.png\" alt=\"\" />."
  - at: 2026-12-29T22:45
    text: "Mia prende «Leggere un libro al mese»: i libri li sceglie lei. Theo e Priya vogliono partecipare e **si taggano**: **Tag** blu, poi l'obiettivo, senza scegliere nessuno. Ogni click aggiunge solo chi lo fa. L'obiettivo resta di Mia: i tag dicono chi partecipa, non chi lo spunta."
  - at: 2026-12-30T20:00
    text: "Noah trova sempre i voli più economici, quindi Mia gli **assegna** «Organizzare un viaggio col gruppo»: lo sceglie nel menu sotto **Proprietario**, poi sceglie l'obiettivo. La notifica lo menziona, così Discord lo avvisa."
    card: { kind: notice, type: assigned, by: "11879044175621001", task: "4.2" }
  - at: 2026-12-31T23:20
    text: "Notte di San Silvestro, in chiamata vocale. Mia apre la lista con **Activity** <img class=\"inline-ic\" src=\"/icons/activity.png\" alt=\"\" /> e gli altri entrano con **Entra nell'Activity**. Noah prende «Disdire gli abbonamenti che nessuno usa» e lo collega a Traguardi. Con **Contenuto** trasforma «Imparare qualcosa di nuovo, 20 minuti al giorno» in «Chitarra, 20 minuti al giorno» e gli dà un **Promemoria** ogni sera alle 19 dal 1° gennaio, 30 volte: salvandolo ne diventa il proprietario. Theo prende «A letto prima di mezzanotte nei giorni feriali». Il server si chiama Night Owls, cioè nottambuli: nessuno gli crede."
  - at: 2026-12-31T23:45
    text: "Mia dà il punto della domenica a @Owls, con un promemoria la domenica alle 20, ogni 7 giorni, 50 volte: l'ultimo arriva il 12 dicembre. A mezzanotte escono dall'Activity. La lista torna in #obiettivi con un riepilogo di ciò che hanno cambiato e il suo thread registra ogni modifica con chi l'ha fatta."
  - at: 2027-01-01T11:00
    text: "Capodanno. Noah disdice tre servizi di streaming che nessuno guardava e spunta «Disdire gli abbonamenti che nessuno usa». Traguardi lo pubblica in #traguardi, con il nome del webhook."
    card: { kind: webhook, webhook: Traguardi, task: "3.2", by: "11879044175621002" }
  - at: 2027-01-01T19:00
    text: "Il primo promemoria della chitarra arriva a Noah in messaggio diretto. Torna ogni sera, fino al 30 gennaio."
    card: { kind: reminder, task: "2.2" }
  - at: 2027-01-03T20:00
    text: "Il primo punto della domenica arriva in #obiettivi, come risposta alla lista. Menziona @Owls, quindi li avvisa tutti e quattro. Sotto, ognuno dice cosa è andato avanti questa settimana. La domenica dopo torna da solo."
    card: { kind: reminder, task: "5" }
fonte: b47bc4179339
---

## La prossima volta

Il 31 dicembre 2027 i quattro si ritrovano nell'Activity e ripercorrono l'anno. Poi Mia preme **Download** <img class="inline-ic" src="/icons/download.png" alt="" /> in **Altro** <img class="inline-ic" src="/icons/other.png" alt="" />: il file conserva gli obiettivi, i proprietari, le spunte e i promemoria. Con **Sigilla** <img class="inline-ic" src="/icons/seal.png" alt="" /> la lista resta in #obiettivi come ricordo del 2027, senza pulsanti: i suoi promemoria si fermano e il suo posto si libera. Una lista sigillata non si può scaricare, quindi prima viene il file. Vedi [Sigilla](/docs/list-actions/#seal).

Per il 2028 Mia importa il file con `/crea-lista`. Una spunta resta una spunta e un promemoria con la data passata torna senza scattare: nel file cambia `[X]` in `[]` e dà una nuova data al punto della domenica con **Promemoria**. Vedi [Riusare una lista ovunque](/docs/tips/#reuse-a-list-anywhere).

## Cosa TTM non fa qui

TTM non conta le serie di giorni di fila e non disegna grafici. Il promemoria della chitarra arriva ogni sera, che Noah abbia suonato o no. Nulla registra le sere in cui l'ha fatto. Un obiettivo è aperto o raggiunto e il thread della lista dice chi ha fatto cosa e quando. Per le serie e i grafici ci sono le app per le abitudini: TTM tiene gli obiettivi dove gli amici già parlano.

## Domande

### Possiamo partire dalla lista di Mia?

Sì: <a href="/templates/i-nostri-obiettivi-2027.txt" download>scaricala</a>, poi lancia `/crea-lista` nel canale dove la vuoi, con il file nell'opzione **file**. Contiene solo gli obiettivi: niente proprietari, promemoria o webhook, che appartengono alle persone e ai webhook di Night Owls. È un file di testo: cambia gli obiettivi prima di importarlo, oppure dopo con **Aggiornamento in blocco** <img class="inline-ic" src="/icons/edit.png" alt="" />. Vedi [Riusare una lista ovunque](/docs/tips/#reuse-a-list-anywhere).

### Perché Noah non preme Fatto dopo aver suonato?

Su un promemoria ripetuto il messaggio diretto ha solo **Fatto** e Fatto completa il task: la serie si ferma. La chitarra è un obiettivo per tutto gennaio, quindi dopo aver suonato Noah lascia il messaggio com'è e il promemoria torna la sera dopo. Premerà Fatto il 30 gennaio. Vedi [Fatto e Rimanda: le eccezioni](/docs/reminders/#done-and-snooze-the-exceptions).

### Perché il punto della domenica avvisa tutti e la chitarra solo Noah?

Un promemoria va al proprietario del suo task. Il punto della domenica è di @Owls, quindi è un messaggio in #obiettivi che menziona il ruolo e avvisa chiunque ne faccia parte. La chitarra è di Noah, quindi gli arriva in messaggio diretto. I promemoria ripetuti sono una funzione [Premium](/premium/), sbloccata per tutti i server durante la Beta. Vedi [Promemoria ripetuti](/docs/reminders/#repeating-reminders).

### Priya può spuntare «Leggere un libro al mese»?

No: un tag dice chi partecipa, non chi può spuntare. L'obiettivo è di Mia e lo spunta lei a dicembre. Per condividere un obiettivo, daglielo a più persone con **Proprietario**: TTM crea un ruolo per loro e lo rende proprietario. Un proprietario di più persone è una funzione [Premium](/premium/), sbloccata per tutti i server durante la Beta. Vedi [Proprietari e tag](/docs/owners-and-tags/).
