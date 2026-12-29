---
title: The list in the channel
seoTitle: "Discord Checklist Bot: The Shared Task List"
description: The list's message in a Discord channel — the check selector, the first row of buttons, More, and what happens when two people edit it at once.
group: In the channel
place: channel
order: 1
---

Once a list exists, TTM shows a **check selector** and **two rows of buttons** beneath it. Almost nothing here needs a command: you just click. The first row acts on the whole list, and it is explained here. The second row acts on a single task: see [Editing a task in the channel](/docs/channel-tasks/).

<picture class="screen-steps" data-schermata="list-map">
  <img alt="The Saturday tournament list in Discord, with four numbered marks on the left. 1 groups the help line under the tasks and the progress bar, 2 points to the check selector, Tick a task, 3 to the first row of buttons, from Activity to More, and 4 to the second row, from Nudge to Webhook." />
</picture>

1. [Under the list](#under-the-list) — the help line and the progress bar.
2. [The check selector](#the-check-selector) — tick a task, or pick the one a button acts on.
3. [Row 1](#row-1--acts-on-the-whole-list) — acts on the whole list, [More](#whats-inside-more) included.
4. [Row 2](#row-2--acts-on-a-single-task) — acts on a single task.

## Under the list

The list ends with a thin **progress bar**: the share of ticked boxes, tasks and subtasks alike, in steps of 5%. It moves as soon as one box is ticked, and it is full only when every box is. A sealed list keeps it, showing where the list ended.

Above the bar, a small line helps whoever is new: *Not sure what the buttons do? More → Guide*. **Guide**, in [More](#whats-inside-more), explains every button without leaving Discord. If your team doesn't need it, hide the **Tips** in [/config app](/docs/configuration/#tips): the line goes, the bar stays.

While the list is in the [Activity](/docs/activity/), the line says so, and **Join the Activity** is the only button under the list.

## The check selector

<picture class="screen-steps" data-schermata="channel-tick">
  <img alt="The check selector under the list, Tick a task, is open: the pointer is on 1 Book the voice channels. Then the list with that task ticked and greyed out, and the green bar that starts to fill." />
</picture>

Above the buttons sits the **check selector**: the drop-down menu that says *Tick a task*. Use it to:

1. **Mark tasks done or open** — tick a task to complete it, untick it to reopen it. Its checkbox shows <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> or <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" />.
2. **Pick the task that an active button acts on** (see [the second row](/docs/channel-tasks/#the-second-row)).

Ticking or unticking a group does the same to its subtasks. Completing all its subtasks completes the group.

<div class="callout"><div class="callout-t">Keep the task buttons off</div>To tick or untick tasks, <strong>every button in the second row must be off</strong>. If any task button is active (blue or red), picking a task applies that action instead of ticking it.</div>

## Row 1 — acts on the whole list

These buttons never touch a single task: they act on the **entire list**. What each action does, in both places: [List actions](/docs/list-actions/).

|  | Button | What it does |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Open the list in the Activity, a window inside Discord where you work on it together. See [The Activity](/docs/activity/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Bulk<br>update** | Edit the title and the whole list as text, in one form. For the owner, tags, reminder or webhook of a single task, use the [second row](#row-2--acts-on-a-single-task).
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Clean list** | Remove every completed task, after a confirmation. |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Reopen all** | Bring every completed task back to to-do. You can also move their reminders to a new date. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **More** | Open a panel with the actions you need less often, in three sections: **News**, the in-Discord **Guide** and **Actions** (clone, download, seal or delete the list). While the server has news nobody has opened, **More** is animated. |

### Bulk update<img class="inline-ic" src="/icons/edit.png" alt="" />

**Bulk update** opens a form with the title and the whole list as text: one line per task, in the format explained in [Editing a list by hand](/docs/writing-a-list/). Change what you need and submit.

- People, roles and channels show by name, and reminder dates in your time zone.
- A line under the text says how to add someone new: see [People, roles and channels by name](/docs/writing-a-list/#people-roles-and-channels-by-name).
- While the form is open, everyone else keeps using the list: see [When two people edit the same list](#when-two-people-edit-the-same-list).

If the text can't be saved, TTM shows it back with every problem: see [When the text can't be saved](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Clean list<img class="inline-ic" src="/icons/clean.png" alt="" />

A confirmation window tells you how many tasks will be removed, and what is lost with them. Submit it to confirm, or close the window to cancel. What Clean removes and what it keeps: [Clean](/docs/list-actions/#clean).

### Reopen all<img class="inline-ic" src="/icons/reopen.png" alt="" />

The bot asks you in a message that only you can see: **Reopen**, **New date** or **Cancel**. **New date** opens the **When** window, the same as a [reminder](/docs/channel-tasks/#reminder): pick the date the first reminder moves to. What Reopen all changes: [Reopen all](/docs/list-actions/#reopen-all).

### What's inside More<img class="inline-ic" src="/icons/other.png" alt="" />

<picture class="screen-steps" data-schermata="channel-more">
  <img alt="The pointer on More, the last button of the first row. Then the panel only you can see, in three sections: News, with the latest news, already read; Guide; and Actions on the list Saturday tournament, with Clone, Download, Seal and Delete, each with what it does and its button." />
</picture>

Discord allows five buttons per row, so the actions you need less often sit in a panel that only you can see. It has three sections, **News**, **Guide** and **Actions**, and shows only the entries you can use:

**News** and **Guide**

|  | Button | What it does |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/news.png" alt="" /> | **News** | The latest news about TTM. <span class="c-blue">Blue</span> and animated until you read it, <span class="c-grey">grey</span> after. The same as [`/news`](/docs/commands/#news). |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guide** | The quick in-Discord guide, with a link back to this documentation. |

**Actions**

|  | Button | What it does |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/clone.png" alt="" /> | **Clone** | Copies the list into another channel. See [Clone options](#clone-options). |
| <img class="inline-ic" src="/icons/download.png" alt="" /> | **Download** | A `.txt` file of the list, sent **only to you**. See [Download](/docs/list-actions/#download). |
| <img class="inline-ic" src="/icons/seal.png" alt="" /> | **Seal** | Keeps a finished list in the channel as a record, without buttons or menus. See [Seal](/docs/list-actions/#seal). |
| <img class="inline-ic" src="/icons/delete.png" alt="" /> | **Delete** | Deletes the list **permanently**. See [Delete](/docs/list-actions/#delete). |

**Seal** and **Delete** need *Manage messages* on the channel: the same permission that lets you delete the list's message by hand.

Without it, those two entries aren't there. Guide, Clone and Download are there for everyone, and so is News, as long as there's news.

### Clone options<img class="inline-ic" src="/icons/clone.png" alt="" />

**Clone**, in **More**, opens a message that only you can see. Meanwhile the list keeps its buttons, for you and for everyone else. In the message you choose:

- **The channel**, in the menu: text channels and voice channels. Once you pick one, the first button <img class="inline-ic" src="/icons/clone.png" alt="" /> turns on and takes its name. Press it to clone the list there.
- **The ticks**, with the box <img class="inline-ic" src="/icons/ce_white.png" alt="" />: keep them in the clone, or not.
- **The reminders**, with the bell <img class="inline-ic" src="/icons/alertW.png" alt="" />: keep them in the clone, or not. The bell is there only when the list has reminders.

Under **Configuration**, the message shows how the clone will turn out, and it changes with every choice.

What a clone keeps, and the limits of your plan: [Clone](/docs/list-actions/#clone).

## Row 2 — acts on a single task

The second row has five buttons — Nudge, Owner, Tag, Reminder and Webhook. Owner, Tag, Reminder and Webhook are three-state switches: off, edit or delete; Nudge has only off and on. Turn one on, then pick the task. To change or delete the text of a task, use **Bulk update** (first row). Every button, its forms and its menus: [Editing a task in the channel](/docs/channel-tasks/).

## When two people edit the same list

It works differently in the two places. **In the channel the list is never locked**: everyone keeps using it while you edit. **In the Activity one person at a time** changes the same task, and the others wait for their turn.

|  | In the channel | In the Activity |
| :--- | :--- | :--- |
| **While someone edits** | The others keep using the whole list: ticks, menus and buttons. | The others can't touch that task, or the whole list during **Edit the list**. They see who is editing. |
| **Two people on the same task** | Both can change it. Whoever saves second chooses what to keep. | The second waits for the first to finish. |
| **How the lock ends** | There is no lock. | By itself: when that person saves or cancels, after 30 seconds without a touch, or when they leave. |

The reason is in how Discord works. It doesn't tell the bot when someone closes a form without submitting it, so in the channel a lock would stay on for everyone. The Activity is a page of its own, and it tells TTM when someone stops or leaves.

### In the channel

While you write in **Bulk update**, or choose the date of a reminder, the others keep working on the list. When you save **Bulk update**, TTM puts the two together: your text, and the ticks, owners, tags, reminders and webhooks that changed in the meantime.

It asks you only when it can't keep both, because someone changed a task you changed too, or added, removed or rewrote tasks. Then nothing is saved yet: a message that only you can see says who updated the list, shows the text you wrote, and offers three choices:

- **Overwrite** — save your text. The updates made in the meantime are lost.
- **Reload** — reopen **Bulk update** with the updated list. Your text stays in the message, to copy from.
- **Cancel** — keep the list as it is, with the updates.

### In the Activity

Your first change to a task holds it for you until you save or cancel, and the others are told who is editing. What waits, and for how long: [Who is editing what](/docs/activity-list/#who-is-editing-what).

## Limits and special cases

### Ticking tasks

- A list with more than 25 tasks has two menus: each also shows the position of its last task, for example *Tick a task · ...25*.
- A task with an owner can be ticked only by its owner, and by whoever has *Manage messages* on the channel: see [Who can tick a task](/docs/core-concepts/#who-can-tick-a-task). A refusal reaches only whoever picked the task.

### The More panel

- The panel's footer doesn't carry the line about unread news: the news is already at the top.
- The **More** button under the list is animated too, while the server has news that nobody has opened. As soon as someone in the server opens it, the button goes still, but only at the next action on each list: until then, a list keeps its animation. If you prefer **More** always still, turn off [News notification](/docs/configuration/#news-notification) in `/config app`: the news stays at the top of the panel.

### When the list changes while you edit it

- TTM keeps the updates of the others without asking only when they left the title and the text of the tasks as they were. If someone added, removed, moved or rewrote a task, for example with **Clean list** or from a message, it asks.
- The message names whoever updated the list last. When TTM doesn't know, for example because it restarted in the meantime, it only says that the list was updated.
- If the list is sealed, deleted or taken into the Activity while you write, nothing is saved. The bot tells you, and gives you back the text you wrote.
- A reminder follows its task: if other tasks are added or removed while you choose the date, it still goes to the one you picked. If that task was completed or removed, or its reminder changed, yours isn't saved and TTM tells you why.
- If the list is sealed before you confirm **Clean list** or **Reopen all**, nothing changes, and TTM tells you.

## Where to go next

- [Editing a task in the channel](/docs/channel-tasks/) — the second row: nudge, owner, tags, reminder and webhook.
- [The Activity](/docs/activity/) — work on a list together, in a window inside Discord.
- [Editing a list by hand](/docs/writing-a-list/) — mentions, owners, links and reminders in the text of Bulk update.
- [/config app](/docs/configuration/) — control notifications, history and permissions.
- [FAQ](/docs/troubleshooting/#in-the-channel) — quick answers to the most common problems.
