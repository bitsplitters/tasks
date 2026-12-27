---
title: List actions
description: Clean, Reopen all, Clone, Download, Seal and Delete — what each does to the whole list, and where you find it.
group: Features
icons: [other]
order: 4
---

These actions work on the **whole list**, never on a single task. Two of them exist in both places; the others only in the channel.

|  | Action | In the channel | In the Activity |
| :---: | :--- | :---: | :---: |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | [**Clean**](#clean) | yes | yes |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | [**Reopen all**](#reopen-all) | yes | yes |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | [**Clone**](#clone) | yes | — |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | [**Download**](#download) | yes | — |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | [**Seal**](#seal) | yes, and in `/config lists` | only from `/config lists` |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | [**Delete**](#delete) | yes, and in `/config lists` | only from `/config lists` |

<div class="howto" id="how-to-do-it"><div class="howto-t">How to do it</div><div class="howto-grid"><a class="howto-go is-channel" href="/docs/the-task-list/#row-1--acts-on-the-whole-list"><span class="howto-k"><img class="place-ic" src="/icons/posto-canale.svg" alt="" />In the channel</span><span class="howto-d">The first row under the list, and More for Clone, Download, Seal and Delete.</span></a><a class="howto-go is-activity" href="/docs/activity-list/#the-first-row"><span class="howto-k"><img class="place-ic" src="/icons/activity.png" alt="" />In the Activity</span><span class="howto-d">Clean the list and Reopen all, at the top of the list.</span></a></div></div>

## Clean<img class="inline-ic" src="/icons/clean.png" alt="" />

<picture class="screen-steps" data-schermata="action-clean">
  <img alt="The list with two tasks ticked, 1 Book the voice channels and 2.1 Collect the sign-ups. The pointer is on Clean list, the third button under the list. Then the window to confirm, Clean the list: Remove the 2 completed tasks of Saturday tournament?" />
</picture>

**Clean** removes every completed task, subtasks included, and renumbers the tasks that stay. A group that isn't completed stays, even when some of its subtasks go.

First, a confirmation tells you how many tasks will go, and what goes with them. They go **for good**, with their reminders and tags, if they have any.

## Reopen all<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="action-reopen">
  <img alt="Every task of the list is ticked and the green bar is full; Stream the final also has a reminder. The pointer is on Reopen all, the fourth button under the list. Then the question only you can see: Reopen the 6 completed tasks of Saturday tournament? Under it, three buttons: Reopen; New date, which also moves the reminders; Cancel." />
</picture>

**Reopen all** brings every completed task back to to-do. Text, owners, tags and reminders stay as they are.

First, the bot asks you to choose:

- **Reopen** — reopen every task now.
- **New date** — reopen, and move the reminders of the tasks you reopen. The first of those reminders in the calendar moves to the date you pick, at least 5 minutes from now. The others keep the same distance from it.

  Reminders of tasks still to do stay as they are. This choice appears only when a task you reopen has a reminder.
- **Cancel** — leave the list as it is.

## Clone<img class="inline-ic" src="/icons/clone.png" alt="" />

<picture class="screen-steps" data-schermata="action-clone">
  <img alt="The pointer on Clone, the first of the Actions in the panel that More opens. Then the message that only you can see: Copying the list Saturday tournament: pick the channel, then press the button with its name. Two small lines explain the icons: empty box, copy without the ticks; ticked box, copy with the ticks; bell, copy with the reminders, from a date you pick; empty bell, no reminders. Below it, the menu asks In which channel do you want to recreate this list? Then three buttons: the one that clones, off until you pick a channel; the box for the ticks, empty; the bell for the reminders, on. So the clone starts with every task to do and keeps the reminders." />
</picture>

**Clone** copies the list into another channel, as a new list. In a message that only you can see, you choose:

- the channel: text channels and voice channels;
- whether the clone keeps the ticks;
- whether it keeps the reminders.

Only in the channel.

## Download<img class="inline-ic" src="/icons/download.png" alt="" />

<picture class="screen-steps" data-schermata="action-download">
  <img alt="The pointer on Download, the button with the down arrow among the Actions. Then the message that only you can see, with the file Saturday tournament.txt and a preview of its first lines. The text below says you can import the list again with /create-list." />
</picture>

**Download** gives you a `.txt` file of the list, written as explained in [Editing a list by hand](/docs/writing-a-list/) and sent **only to you**. The file keeps Discord's codes in place of the names: see [The codes behind the names](/docs/writing-a-list/#the-codes-behind-the-names).

Keep it as a backup, or rebuild the list from it with `/create-list`, even on another server: see [Reuse a list anywhere](/docs/tips/#reuse-a-list-anywhere).

Only in the channel.

## Seal<img class="inline-ic" src="/icons/seal.png" alt="" />

<picture class="screen-steps" data-schermata="action-seal">
  <img alt="The pointer on Seal, the green button among the Actions. Then the finished list, with every task ticked, without buttons or menus, marked Sealed list at the bottom." />
</picture>

**Seal** keeps a finished list in the channel as a record, marked *Sealed list*, without buttons or menus. Its reminders stop, and it frees a [place on your plan](/docs/premium/#how-the-three-places-work). What stays and what goes: [Seal](/docs/config-lists/#seal).

Sealing can't be undone, and the bot asks you to confirm first. If you may want to reuse the list, download it before you seal it.

## Delete<img class="inline-ic" src="/icons/delete.png" alt="" />

<picture class="screen-steps" data-schermata="action-delete">
  <img alt="The pointer on Delete, the red button, the last of the Actions. Then the short receipt that takes the list's place in the channel, with Sam's name: I deleted the list Saturday tournament." />
</picture>

**Delete** removes the list **permanently**, with its tasks, owners, tags and reminders. The message is removed, and a short receipt takes its place in the channel.

Deleting can't be undone, and the bot asks you to confirm first.

<div class="callout"><div class="callout-t">Why delete instead of removing the message?</div>If you delete the message by hand, the list's data stays, and its reminders keep arriving. <strong>Delete</strong> takes the reminders with it. If a message is already gone, <a href="/docs/config-lists/"><code>/config lists</code></a> lets you clean up, or bring the list back.</div>

## Limits and special cases

### Clean and Reopen all: special cases

- In the channel, if your server's configuration allows it, the notification in the list's channel or in its thread shows the removed tasks: see [Notification mode](/docs/configuration/#notification-mode). In the Activity, they end up in the summary at the end of the session.
- **No task completed**: there is nothing to remove, and the bot says so at once.
- **Every task completed**: Clean refuses, because a list can't be empty. Untick at least one task, or remove the whole list with [Delete](#delete), in the channel.
- If no task is completed, the bot says there is nothing to reopen.
- Reopening fires the **reopening webhooks** of the tasks it reopens, and it ignores owners: anyone who can edit the list can reopen it.

### Clone: special cases

- A clone in a voice channel has a history only if your server chose a history channel: see [Voice channels](/docs/known-limits/#voice-channels).
- A clone gets new reminders, so a recurring reminder can be refused: see [Repeating reminders](/docs/reminders/#repeating-reminders-and-the-plan).
- The clone posts its own notification in the new channel, and it can mention the owners of its tasks: see [When a list is created](/docs/configuration/#when-a-list-is-created). The channel of the original list gets the usual notification of the clone, without mentions.
- A clone is a new list: it needs a free place, and it can't have more tasks than your plan allows. See [What Premium unlocks](/docs/premium/).

### Download: the size

A Discord message is capped at 2000 characters, so Download never posts the list as text: it is always a file.

### Seal and Delete: permissions

- In the channel, from **More**, sealing needs *Manage messages* on the channel. From [`/config lists`](/docs/config-lists/) the `/config` permissions apply, and an admin can seal even a list in the Activity: it goes back to the channel first.
- The permissions of Delete are the same as for [Seal](#seal).
- From `/config lists`, deleting a list in the Activity removes it for the people inside too.
