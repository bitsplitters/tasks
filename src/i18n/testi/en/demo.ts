/*
 * I testi della demo della home e dei video che non sono del bot (spec 2026-11-19-sito-multilingua-design.md, §10, nel
 * repo team-tasks-manager): i tooltip dei pulsanti (§8 della spec 2026-11-15-home-video-e-demo-design.md), i testi del
 * client Discord, l'avviso della sola lettura e la lista della demo coi nomi del suo server. Li legge scene-data.ts
 * nella lingua della pagina; quelli del bot stanno in src/components/home/demo/testi/. `{n}` e `{nome}` sono
 * segnaposto.
 */
export const testi = {
  // Cosa fanno i pulsanti, nei tooltip: la prima riga del canale
  'tooltip.activity': 'Open the list in a window inside Discord and work on it together.',
  'tooltip.bulk': 'Edit the title and every task at once.',
  'tooltip.clean': 'Clear away the completed tasks.',
  'tooltip.reopen': 'Bring every completed task back to to-do.',
  'tooltip.more': 'The latest news and the guide to every button, then clone, download, seal or delete the list.',
  // La seconda riga e il pannello dell'Activity
  'tooltip.nudge': 'Nudge the owner of a task: a message in the channel reminds them, and the list stays as it is.',
  'tooltip.content': 'Edit or delete a task.',
  'tooltip.owner': 'Give a task its owner: a person, a role, or several people.',
  'tooltip.tag': 'Choose who hears about it when the task is done.',
  'tooltip.reminder': 'Set when the owner gets reminded.',
  'tooltip.webhook': 'Let your other systems know when the task is ticked or reopened.',
  'tooltip.colori': 'Blue edits, red deletes.',
  // L'Activity
  'tooltip.guide': 'What every button does.',
  'tooltip.exit': 'Leave the Activity. The last one out sends the list back to the channel, with a summary.',
  'tooltip.home': 'See the other lists of this channel.',
  'tooltip.invite': 'Bring someone into the Activity: Discord opens its window to choose who.',
  'tooltip.people.nome': 'People here',
  'tooltip.people': "Who's working on the list right now.",
  'tooltip.settings': 'Your theme and text size, just for you.',
  'tooltip.news': 'The latest news from TTM. The comet runs until you read it.',

  // Il client Discord in questa lingua
  'discord.annulla': 'Cancel',
  'discord.invia': 'Submit',
  'discord.chiudi': 'Close',
  'discord.obbligatorio': 'This field is required.',
  'discord.almeno': 'Must be at least {n} characters long.',
  'discord.togli': 'Remove {nome}',
  'discord.nessuno': 'No results found',
  'discord.soloTu': 'Only you can see this',
  'discord.dismiss': 'Dismiss message',
  'discord.scrivi': 'Message #{nome}',
  'discord.app': 'Apps',
  // From a message: il messaggio di Mia che diventa un task
  'messaggio.aggiungi': "Don't forget to order pizza for the final",

  'avviso': "For illustration only: this demo doesn't fully replicate how TTM works.",

  // La voce News del pannello More: il titolo e la prima frase di una news d'esempio, sul Trillo (2.8.0)
  'news.titolo': '2.8.0 — Nudge a teammate in one click',
  'news.frase': '🤔 A task was waiting on someone, and reminding them meant writing in the chat and pointing at the list…',
  'news.corpo': '> 🤔 **A task was waiting on someone, and reminding them meant writing in the chat and pointing at the list.**\n\nNow one click does it.\n\n### 📳 Nudge\nIn the channel, press **Nudge** under a list until it\'s blue, then pick a task with an owner. In the Activity, press **Nudge** in the panel of a task with an owner. TTM mentions the owner in the channel, with the task.\nOne nudge every 30 minutes for the same person in a list, and the notification cleanup leaves it there until the task is done.\n👉 **Send one now:** give a task an owner and press **Nudge**.\n\n### ✏️ Content\n**In the channel** it makes room for **Nudge**: since **Bulk update** shows names, dates, links and emoji in a readable form, changing one task at a time from the channel had become almost redundant. We gave its place to **Nudge**, which we think fills a gap: to change or delete a task in the channel, use **Bulk update**.\n**In the Activity** it stays: the task panel has **Content** next to **Nudge**.\n\n### 🔗 Shorter forms\nIn **Bulk update**, links read `[text](🔗1)` and server emoji `:name:`; they come back whole when you save.\n\n### 📰 News\n**More** opens with **Info**: the latest news with its **News** button, then the **Guide**; **Actions** follow. The Home of `/help` shows the news too.\nWhen a news item comes out, **More** under the lists lights up until someone opens it, and **News** stays animated until you read it. In the Activity the news has its own **News** button at the top right, which lights up until you read it.\nRather keep **More** still? Turn off **News notification** in `/config app`.\n\n-# Did **More** or **News** light up to bring you here? That\'s the new signal: this is the first news to use it.',
  // L'Activity, il Trillo partito dal pannello del task
  'nudgeSent': 'Nudge sent',

  // La lista della demo e dei video, coi nomi del server
  'lista.titolo': 'Roster & scrims — week 12',
  'lista.task.1': "Confirm the five-man roster for Saturday's scrim block",
  'lista.task.2': 'Lock the scrim block vs. Nova Collective',
  'lista.task.2.1': 'Clip the three teamfights for the review',
  'lista.task.3': 'VOD review: mid rotations, game 3',
  'lista.task.4': 'Publish the match-day graphic',
  'lista.webhook.risultati': 'Scrim results',
  'lista.webhook.staff': 'Staff alerts',
  'lista.ruolo': 'Coaches',
};
