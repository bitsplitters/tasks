---
title: Editing a task in the channel
description: The second row of buttons under the list — Nudge, Owner, Tag, Reminder and Webhook — with their forms and menus.
group: In the channel
icons: [single_task]
place: channel
order: 2
---

The second row under the list acts on **one task at a time**: a nudge to its owner, its owner, its tags, its reminder and its webhook. This page shows where to click. What each feature does, and its rules: [Owners and tags](/docs/owners-and-tags/), [Reminders](/docs/reminders/), [Webhooks](/docs/webhooks/).

## The second row

<picture class="screen-steps" data-schermata="second-row-colors">
  <img alt="The check selector and the two rows of buttons under the list, three times. With every button grey, the selector says Tick a task. With Reminder, the fourth button of the second row, blue, it says Edit reminder. With Reminder red, it says Remove reminder." />
</picture>

Each button in the second row is a **switch**: **Nudge** has two states, the others three. Click it to cycle through the same colors Discord uses for its buttons:

- <span class="c-grey">Grey</span> — off.
- <span class="c-blue">Blue</span> — active in <span class="c-blue">edit</span> mode.
- <span class="c-red">Red</span> — active in <span class="c-red">delete</span> mode. **Nudge** has no red: it has nothing to remove.

The workflow is always the same: **turn a button blue or red, then pick the task** in the [check selector](/docs/the-task-list/#the-check-selector). TTM applies the action to that task.

While a button is blue or red, the selector says what will happen, for example *Edit owner*, *Remove reminder* or *Nudge the owner*; with every button off, it says *Tick a task*: pick a task there to tick or untick it.

|  | Button | <span class="c-blue">Blue (edit)</span> | <span class="c-red">Red (delete)</span> |
| :---: | :--- | :--- | :--- |
| <img class="inline-ic" src="/icons/nudge.png" alt="" /> | [**Nudge**](#nudge) | Remind the owner of the task now, with a mention in the channel. | — |
| <img class="inline-ic" src="/icons/owner.png" alt="" /> | [**Owner**](#owner) | Set or change the owner: one person or one role. With [Premium](/docs/premium/), several people too. | Remove the owner, and its reminder too. |
| <img class="inline-ic" src="/icons/tag.png" alt="" /> | [**Tag**](#tag) | Set the users and roles to notify, several at once. | Remove every tag on the task. |
| <img class="inline-ic" src="/icons/alertW.png" alt="" /> | [**Reminder**](#reminder) | Add or edit a reminder. | Remove the reminder. |
| <img class="inline-ic" src="/icons/api.png" alt="" /> | [**Webhook**](#webhook) <a class="premium-tag" href="/docs/premium/" title="Unlocked for every server during the beta">Premium</a> | Link a webhook to the task. | Remove the webhook from the task. |

After you use **Nudge**, **Owner**, **Tag** or **Reminder**, the button goes back to grey, or stays on for the next task: your server decides, with **Keep the state after a selection** in the **Behavior** menu of [/config app](/docs/configuration/#keep-the-state-after-a-selection).

## Nudge<img class="inline-ic" src="/icons/nudge.png" alt="" />

<picture class="screen-steps" data-schermata="channel-nudge">
  <img alt="Nudge, the first button of the second row, is blue. The check selector open above it says Nudge the owner and lists only the two tasks that have an owner: 3, owned by Leo, and 4, owned by Mia. The pointer is on 3 Post the rules. Then TTM's message in the channel, which mentions @Leo and shows the task." />
</picture>

**Blue** reminds the owner of a task right now. You click **Nudge** until it turns blue, then pick the task in the check selector, which lists only the tasks that have an owner and aren't done yet. TTM posts a message in the channel that mentions the owner, with the task's text.

It is the quick way when a reminder would come too late and a mention typed by hand wouldn't say which task you mean. Ticking and unticking the task to make it ring would change the list and its history: a nudge changes nothing in the task.

**Who is mentioned:** the owner, whether a person, a role or the role TTM created for several people. Your name in the message is plain text: it alerts nobody.

**There is no red**: a nudge, once sent, can't be taken back.

## Owner<img class="inline-ic" src="/icons/owner.png" alt="" />

<picture class="screen-steps" data-schermata="channel-owner">
  <img alt="Owner, the second button of the second row, is blue, and Leo is chosen in the menu under the buttons. The check selector open above says Take or assign a task: the pointer is on 3 Post the rules. Then the list, where Post the rules starts with @Leo, its owner." />
</picture>

**Blue** shows a menu under the buttons, labelled *Pick a task in the menu above to take it, or choose who gets it*.

**To take a task**, click **Owner** until it turns blue, then pick the task in the check selector without choosing anyone: it becomes yours, and the channel shows who took it.

**To give a task to someone**, pick the owner in the menu, confirm the selection, then pick the task. To give a task to several people, a [Premium](/docs/premium/) feature:

1. Click **Owner** until it turns blue.
2. Pick the people.
3. Confirm the selection: tap **Save** on mobile, or click outside the menu on desktop (see [Confirming a selection](#confirming-a-selection--desktop-vs-mobile)).
4. Pick the task in the check selector.
5. TTM creates the role (TTM1, TTM2…) and gives it to them.

**Whoever gets the task hears about it.** The notification in the channel mentions the new owner, so Discord notifies them: the person, or everyone in the role. When you take a task yourself, nobody is mentioned, because you already know. With [Notification mode](/docs/configuration/#notification-mode) set to *Notifications disabled*, no notification is posted, as for every other action.

What an owner can be, and the roles TTM creates: [Owners and tags](/docs/owners-and-tags/#owner-a-person-a-role-or-several-people).

**Red** removes the owner, and its reminder too: nobody is left to receive it. If the reminder hasn't fired yet, TTM asks you to confirm first.

## Tag<img class="inline-ic" src="/icons/tag.png" alt="" />

<picture class="screen-steps" data-schermata="channel-tag">
  <img alt="Tag, the third button of the second row, is blue, and Mia and the Coaches role are chosen in the menu under the buttons. The check selector open above says Tag yourself or choose the tags: the pointer is on 4 Stream the final. Then the list, where Stream the final ends with @Coaches and @Mia." />
</picture>

**Blue** shows a menu under the buttons, labelled *Pick a task in the menu above to tag yourself, or choose the tags*.

**To tag yourself**, click **Tag** until it turns blue, then pick the task in the check selector without choosing anyone: you join its tags, after the ones it already has. Pick a task where you are already tagged and you leave it: only you, the others stay. The channel shows what you did without mentioning you, because you already know.

**To tag others**, choose up to 25 users or roles in the menu, confirm the selection (see [Confirming a selection](#confirming-a-selection--desktop-vs-mobile)), then pick the task. Choose *Anna* and *@Devs*, and the task is tagged Anna and @Devs, nothing else: your choice **replaces** the task's tags.

**Red** removes every tag on the task.

### Confirming a selection — desktop vs mobile

The **Tag** and **Owner** menus let you pick several at once. These multi-select menus **don't apply a choice as soon as you tick it**: they wait for you to **confirm** the whole selection. Single-choice menus, like the check selector, apply as soon as you pick. How you confirm depends on the device:

- **On mobile**, a **Save** button appears under the open menu. Tap it to apply your picks.
- **On desktop**, there is **no Save button**. **Click anywhere outside the menu** to close it: closing the menu applies your selection. If your tags don't seem to apply, this is almost always the reason.

This matters most in live editing of tags or owner: on desktop, each click outside the menu saves one change.

## Reminder<img class="inline-ic" src="/icons/alertW.png" alt="" />

<picture class="screen-steps" data-schermata="channel-reminder">
  <img alt="Reminder, the fourth button of the second row, is blue, and the check selector open above it says Edit reminder: the pointer is on 4 Stream the final. Then the Set reminder for task 4 form, filled in with ten minutes from now: day, month, year, time and the time zone Europe/Rome." />
</picture>

Click **Reminder** <img class="inline-ic" src="/icons/alertW.png" alt="" /> until it turns **blue**. Then pick the task from the check selector: one that isn't ticked yet. TTM opens the **When** form, titled *Set reminder for task …*:

| Field | Format | Notes |
| :--- | :--- | :--- |
| **Day** | a number (1–31) | pre-filled |
| **Month** | a dropdown, in your language | no `dd/mm` ambiguity to worry about |
| **Year** | a number | pre-filled |
| **Time** | `HH:mm`, 24-hour | e.g. `15:30` |
| **Time zone** | an official zone name | pre-filled with *your* zone (until you choose one with `/my timezone`, the one of your Discord language, or the server's) |

Everything arrives pre-filled with **ten minutes from now**. Submit it, and the task shows the scheduled time. While the form is open, the list is locked for the others. Who gets the reminder, and the time zone: see [Reminders](/docs/reminders/#the-rules).

### Editing or removing

- **Edit** — click **Reminder** to blue and pick the task:
  - if the task already has a *repeating* reminder, or recurring reminders are on, you land on the summary card, with the current date and badge: change only what you need;
  - otherwise **When** opens, pre-filled with the current date;
  - the same date and recurrence the reminder already has change nothing: TTM tells you, and sends no notification.
- **Remove** — click **Reminder** until it turns **red** (delete mode), then pick the task. The reminder is removed.

<div class="callout"><div class="callout-t">Closing a form is not cancelling</div>A form closed with the ✕ leaves the list locked. Use <strong>Cancel</strong> on the <a href="#the-summary-card">summary card</a> when it's there; otherwise see <a href="/docs/the-task-list/#when-the-list-is-locked">When the list is locked</a>.</div>

## Webhook<img class="inline-ic" src="/icons/api.png" alt="" />

<picture class="screen-steps" data-schermata="channel-webhook">
  <img alt="Webhook, the last button of the second row, is blue, and the Scrim results webhook is chosen in the menu under the buttons. The check selector open above says Link webhook: the pointer is on 4 Stream the final. Then the list, where Stream the final has the Scrim results webhook on the line above it." />
</picture>

Webhooks are a [Premium](/docs/premium/) feature.

Click **Webhook** <img class="inline-ic" src="/icons/api.png" alt="" /> until it turns **blue**, pick the webhook from the selector that appears, then pick the task. From then on, completing or reopening that task fires the call. Click **Webhook** until it turns **red** and pick the task to remove the link.

The webhooks themselves are created with [/config webhook](/docs/config-webhook/), by whoever manages the server. In **Bulk update** the webhook of a task shows as a token: see [Webhooks in the text](/docs/writing-a-list/#webhooks-in-the-text).

## Limits and special cases

### Blue and red

- Until you've picked a task this way once, turning **Nudge** or **Reminder** blue or red sends you a message only you can see. It says which task to pick and what pressing the button again does. Once you've picked a task with a second-row button on, the message stops, on every server.
- With **Owner**, **Tag**, **Reminder** or **Webhook** red, the selector lists only the tasks that have something to remove: an owner, tags, a reminder or a webhook. A task made only of tags isn't listed, since without them it would have no text.
- If no task has anything to remove, the selector is off and says so, for example *No owner to remove*, and you get a note on how to add one.

### Nudge rules

- **One nudge every 30 minutes** for the same person in the same list, whoever sends it. If it's too early, TTM tells you when you can send another. The wait protects whoever receives the nudges, even when you nudge them for several tasks in a row.
- **A task of yours** gets no nudge: TTM says so. A nudge is for reminding someone else. If the owner is a role you belong to, it goes out.
- **No task to nudge:** the button stays grey and you get a note. A nudge needs a task with an owner, not done yet.
- **A role nobody can mention** in that channel alerts nobody, and TTM tells you how to fix it. That nudge doesn't start the 30-minute wait: once the role can be mentioned, you can nudge again right away.
- **The message follows Notification mode.** Like the other notifications, it is cleaned up as your [Notification mode](/docs/configuration/#notification-mode) says, but not while its task is open: it goes when the task is ticked or deleted, or when the list is rewritten, for example with Bulk update. It goes out even with *Notifications disabled*, because the nudge is the action itself. With the history on, a line in the list's thread says who nudged whom.
- **Who can use it:** whoever can use the second row, with the same permissions.

### Owner rules

A task that is already yours, or that someone else owns, stays as it is, and TTM tells you why. To take a task from someone else, choose yourself in the menu, confirm the selection, then pick the task: replacing an owner takes an explicit choice.

With **Keep the state after a selection** on, **Owner** stays blue after you take a task, and the menu stays empty: pick the next task to take it too.

- A task someone else owns loads its owner into the menu instead; for a role TTM created, the menu shows the people it gave the role to.
- Every change you confirm applies to that task at once.
- If you empty the menu, the owner is removed, and its reminder too, as in red mode.

To go back to taking tasks, click **Owner** until it's blue again.

### Tag rules

- A task holds up to 25 tags: on a full one, TTM tells you someone has to be removed first.

### With the state kept — two modes

With **Keep the state after a selection** on, in the **Behavior** menu of [/config app](/docs/configuration/#keep-the-state-after-a-selection), the button stays blue after each task. What Tag does then depends on what you pick first:

- **People first** means **assign**.
- **Task first**, with the menu still empty, means **live editing**.

So with the state kept, a task picked with the menu empty doesn't tag you: it opens live editing. To tag yourself there, pick the task, tick yourself and close the menu.

**Assign — pick people, then the task.** The task's tags become exactly your choice, as above. Your picks stay in the menu, so you can apply the same set to the next task, and the next, without choosing again.

**Live editing — pick the task, menu empty.** Turn Tag blue and pick the task you want to re-tag, without choosing anyone. This is not a mistake: the task's current tags load into the menu, already ticked. Now you edit that task directly:

- each time you close the menu, the task updates at once;
- untick someone and they leave the task; tick someone and they join it;
- there is no confirmation step, and nothing is overwritten: you adjust the existing set;
- untick everyone to remove all tags.

If you pick a different task, the editing moves there. Turn Tag off (grey) to finish: the next activation starts fresh.

### The summary card

With [recurring reminders](/docs/reminders/#repeating-reminders) on (a Premium feature), submitting **When** doesn't save yet. TTM shows you a private summary card with the date it understood, a **Recurrence** line and four buttons. The line says *none* for a single reminder, or shows the recurrence badge:

| Button | What it does |
| :--- | :--- |
| **Save** | Store the reminder exactly as the card shows it. When you edit an existing reminder, it turns on once you change something. |
| **Edit date** | Reopen **When**, pre-filled with the current values. |
| **Edit recurrence** | Open the repetition form, with its three menus: see [The repetition fields](/docs/reminders/#the-repetition-fields). For a single reminder it opens on 2 times, every 1 day. With **1 time** the reminder stays single. |
| **Cancel** | Drop the whole thing — the list is unlocked. |

<div class="callout"><div class="callout-t">Nothing is saved until you press Save</div>Editing the date or the recurrence only updates the card. You can change them as often as you need, and <strong>Cancel</strong> really cancels.</div>

With recurring reminders off, or on the Free plan, the card appears only when you edit a reminder that is **already recurring**, so that it keeps its repetitions: see [Repeating reminders](/docs/reminders/#repeating-reminders-and-the-plan). A new reminder goes straight through **When** and is saved as a single event.

## Where to go next

- [The list in the channel](/docs/the-task-list/) — the check selector, the first row and More.
- [From a message](/docs/from-a-message/) — a message of the chat becomes a task, or a new list.
- [Working on a list in the Activity](/docs/activity-list/) — the same five buttons, in the panel of a task.
- [FAQ](/docs/troubleshooting/#in-the-channel) — quick answers to the most common problems.
