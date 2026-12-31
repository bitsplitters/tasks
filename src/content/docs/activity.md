---
title: The Activity
seoTitle: "A To-Do List Activity for Discord"
description: Open a list in a window inside Discord, where your team works on it together and sees every change as it happens.
group: In the Activity
place: activity
order: 1
---

The **Activity** opens a list in a window inside Discord, on desktop and on mobile. Several people work on it at once, one at a time on the same task, and see every change live. When the last one leaves, the list goes back to its channel with a summary of what changed. It speaks your Discord language if TTM does, English otherwise.

This page is about getting in and out. How you work on the list once inside: [Working on a list in the Activity](/docs/activity-list/).

## Four ways in

- **From a list in a channel** — press **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, the first button under the list. That list opens. See [Open a list in the Activity](#open-a-list-in-the-activity).
- **From the message bar** — in a text channel, open Discord's **App Launcher**, pick Team Tasks Manager, then **Launch**. See [The home of the channel](#the-home-of-the-channel).
- **From a voice call** — press the call's Activities button and pick Team Tasks Manager.
- **From someone already inside** — press **Join the Activity** under the list, Discord's **Join** on their profile, or the invite they send you. See [Join the others](#join-the-others).

The App Launcher and the voice call open the home of the channel, with all its lists: you pick one there, or create a new one.

## Open a list in the Activity

<picture class="screen-steps" data-schermata="activity-open">
  <img alt="The list in the channel, with the pointer on Activity, the first button under it. Then the Activity window with the same list: a box to tap for each task and, under the list, its buttons and the reminder to leave with Exit." />
</picture>

Press **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, the first button of the [first row](/docs/the-task-list/#row-1--acts-on-the-whole-list), in a text channel or in the chat of a voice channel. An older list gets the button the first time it changes.

If the Activity is already open in that channel, **Activity**, or **Join the Activity**, takes the window you have open to the list. A list you were in alone goes back to the channel, as with **Home**.

## Join the others

<picture class="screen-steps" data-schermata="activity-join">
  <img alt="The list in the channel while it is in the Activity: the last line says This list is being worked on in the Activity, and under the list there is only Join the Activity, with the pointer on it. Then the Activity window with the same list." />
</picture>

While a list is in the Activity, its message keeps a single button, **Join the Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, and the last line says <img class="inline-ic" src="/icons/activity_blue.png" alt="" /> *This list is being worked on in the Activity*. Discord's **Join**, on the profile of someone inside, works too. Nothing changes the list from the channel meanwhile.

To bring someone in, press **Invite** <img class="inline-ic" src="/icons/invite.png" alt="" />, at the top right of the home and of every list. Discord opens its own window, where you pick friends or a channel to send the invite to.

## Your status on Discord

While you're in the Activity, your Discord profile shows Team Tasks Manager with *Planning tasks with the team*, in your language. It says nothing about the list, the server or the channel.

Discord asks you first, in the window where you let TTM know who you are. If you say no, the Activity offers you a second request, which only confirms who you are: if you accept it, the Activity opens without that line.

## The home of the channel

<picture class="screen-steps" data-schermata="activity-home">
  <img alt="The list in the Activity, with the pointer on Home, at the top left. Then the home of the channel, with #scrims as its title, News, Invite and the gear at the top right, and New list under the title. Under Now in the Activity, Saturday tournament with 0/6; under In the channel, Monthly league with 3/8 and Prizes and sponsors with its box ticked and 5/5." />
</picture>

When you start from the **App Launcher** or from a **voice call** (see [Four ways in](#four-ways-in)), TTM opens the home of the channel, with the channel's name as its title. Threads, forum posts, announcement channels and stages are left out. The home has three parts:

- **New list**, under the title — a task list or a [list of lists](/docs/activity-lists-of-lists/#create-one-from-the-home). A task list is a title and the tasks, written as in [Create your first list](/docs/getting-started/#2-create-your-first-list), created here and already in the Activity.

  The summary that follows it back to the channel starts with its creation, and can mention the owners of its tasks: see [When a list is created](/docs/configuration/#when-a-list-is-created). Files are imported with `/create-list`, in the channel.
- **Now in the Activity** — the lists already open, and who is editing them. Tap one to join.
- **In the channel** — the lists, newest first. When the channel has lists of lists, this part splits in two: **Lists of lists** first, by title, then **Task lists**. Every line shows how much is done, with the icon at the start and the tasks done at the end. Tap a list to read it, then **Bring into the Activity**. A list of lists opens read-only, with **Edit** to arrange it: see [List of lists in the Activity](/docs/activity-lists-of-lists/).

The **Home** <img class="inline-ic" src="/icons/home.png" alt="" /> button, at the top left of every list, takes you back there.

At the top right, here and on every list, **News** <img class="inline-ic" src="/icons/news.png" alt="" /> opens the latest news from TTM. Until you have read it, a golden light sweeps across the icon. With the device's «reduce motion» setting on, the light stays still. Under the news, **Discord server** opens our support server.

## Back to the channel

<picture class="screen-steps" data-schermata="activity-exit">
  <img alt="The list in the Activity, with the pointer on Exit, the last button of the first row. Then the window Exit the Activity: Someone else is working on the list with you. You can leave on your own and let the others carry on, or bring the list back to the channel for everyone. Under it, what stays in the channel: Clone, Download, Seal, Delete and the import from a file. At the bottom, Bring back to the channel for everyone and, in blue, Leave on your own." />
</picture>

**Exit** brings the list back when you are alone. With others, you choose:

- **Leave on your own** — the others go on;
- **Bring back to the channel for everyone** — the Activity closes for all.

The list also goes back 30 seconds after the last person leaves, closing the window or locking the phone included. **Exit** and **Home** do it at once.

Then a **summary** follows, one line per change with who made it: in the channel as your [Notification mode](/docs/configuration/#notification-mode) says, and in full in the thread of the [history](/docs/configuration/#history-tracking). It uses the language of whoever brought the list into the Activity.

## What stays in the channel

**Clone**, **Download**, **Seal**, **Delete** and the import from a file: see [List actions](/docs/list-actions/).

An admin can still **Delete**, **Seal** or **Regenerate** a list in the Activity from [`/config lists`](/docs/config-lists/). Delete removes it for the people inside too; Seal brings it back to the channel first.

## Your settings

<picture class="screen-steps" data-schermata="activity-settings">
  <img alt="The list in the Activity, with the pointer on the gear, at the top right. Then the window Settings. Under For you, everywhere, Time zone is set to Rome, UTC+1, with Chosen by you: it applies in the channel and in every server too, and Remove my time zone next to it. Under On this device, Text size and Theme are on Match Discord, Spaced rows is off, and so is Remember me on this device, with the reason why TTM asks, then Only for you, on this device. At the bottom, Close." />
</picture>

The gear at the top right has two groups. Under **For you, everywhere**, **Time zone** is your time zone, the same as [/my timezone](/docs/my-timezone/): TTM proposes it in the channel and in every server too, and **Remove my time zone** forgets it.

Under **On this device**, **Text size**, **Theme** and **Spaced rows**, more room to tap on a phone, apply only to you, on that device.

**Remember me on this device** is off until you turn it on. Each time it opens, the Activity asks Discord for the authorization that confirms your identity. With this option on, the authorization is kept on your device for up to 7 days and opening takes less time: on a phone, about 1 second instead of 5. The Activity asks you once, at the bottom of the home or of the list. You can turn it off here at any time: the saved authorization is deleted immediately.

## Limits and special cases

### When the list doesn't open

If the window doesn't connect within 30 seconds, TTM warns you and the list stays in the channel.

The button follows the rules of the rest of the list, such as the [permissions synced](/docs/configuration/#sync-permissions) in `/config app`. TTM also refuses, in a message only you can see:

- without Discord's *Use Activities* permission on the channel, which an admin grants in the channel's *Permissions*;
- where TTM is missing the *View channel* or *Read message history* permission: its message says which one, and how to add it;
- while the database isn't responding;
- where Discord doesn't offer the Activity in your region: the list keeps working in the channel;
- when your plan has no free place: see [How the three places work](/docs/premium/#how-the-three-places-work).

### In a voice channel

In the chat of a voice channel, pressing **Activity** also connects you to the call, because that's where Discord opens the Activity. When you leave the Activity, you stay in the call until you disconnect.

### Inviting others

It needs Discord's *Create Invite* permission on the channel: without it, TTM tells you so on the button, and how an admin grants it.

### Which lists the home shows

The home shows only this channel's lists, never those of other channels: see [Known limits](/docs/known-limits/#the-activity).

### When the database isn't responding

No list enters the Activity, and the home hides **New list**. A list already in it turns read-only until the database is back, and a strip offers to bring it back to the channel.

## Where to go next

- [Working on a list in the Activity](/docs/activity-list/) — the boxes, the panel of a task, and who is editing what.
- [List of lists in the Activity](/docs/activity-lists-of-lists/) — arrange a list of lists by dragging its lines.
- [The list in the channel](/docs/the-task-list/) — every button under the list, in the channel.
- [What Premium unlocks](/docs/premium/) — the places on your plan, and what the paid plan adds.
- [FAQ](/docs/troubleshooting/#in-the-activity) — quick answers to the most common problems.
