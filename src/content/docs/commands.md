---
title: Commands reference
description: Every slash command in one place, with the page that explains it — most of TTM lives in buttons, not commands.
group: Reference
order: 9.4
---

TTM keeps commands to a minimum: once a list exists, you do everything with buttons and menus. To run a command, type `/` in the message box and pick it. You can also open the **App Launcher** in the message bar and choose **Team Tasks Manager** under *Apps on this Server*.

If your Discord is in another language, some names are translated: see [Command names in your language](#command-names-in-your-language) at the bottom.

| Command | What it's for | Where it's explained |
| :--- | :--- | :--- |
| `/create-list` | Create a list or a list of lists, or rebuild a list from a file | [Create your first list](/docs/getting-started/#2-create-your-first-list); its options [below](#create-list) |
| `/config` | The three commands for whoever looks after TTM on the server | [/config](/docs/config/) |
| `/config app` | The server's settings: notifications, history, tips, reminders, time zone, permissions | [/config app](/docs/configuration/) |
| `/config lists` | Every list of the server: regenerate, seal or delete several at once | [/config lists](/docs/config-lists/) |
| `/config webhook` | Create, view, modify or delete a webhook | [/config webhook](/docs/config-webhook/) |
| `/my timezone` | Your time zone, the same in every server | [/my timezone](/docs/my-timezone/) |
| `/beta` | What the beta means for your server | [How the beta works](/docs/beta/) |
| `/help` | Your starting point inside Discord | [Below](#help) |
| `/invite` | A card to add TTM to another server | [Below](#invite) |
| `/news` | The latest news about TTM | [Below](#news) |
| **Add to a list** | In the menu of a message: the message becomes a task of a list | [From a message](/docs/from-a-message/) |
| **New list from message** | In the menu of a message: the message becomes a new list | [From a message](/docs/from-a-message/) |

## `/create-list`

To create a list from scratch, see [Create your first list](/docs/getting-started/#2-create-your-first-list). This section is about the command's two options, which you can leave out: **`type`** and **`file`**.

**`type`** chooses what to create: **Task list**, the usual one, or **List of lists**, one message that gathers the server's lists. See [List of lists in the channel](/docs/lists-of-lists/). A list of lists can't come from a file, so TTM refuses **List of lists** together with `file`.

With **`file`**, attach the `.txt` file that a list's **Download** gives you. It is named after the list, and it can come from another server. TTM then rebuilds the list from the file instead of opening the creation form.

The list comes back with its tasks and their state, owners, tags, reminders and webhooks. Like any new list, it needs a free place on your plan (see [How the three places work](/docs/premium/#how-the-three-places-work)).

→ See [Reuse a list anywhere](/docs/tips/#reuse-a-list-anywhere).

## `/help`

<picture class="screen-steps" data-schermata="command-help">
  <img alt="The /help panel, which only you can see, on the Home: the TEAM TASKS MANAGER title, an invitation to give your team a boost, then Get started, Configuration, Premium and About us, each with its blue icon and one line. At the bottom the latest news, 2.8.0 — Nudge a teammate in one click: Read above the title, the first sentence under it and the grey News button beside them. Under the panel the five buttons with their icons: Home is dimmed, because it is the screen on view." />
</picture>

This command is your starting point inside Discord. It opens a panel with five buttons:

|  | Button | What it does |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/home.png" alt="" /> | **Home** | An overview of the app. |
| <img class="inline-ic" src="/icons/start.png" alt="" /> | **Get started** | A quick start, with a link to this documentation. |
| <img class="inline-ic" src="/icons/config.png" alt="" /> | **Configuration** | What `/config app`, `/config lists` and `/config webhook` are for. |
| <img class="inline-ic" src="/icons/premium.png" alt="" /> | **Premium** | What the paid plan will look like once the beta ends, free limits included. |
| <img class="inline-ic" src="/icons/aboutus.png" alt="" /> | **About us** | Who builds TTM. |

On the Home, at the bottom, **News** shows the latest news, with its title and first sentence, when there is one. Above them a line says whether **you** have read it, *Unread* or *Read*, and **News** is blue and animated until you do, grey with a still icon after. It's the same block as in [More](/docs/the-task-list/#whats-inside-more). Press it to open the news like [`/news`](#news).

## `/invite`

Shows a card to add Team Tasks Manager to another server: the same presentation as its App Directory page (what it does, how to start), the **Add to Discord** button, the guide and the support server.

**Add to Discord** opens Discord's authorization page for the bot, with the same permissions as https://tasks.bitsplitters.app/invite.

The card is visible to everyone in the channel, so you can run it where the people who will set up the other server can see it. It reads nothing from the server and needs no permission.

## `/news`

<picture class="screen-steps" data-schermata="command-news">
  <img alt="The /news message, which only you can see, with the 2.8.0 news: the release image, the title 2.8.0 — Nudge a teammate in one click, the date under it, December 1, 2026, then the text in short sections. Under the text the Discord server and Release notes buttons, each with the arrow of a link that leaves Discord. Under the message, Previous and Next." />
</picture>

The latest news about Team Tasks Manager, in your language: what's new in the bot and how to use it. The news opens in a message only you can see, with its date under the title. You can also open it from **More → News**, under a list, and from the bottom of the Home of `/help`.

Under the text, **Discord server** opens our support server and **Release notes** opens that release on the [Release notes](/docs/release-notes/) page. When there's older or newer news, the **Previous** and **Next** buttons take you to it.

Going back, you find every release since the first one, 1.0.0, each with the day it came out. It works in servers only, and needs no permission.

## From a message

Two commands aren't typed: they are in the menu of a message. Right-click a message, or press and hold it on your phone, then open **Apps**:

- **Add to a list** — the message becomes a task at the bottom of a list in the channel, with a link back to it.
- **New list from message** — the message fills in the creation form of `/create-list`, one task per line.

→ See [From a message](/docs/from-a-message/).

## Command names in your language

Discord shows each command in the language of your Discord app, and in English for a language TTM isn't translated into. `/config app`, `/config lists`, `/config webhook` (with its `webhook` option), `/my timezone`, `/beta`, `/help`, `/invite` and `/news` keep the same name everywhere.

| Language | `/create-list` | its options | `/config webhook` options |
| :--- | :--- | :--- | :--- |
| English, and any other language | `/create-list` | `type` · `file` | `action` · `trigger` |
| Italiano | `/crea-lista` | `tipo` · `file` | `azione` · `evento` |
| Español | `/crear-lista` | `tipo` · `archivo` | `acción` · `evento` |
| Português (Brasil) | `/criar-lista` | `tipo` · `arquivo` | `ação` · `evento` |
| Français | `/creer-liste` | `type` · `fichier` | `action` · `événement` |
| Deutsch | `/liste-erstellen` | `typ` · `datei` | `aktion` · `ereignis` |
| 日本語 | `/リスト作成` | `種類` · `ファイル` | `操作` · `トリガー` |

The choices inside the options — task list, list of lists; view, create, modify, delete; completion, reopen — appear in your language too.

The two commands in the menu of a message are translated too:

| Language | Add to a list | New list from message |
| :--- | :--- | :--- |
| English, and any other language | **Add to a list** | **New list from message** |
| Italiano | **Aggiungi a una lista** | **Crea nuova lista da messaggio** |
| Español | **Añadir a una lista** | **Crear lista desde mensaje** |
| Português (Brasil) | **Adicionar a uma lista** | **Criar lista da mensagem** |
| Français | **Ajouter à une liste** | **Créer une liste du message** |
| Deutsch | **Zu einer Liste hinzufügen** | **Neue Liste aus Nachricht** |
| 日本語 | **リストに追加** | **メッセージから新しいリスト** |

## Limits and special cases

### Files TTM refuses

TTM refuses a file straight away if it isn't a `.txt` or is bigger than **64 KB**. Otherwise TTM reads the file. If something doesn't fit, TTM creates nothing and lists every problem in one message, each with its line or its task:

- **The format** — the file isn't UTF-8 text, or it doesn't start with `#!ttm/1`. The title is missing.

  A line isn't a task, or a reminder is written in months (`M`) or written badly. A webhook is linked to a task with no text, the list starts with a subtask, or there are no tasks.
- **The size** — the list is too long for one message, or it has more tasks than a list can hold or your plan allows.
- **The reminders** — a reminder has no owner, has no date and a distance of zero, or repeats more times than your plan allows. A recurring reminder is refused where new ones can't be created (see [Reminders](/docs/reminders/#repeating-reminders-and-the-plan)). Too many reminders would be waiting at the same time.
- **This server** — a role, a channel or a webhook in the file doesn't exist here, or a user in the file isn't a member.

Reminders whose alerts are all in the past are not a problem: they come back on their tasks, and send nothing more.

### The line for unread news

When there's news nobody in your server has read yet, the last line of the bot's panels says so, in place of the usual footer: in `/help` (except its Home), the Guide, `/config app` and the explanation that `/create-list` shows. **More** and the Home of `/help` don't have the line: the news is already there, with your own *Unread* or *Read*.

As soon as someone in the server opens `/news`, the line goes away for everyone. A server that adds TTM after a piece of news doesn't get the line: the news is in `/news`.
