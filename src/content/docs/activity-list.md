---
title: Working on a list in the Activity
description: The boxes, the first row, the panel of a task — Nudge, Content, Owner, Tag, Reminder and Webhook — and who is editing what.
group: In the Activity
place: activity
order: 2
---

Inside the Activity the list is a page of its own: a box in front of every task, a row of buttons at the top, and a panel for each task. The rules are those of the channel: owners, server settings, plan limits. What each feature does: [Owners and tags](/docs/owners-and-tags/), [Reminders](/docs/reminders/), [Webhooks](/docs/webhooks/), [List actions](/docs/list-actions/).

Under the list, a line helps whoever is new: *Not sure where to start? Tap a box to tick a task, tap its text for the rest.* It follows the server's [Tips](/docs/configuration/#tips), as in the channel.

## The first row

These buttons act on the whole list.

|  | Button | What it does |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/doc.png" alt="" /> | **Guide** | A short guide to the Activity, in five pages. |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Edit the list** | The title and the whole list as text: see [Edit the list](#edit-the-list). |
| <img class="inline-ic" src="/icons/clean.png" alt="" /> | **Clean the list** | Removes the completed tasks: see [Clean the list and Reopen all](#clean-the-list-and-reopen-all). |
| <img class="inline-ic" src="/icons/reopen.png" alt="" /> | **Reopen all** | Brings the completed tasks back to to-do; **New date** moves their reminders. |
| <img class="inline-ic" src="/icons/back.png" alt="" /> | **Exit** | Takes the list back to the channel: see [Back to the channel](/docs/activity/#back-to-the-channel). |

Above the row, **Home** takes you to the [home of the channel](/docs/activity/#the-home-of-the-channel), **News** <img class="inline-ic" src="/icons/news.png" alt="" /> opens the latest news from TTM, and the gear opens [your settings](/docs/activity/#your-settings). Clone, Download, Seal and Delete aren't here: they [stay in the channel](/docs/activity/#what-stays-in-the-channel).

## Tick a task

**Tap the box** in front of a task to tick it, and tap it again to reopen it. A group carries its subtasks along, and it is ticked when all of them are, as in the channel. Every task that changes fires its [webhook](#webhook), the subtasks and the group included, as in the channel.

## The panel of a task

<picture class="screen-steps" data-schermata="activity-task-reminder">
  <img alt="The list in the Activity, with the pointer on the text of task 4, Stream the final. Then the panel of that task with Reminder blue: a note that saving makes you the owner, since the task has none, the date and the time ten minutes from now, the time zone Rome, Italy, and Save." />
</picture>

**Tap the text of a task** to open its panel, titled *Choose what to change in task …*. It has the buttons of the channel's second row, **Nudge**, **Owner**, **Tag**, **Reminder** and **Webhook**, and **Content**, which exists only here: in the channel, a task's text is changed or deleted in **Bulk update**. **Nudge** is a tap, explained below; each of the others cycles through three colors:

- <span class="c-grey">Grey</span> — off.
- <span class="c-blue">Blue</span> — change: the panel shows the fields, and **Save**.
- <span class="c-red">Red</span> — delete: the panel shows **Delete**. On a task with nothing to delete, the phrase at the top says so, for example *No owner to remove*, and **Delete** stays off.

A third tap turns the button grey again. Nothing happens until you tap **Save** or **Delete**. After an action the panel stays on the same task, with the buttons grey, ready for the next change. It closes with **Close**, with a tap outside it, or by itself after 30 seconds without activity.

While the panel is open, the task is locked for the others: see [Who is editing what](#who-is-editing-what).

## Nudge<img class="inline-ic" src="/icons/nudge.png" alt="" />

**Tap it** to remind the owner of the task right now: TTM posts a message in the list's channel that mentions them, with the task. There is no second color and nothing to save: the panel says *Nudge sent*, and the task stays as it was. Unlike the other changes, whose mentions arrive with the summary at the end of the session, the nudge goes out at once.

## Content<img class="inline-ic" src="/icons/task.png" alt="" />

<picture class="screen-steps" data-schermata="activity-content">
  <img alt="The panel of task 4, Stream the final, titled Choose what to change in task 4, with the pointer on Content, the second button. Then Content is blue: Text of the task holds Stream the final, ready to change. Under it, a line on how to mention channels and roles, then Close and Save, still off." />
</picture>

**Blue** shows the text of the task, to change it, with channels by name, such as `#general`. Owners, tags, reminders and webhooks typed there are removed: they have their own buttons. An owner TTM doesn't know isn't saved: the message sends you to **Owner**.

**Red** deletes the task. Deleting a group with subtasks asks you first, as in the channel. The last task of a list can't be deleted: a list can't be left empty. To delete the whole list, use the channel.

## Owner<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="activity-owner">
  <img alt="The panel of task 4, Stream the final, with the pointer on Owner, the third button. Then Owner is blue: the task has no owner, so Sam (you) is already chosen. Below, the search over people and roles, then Mia under Now in the Activity, ready to add. Save is already on." />
</picture>

**Blue** shows a search over the people and roles of the server, with whoever is in the Activity first. Tap a name to add it, tap it again to remove it, then **Save**. Remove every name and **Save** removes the owner, as **Red** does.

**To take a task** with no owner, press **Owner** until it turns blue: your name is already chosen, so **Save** makes the task yours.

To give it to someone else instead, tap their name: it takes the place of yours. A task that already has an owner shows it, and changes only if you choose someone.

Several people on one task need Premium: see [Premium](#premium).

**Red** removes the owner, and its reminder too: nobody is left to receive it. If the reminder hasn't fired yet, the panel asks you to confirm first.

## Tag<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="activity-tag">
  <img alt="Task 4, Stream the final, has the tags @Coaches and @Mia; the pointer is on Tag, the fourth button of its panel. Then Tag is blue: @Coaches and Mia are already chosen, and Sam (you) is added after them. So Save, already on, tags you." />
</picture>

**Blue** shows the tags the task has now, already chosen. Add and remove people or roles from the search, up to 25, then **Save**: the task gets exactly the set you see. There is no overwrite mode or live editing: you always start from the current tags.

**To tag yourself**, press **Tag** until it turns blue: if you aren't among the tags, your name is already added after them, so **Save** tags you. To tag someone else instead, tap their name: it takes the place of yours. If someone changes the tags while you look, **Save** still adds you to theirs.

Remove them all and **Save** removes every tag, as **Red** does.

**Red** removes every tag. Either way, a task made only of tags keeps them, because without them it would have no text.

## Reminder<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="activity-reminder">
  <img alt="The panel of task 4 with Reminder blue: the note that saving makes you the owner, Date, Time and the Time zone field, set to Rome, with the pointer on it. Then the time zones: the search, City, country, Europe/Rome or +5:30, and under Your time zones Rome, the zone of this device and of the server." />
</picture>

**Blue** shows **Date**, **Time** and **Time zone** together, and the repetitions when they apply.

- A **new** reminder starts from ten minutes from now, with **Save** already on.
- An **existing** reminder shows its values. **Save** stays off until you change something.

Tap **Time zone** to choose it: search by city, country, a name such as `Europe/Rome` or an offset such as `+5:30`.

- *Your time zones* lists the ones that matter to you: this device's, yours, the server's.
- A line under the field tells you where the zone comes from: yours, this device's or the server's, with **Settings** to choose yours. A different zone applies to that date only: see [Your time zone](/docs/reminders/#your-time-zone).
- *On this device* shows the same moment in your device's time, when the zone is different.

**Red** removes the reminder.

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="activity-webhook">
  <img alt="The panel of task 4, Stream the final, with the pointer on Webhook, the last button. Then Webhook is blue: the server's webhooks by name, each with when it fires: Scrim results on completion, Staff alerts always. None is chosen yet, so Save is off." />
</picture>

Webhooks are a [Premium](/docs/premium/) feature.

**Blue** lists the server's webhooks by name, each with when it fires: *on completion*, *on reopening* or *always*. The address never shows. Choose one, then **Save**.

**Red** removes the webhook from the task.

## Edit the list<img class="inline-ic" src="/icons/edit.png" alt="" />

<picture class="screen-steps" data-schermata="activity-edit">
  <img alt="The list where Leo owns task 3 and Sam owns task 4, which has a reminder. The pointer is on Edit the list, the second button of the first row. Then the window Edit your activities list: List title holds Saturday tournament, List of activities the whole list as text, with @Leo, @Sam and the date of the reminder. Under the text, the line for someone new with How to write the list, then The list is locked for the others until you save or cancel. At the bottom, Cancel and Save." />
</picture>

**Edit the list** shows the title and every task as text, in the format explained in [Editing a list by hand](/docs/writing-a-list/): the same text as the channel's **Bulk update**, read by the same rules: people, roles and channels by name, reminder dates in your time zone.

A line under the text says how to add someone new, and links to [Editing a list by hand](/docs/writing-a-list/#people-roles-and-channels-by-name). Change what you need and save.

## Clean the list<img class="inline-ic" src="/icons/clean.png" alt="" /> and Reopen all<img class="inline-ic" src="/icons/reopen.png" alt="" />

<picture class="screen-steps" data-schermata="activity-clean">
  <img alt="The list with two tasks ticked, 1 Book the voice channels and 2.1 Collect the sign-ups. The pointer is on Clean the list, the third button of the first row. Then the window Clean the list: Remove the 2 completed tasks of Saturday tournament? Under it: The summary at the end of the session records how many tasks you removed. At the bottom, Cancel and Clean, in red." />
</picture>

**Clean the list** asks you to confirm first. The summary at the end of the session records how many tasks you removed. With no task completed, or with every task completed, it says so and changes nothing.

<picture class="screen-steps" data-schermata="activity-reopen">
  <img alt="Every task of the list is ticked and the green bar is full; Stream the final also has a reminder. The pointer is on Reopen all, the fourth button of the first row. Then the window Reopen all: Reopen the 6 completed tasks of Saturday tournament? Every task goes back to to-do: those with a webhook call it. A note explains New date, which also moves the reminders. At the bottom, Cancel, New date and Reopen." />
</picture>

**Reopen all** asks you to confirm every time. **New date**, in the same window, moves the reminders of the tasks you reopen. Reopening fires the reopening webhooks of the tasks you reopen. What both actions change: [List actions](/docs/list-actions/).

## Limits and special cases

### When a tick is refused

When a tick is refused, a bubble on the box tells you why: a task with an owner can be ticked only by its owner, and by whoever has *Manage messages* on the channel (see [Who can tick a task](/docs/core-concepts/#who-can-tick-a-task)). On a task someone else is editing, the bubble says who.

### Who can be nudged

It needs a task with an owner, not done yet: with none, the panel says so and sends nothing. A task of yours gets no nudge, since it reminds someone else: there the button is grey, also when you are one of the people of a role TTM created. The same person can be nudged once every 30 minutes in a list, as in the channel: see [Nudge](/docs/channel-tasks/#nudge).

### Premium

- One person or one role is enough on every plan.
- Several people become a role that TTM creates, on Premium: see [The roles TTM creates](/docs/owners-and-tags/#the-roles-ttm-creates). When something is missing, **Save** stays off and the panel says why.

The three repetition menus appear on Premium, with the [repeating reminders](/docs/reminders/#repeating-reminders-and-the-plan) toggle on, or when the reminder already repeats: see [The repetition fields](/docs/reminders/#the-repetition-fields).

### Reminder rules

**Save** stays off for a date that has passed, or one less than 5 minutes away: *The date has already passed* tells you to choose a new one.

A ticked task can't get a reminder. On a task without an owner, the panel says that saving makes you its owner.

### Webhooks that no longer exist

A webhook that no longer exists shows on top, marked *no longer exists*, so you can choose another one. If the server has none, the panel says they are created with [/config webhook](/docs/config-webhook/).

### The list while you edit it

The list is locked for the others from the moment it opens until you save or cancel: **Cancel**, the ✕ and a tap outside unlock it. It closes by itself after 30 seconds without activity. If the text can't be saved, the problems show under it: see [When the text can't be saved](/docs/writing-a-list/#when-the-text-cant-be-saved).

### Who is editing what

<picture class="screen-steps" data-schermata="activity-lock">
  <img alt="What the others see while Sam is editing task 4, Stream the final: its box is faded, and the pointer is on it. Then the white bubble on the box: @Sam is editing this task now: try again when they are done." />
</picture>

Two people never change the same thing at once:

- Your first change to a task locks it for the others. A tap on its box tells them who is editing; the other tasks stay free.
- While someone changes a task, **Edit the list**, **Clean the list** and **Reopen all** wait, and say who they are waiting for.
- **Edit the list** locks the whole list: the boxes come back when it is done.

When someone else changes a task, its row lights up green for a moment, so you see what changed.

An edit left alone for 20 seconds asks *Still there? Editing closes in 10 seconds*; at 30 it closes, and what wasn't saved is lost. Reading has no time limit.

If someone changes the same thing just before you save, you choose: **Overwrite**, which saves your change and loses theirs; **Reload**, with your text kept below to copy from; or **Cancel**.

All this is only in the Activity. In the channel the list is never locked: everyone keeps using it, and whoever saves second chooses. The two compared: [When two people edit the same list](/docs/the-task-list/#when-two-people-edit-the-same-list).

## Where to go next

- [The Activity](/docs/activity/) — how to get in, the home of the channel, and back to the channel.
- [Editing a task in the channel](/docs/channel-tasks/) — the same five buttons, under the list in the channel.
- [FAQ](/docs/troubleshooting/#in-the-activity) — quick answers to the most common problems.
