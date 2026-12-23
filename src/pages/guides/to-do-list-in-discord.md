---
layout: ../../layouts/Articolo.astro
invito: true
title: How to make a to-do list in Discord
seoTitle: "How to Make a To-Do List in Discord: 4 Ways"
description: "Four ways to keep a to-do list in a Discord server — a pinned message, a forum channel, threads or a bot — what each one can't do, and how to choose."
updated: "Last updated: 15 December 2026"
---

**Discord has no built-in to-do list.** You can keep one in a pinned message, in a forum channel with one post per task, in a thread, or with a bot that turns your list into a shared checklist in the channel. The first three need nothing installed, but nobody else can tick a task, and nobody gets reminded. A bot can do both.

This page is on the site of Team Tasks Manager, the bot in option 4: we make it, so read that part knowing who wrote it.

## 1. A pinned message

Write the list in a message, one task per line, and pin it: it stays one click away in the channel's pinned messages.

```
Saturday tournament
- Book the voice channels
- Prepare the brackets
- Post the rules
```

- **Good for:** a short list one person keeps up to date, like the rules of an event or a checklist you rarely change.
- **What it can't do:** only the person who wrote the message can edit it, so nobody else can tick a task. Discord's formatting has no checkboxes either: "done" means editing the text, usually with ~~strikethrough~~ or an emoji. Nobody is told when something changes, and nothing tells the person who has to do a task that it's due.

## 2. A forum channel, one post per task

Create a forum channel, add tags like *To do*, *Doing* and *Done*, and open one post per task. Close the post when the task is done.

- **Good for:** tasks that need a discussion each, like bug reports, ideas or requests from your community.
- **What it can't do:** a forum is a list of posts, not a checklist: you can't see the whole project in one place, in order. A post has an author but no owner, and no deadline. The status is a tag that someone has to change by hand.

## 3. A thread per project

Start a thread from a message and keep the project's tasks and the talk about them in there, out of the main channel.

- **Good for:** a small project with a few people who follow the thread.
- **What it can't do:** the list is still a message only its author can edit. A thread archives itself after a while without messages, and it leaves the channel's list of active threads with it.

## 4. A to-do list bot

A bot can post the list as its own message and change it for everyone. With [Team Tasks Manager](/docs/getting-started/):

- **You write the list once.** Type `/create-list`, then your tasks, one per line: they become a checklist in the channel. Spaces before a dash make a subtask. Already have the list in a message, pinned or not? Right-click it, open **Apps** and pick **New list from message**.
- **Anyone can tick a task** from the menu under the list, and the message updates itself. A task with an owner can be ticked only by its owner, or by whoever has *Manage messages*.
- **Every task can have an owner**, a person or a role, and anyone can take a task that has none.
- **Reminders arrive by DM** to the task's owner, at the day and time you pick: once, or on repeat with Premium.
- **The Activity** opens the same list in a window inside Discord, where several people edit it together and see every change live.

TTM doesn't read your chat messages and never asks for Administrator: [the permissions it asks for](/docs/core-concepts/#the-permissions-ttm-asks-for), one by one. It speaks 8 languages.

Other bots keep lists too, each with its own idea of what a list is: we compared the ones people use most in [Discord to-do list bots compared](/compare/discord-to-do-list-bots/).

Coming from Microsoft To Do, whose apps close on June 30, 2027? Here is [how to move a shared list to Discord](/guides/microsoft-to-do-alternative-for-discord/).

## Which one to choose

| | Pinned message | Forum channel | Thread | Team Tasks Manager |
|---|---|---|---|---|
| Anyone can tick a task | No: only the author edits | Partly: tags, by hand | No: only the author edits | Yes |
| The whole list in one place | Yes | No: one post per task | Yes | Yes |
| Who does what | No | No | No | Yes: a person or a role |
| Reminders | No | No | No | Yes, by DM |
| Setup | None | A forum channel | None | Invite the bot |

If one person keeps the list and nobody needs reminding, a pinned message is enough. If the team shares the work, the list has to be something everyone can change: that is what a bot is for.

## Try it in a minute

See it before you install anything: [the demo](/#two-ways) is the real interface, right on our home page.

1. [Add Team Tasks Manager to your server](/invite).
2. Type `/create-list` in any channel and press **Create your list**.
3. Write a title and your tasks, one per line, each starting with `-`, and submit.

The whole walkthrough, with reminders: [Getting started](/docs/getting-started/).

Prefer a video? [The video tutorial](/videos/to-do-list-in-discord/) shows the same steps in 84 seconds, the Activity included.
