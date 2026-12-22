---
layout: ../../layouts/Articolo.astro
title: Moving a shared Microsoft To Do list to Discord
seoTitle: "Microsoft To Do Alternative for Discord Groups"
description: "Microsoft To Do's apps close on June 30, 2027, and shared lists don't move with you. How to rebuild yours in Discord, where your group already talks."
updated: "Last updated: 22 December 2026"
confronto: true
soloInglese: true
---

**Microsoft To Do's apps close on June 30, 2027**, and shared lists don't move by themselves: their members, assignments and permissions stay behind. If the people on your list already talk on Discord, the list can live there too. Team Tasks Manager (TTM) is a to-do list bot: it keeps a shared checklist in the channel where your group talks.

This page is about the lists you share. It's written by bitsplitters, who make TTM.

## What closes, and when

What Microsoft says, as of 22 December 2026:

- **The apps retire on June 30, 2027**: web, Windows, Mac, iOS and Android, for personal, work and school accounts.
- **Personal accounts have no Planner.** Work and school accounts move to Microsoft Planner. For personal accounts, Microsoft 365 Personal and Family included, Microsoft suggests choosing another app.
- **Shared lists don't transfer.** Members, assignments and permissions have to be set up again, wherever you go.
- **An export is coming.** Microsoft will provide one before the apps close; the instructions aren't out yet.

## Your shared list, in Discord

| | TTM | Microsoft To Do |
|---|---|---|
| Where the list is | **In your channel**, and in a window inside Discord | In a separate app |
| How people join | **They're already in**: whoever sees the channel sees the list | With an invitation link, between personal accounts or inside one organization |
| Who does what | An **owner** for each task: a person or a role | A member of the list for each task |
| Reminders | **In a direct message to the owner**, with **Done** and **Snooze** | Set on each task |
| When a task is done | The list updates for everyone, and whoever is tagged on the task gets a notification | A notification on Windows, Android and iOS, if you turn it on |
| After June 30, 2027 | **The list stays in your channel** | The apps close |

One click and the task is ticked, for everyone:

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="The check selector under the list, Tick a task, is open: the pointer is on 1 Book the voice channels. Then the list with that task ticked and greyed out, and the green bar that starts to fill." />
</picture>

## Move a list in four steps

You don't have to wait for Microsoft's export: with a list your group is working on, what you need is the tasks still open.

**1. [Add TTM to your server](/invite).** To see how it works first, [try the demo](/#two-ways): it's the real interface, with nothing to install.

**2. Write the open tasks in a message**, in the channel where the list should live: the name of the list on the first line, then one task per line. Mention someone and add a colon, and that task is theirs. Indent a line and it becomes a subtask, like the steps in To Do.

```
Summer trip
- @Ava: book the house
- Rent the van
  - Compare three quotes
- Split the costs
```

**3. Turn the message into a list.** Right-click it, or press and hold it on your phone, open **Apps** and pick **New list from message**. The form opens filled in: check it and submit. All the details are in [From a message](/docs/from-a-message/#new-list-from-message).

**4. Add the reminders.** Press **Reminder** under the list, then pick the task, the day and the time. When it's due, the owner gets a direct message with **Done** and **Snooze**. A task without an owner becomes yours when you save its reminder.

Nobody needs an invitation: your group finds the list in the channel. A long list works better split by topic, one list each: [how many tasks a list holds](/docs/known-limits/).

<p class="cta"><a class="btn" href="/invite">Add TTM to your server</a></p>

## Questions

### Can TTM import my lists from Microsoft To Do?

Not directly: Microsoft hasn't published its export yet. Until then, a message with one task per line is the quickest way. If your tasks are already in a text file, paste them into the `/create-list` form.

### Do the others need a new account?

No. Whoever is in your Discord server and sees the channel can use the list.

### Does TTM read our messages?

No. It reads a message only when you pick it from the **Apps** menu, as in step 3, and it never asks for Administrator: [the permissions it asks for](/docs/core-concepts/#the-permissions-ttm-asks-for), one by one.

### Can we work on the list together?

Yes. The **Activity** opens the list in a window inside Discord, where several people edit it at the same time and see every change live, even in a voice call.

<small>Facts on Microsoft To Do come from Microsoft's pages, read on 22 December 2026: [Moving from Microsoft To Do to Microsoft Planner](https://support.microsoft.com/en-us/planner/to-do-to-planner), [Create and share lists](https://support.microsoft.com/en-us/todo/create-and-share-lists), [Assign tasks in shared lists](https://support.microsoft.com/en-us/todo/assign-tasks-in-shared-lists), [Get notifications for shared lists](https://support.microsoft.com/en-us/todo/get-notifications-for-shared-lists). Microsoft and Microsoft To Do are trademarks of Microsoft: TTM has no connection with it.</small>
