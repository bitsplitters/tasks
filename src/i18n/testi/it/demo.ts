// I testi della demo in italiano: le stesse chiavi di src/i18n/testi/en/demo.ts.
export const fonte = '076360bfccf0';

export const testi = {
  // Cosa fanno i pulsanti, nei tooltip: la prima riga del canale
  'tooltip.activity': 'Apri la lista in una finestra dentro Discord e lavoraci insieme.',
  'tooltip.bulk': 'Modifica il titolo e tutti i task in una volta.',
  'tooltip.clean': 'Togli i task completati.',
  'tooltip.reopen': 'Riporta da fare tutti i task completati.',
  'tooltip.more': 'L\'ultima news e la guida a ogni pulsante, poi clona, scarica, sigilla o elimina la lista.',
  // La seconda riga e il pannello dell'Activity
  'tooltip.nudge': 'Ricorda il task al suo proprietario: un messaggio nel canale lo menziona, la lista non cambia.',
  'tooltip.content': 'Modifica o elimina un task.',
  'tooltip.owner': 'Dai al task il suo proprietario: una persona, un ruolo o più persone.',
  'tooltip.tag': 'Scegli chi viene avvisato quando il task è completato.',
  'tooltip.reminder': 'Scegli quando il proprietario riceve il promemoria.',
  'tooltip.webhook': 'Avvisa i tuoi altri sistemi quando il task viene spuntato o riaperto.',
  'tooltip.colori': 'Il blu modifica, il rosso elimina.',
  // L'Activity
  'tooltip.guide': 'Cosa fa ogni pulsante.',
  'tooltip.exit': 'Esci dall\'Activity. L\'ultimo che esce riporta la lista nel canale, con un riepilogo.',
  'tooltip.home': 'Guarda le altre liste di questo canale.',
  'tooltip.invite': 'Porta qualcuno nell\'Activity: Discord apre la sua finestra per sceglierlo.',
  'tooltip.people.nome': 'Chi c\'è',
  'tooltip.people': 'Chi sta lavorando alla lista in questo momento.',
  'tooltip.settings': 'Il tuo tema e la dimensione del testo, solo per te.',
  'tooltip.news': 'L\'ultima news di TTM. La cometa gira finché non la leggi.',

  // Il client Discord in questa lingua
  'discord.annulla': 'Annulla',
  'discord.invia': 'Invia',
  'discord.chiudi': 'Chiudi',
  'discord.obbligatorio': 'Questo campo è obbligatorio.',
  'discord.almeno': 'Deve contenere almeno {n} caratteri.',
  'discord.togli': 'Rimuovi {nome}',
  'discord.nessuno': 'Nessun risultato trovato',
  'discord.soloTu': 'Solo tu puoi vedere questo messaggio',
  'discord.dismiss': 'Ignora messaggio',
  'discord.scrivi': 'Invia un messaggio in #{nome}',
  'discord.app': 'App',
  // From a message: il messaggio di Mia che diventa un task
  'messaggio.aggiungi': 'Non dimentichiamo di ordinare la pizza per la finale',

  'avviso': 'Solo a scopo illustrativo: questa demo non riproduce del tutto il funzionamento di TTM.',

  // La voce News del pannello More: il titolo e la prima frase di una news d'esempio, sul Trillo (2.8.0)
  'news.titolo': '2.8.0 — Ricorda un task con un trillo',
  'news.frase': '🤔 Un task aspettava qualcuno: per ricordarglielo dovevi scrivere in chat e indicargli la lista…',
  'news.corpo': '> 🤔 **Un task aspettava qualcuno: per ricordarglielo dovevi scrivere in chat e indicargli la lista.**\n\nAdesso basta un click.\n\n### 📳 Trillo\nNel canale premi **Trillo** sotto una lista finché è blu, poi scegli un task con un proprietario. Nell\'Activity premi **Trillo** nel pannello di un task con un proprietario. TTM menziona il proprietario nel canale, col task.\nUn trillo ogni 30 minuti per la stessa persona in una lista, e la pulizia delle notifiche lo lascia lì finché il task non è fatto.\n👉 **Mandane uno adesso:** dai un proprietario a un task e premi **Trillo**.\n\n### ✏️ Contenuto\n**Nel canale** lascia il posto al **Trillo**: da quando **Aggiornamento in blocco** mostra nomi, date, link ed emoji in forma leggibile, cambiare dal canale un task alla volta era diventato quasi un doppione. Abbiamo preferito fare posto al **Trillo**, che secondo noi colma un vuoto: per cambiare o eliminare un task nel canale usa **Aggiornamento in blocco**.\n**Nell\'Activity** resta: il pannello del task ha **Contenuto** accanto a **Trillo**.\n\n### 🔗 Forme più corte\nIn **Aggiornamento in blocco** i link si leggono `[testo](🔗1)` e le emoji del server `:nome:`; tornano interi quando salvi.\n\n### 📰 Le news\n**Altro** si apre con **Info**: l\'ultima news col suo pulsante **News**, poi la **Guida**; seguono le **Azioni**. La news la mostra anche la Home di `/help`.\nQuando esce una news, **Altro** sotto le liste si illumina finché qualcuno non la apre, e **News** resta animata finché non la leggi. Nell\'Activity la news ha il suo pulsante **News** in alto a destra, che si illumina finché non la leggi.\nPreferisci **Altro** fermo? Spegni **Notifica news** in `/config app`.\n\n-# **Altro** o **News** si sono illuminati per portarti qui? È il segnale nuovo: questa è la prima news che lo usa.',
  // L'Activity, il Trillo partito dal pannello del task
  'nudgeSent': 'Trillo mandato',

  // La lista della demo e dei video, coi nomi del server
  'lista.titolo': 'Roster e scrim — settimana 12',
  'lista.task.1': 'Conferma i cinque titolari per le scrim di sabato',
  'lista.task.2': 'Fissa le scrim contro Nova Collective',
  'lista.task.2.1': 'Taglia le clip dei tre teamfight per la review',
  'lista.task.3': 'Review del VOD: rotazioni in mid, game 3',
  'lista.task.4': 'Pubblica la grafica del match day',
  'lista.webhook.risultati': 'Risultati scrim',
  'lista.webhook.staff': 'Avvisi staff',
  'lista.ruolo': 'Coach',
};
