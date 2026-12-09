---
title: List of lists in the channel
description: "One message that gathers task lists of the server, even from other channels, with how much of each is done."
group: In the channel
icons: [task_list]
place: channel
order: 4
premium: true
---

A team with many lists loses sight of them: each one lives in its own channel, and nobody sees the whole picture. A **list of lists** is one message that gathers them, alone or in groups, with how much of each is done. Each line takes you to its list in one click. In the [Activity](/docs/activity-lists-of-lists/) you arrange it by dragging the lines.

It is a Premium feature: see [Premium](#premium) at the bottom.

## Create one

<picture class="screen-steps" data-schermata="lists-create">
  <img alt="Discord's message field with /create-list and the type option to fill in. Above it, the option's description, What to create: a task list, the usual one, or a list of lists, then its two values, Task list and List of lists. The pointer is on List of lists. Then, with the command sent, the New list of lists form as it opens: Title, empty, with the hint For example: Project Alpha; the rules for the lines; The list of lists, empty; Unused lists, which isn't saved, with the server's lists. First the three of the channel, Saturday tournament, Monthly league and Prizes and sponsors, then Test list and Draft, with · #staff after the title. Each line is a list with its number after 📋, like - [Monthly league](📋2)." />
</picture>

Run `/create-list` and set its **`type`** option to **List of lists**. The form opens straight away, with three fields:

- **Title** — up to 90 characters, as for a task list.
- **The list of lists** — the lists it shows, in order. It starts empty.
- **Unused lists** — the task lists of the server that aren't in it yet. First those of the channel, then the others, from the most recently changed. A list from another channel has the channel's name after its title.

Move the lines you want from **Unused lists** to **The list of lists**, then submit: the list of lists appears in the channel. **Unused lists** is never saved: it is only where you take the lines from.

You can also create one in the Activity, without writing: see [Create one from the home](/docs/activity-lists-of-lists/#create-one-from-the-home).

## How the lines are written

- **A list** reads `- [Backend](📋4)`. The number after 📋 is the list's number in the server. The text between brackets is only there for you to read: when you save, TTM writes the real title.
- **A list by its link.** Paste the link of a list's message: right-click the message, then *Copy Message Link*. It works on its own or inside a markdown link, with or without `- ` in front.
- **A group** is a line without a link, with or without `- ` in front, up to 90 characters. The lists indented under it belong to it.
- **Indenting** is a space or a tab at the start of the line, as for [subtasks](/docs/writing-a-list/#tasks-and-subtasks).
- **Empty lines** are skipped.

```
Sprint 12
  - [Backend](📋4)
  - [Frontend](📋5)
- [Ideas](📋7)
```

Here **Sprint 12** is a group with two lists, and **Ideas** is a list on its own. The same list can be in several lists of lists.

## What the message shows

<picture class="screen-steps" data-schermata="lists-message">
  <img alt="The list of lists Events in the channel. Under the title, the group Tournaments in bold, with a red battery. Its two lists are indented under it: Saturday tournament, with an empty box, and Monthly league, with an orange battery. Then Prizes and sponsors on its own, small and grey, with a ticked box, because it's complete. Each list ends with a small ↗. The last line reads Updated 5 minutes ago. Below, the bar, filled to 40%, and four blue buttons: Activity, Edit, Refresh and More." />
</picture>

Each line is a list: an icon, its title, then a small ↗ that takes you to its message, even in another channel. A group is its name in bold, with its lists indented under it. Titles always come from the lists themselves: rename a list and the list of lists follows, at the next redraw.

The icon shows how much of the list is done:

| Done | Icon |
| :--- | :--- |
| Nothing | <img class="inline-ic" src="/icons/checkbox_empty.png" alt="" /> <span>empty box</span> |
| 10–20% | <img class="inline-ic" src="/icons/battery_10.png" alt="" /> <img class="inline-ic" src="/icons/battery_20.png" alt="" /> red |
| 30–40% | <img class="inline-ic" src="/icons/battery_30.png" alt="" /> <img class="inline-ic" src="/icons/battery_40.png" alt="" /> orange |
| 50–70% | <img class="inline-ic" src="/icons/battery_50.png" alt="" /> <img class="inline-ic" src="/icons/battery_60.png" alt="" /> <img class="inline-ic" src="/icons/battery_70.png" alt="" /> yellow |
| 80–90% | <img class="inline-ic" src="/icons/battery_80.png" alt="" /> <img class="inline-ic" src="/icons/battery_90.png" alt="" /> green |
| All | <img class="inline-ic" src="/icons/checkbox_marked.png" alt="" /> <span>ticked box</span> |

A group adds up the tasks of its lists, so its box is ticked only when all of them are complete.

The bar at the bottom counts the done tasks of every list against their total. The last line says when the message was drawn, as *Updated 5 minutes ago*.

## It doesn't update by itself

In the channel, a list of lists shows the lists as they were when it was drawn. A list ticked, renamed or deleted afterwards shows as it was until someone presses **Refresh**. Redrawing every list of lists at each change would spend requests that Discord limits for the whole bot, across all its servers.

In the Activity it does update by itself: see [It updates by itself](/docs/activity-lists-of-lists/#it-updates-by-itself).

The message is also redrawn when it is created, when someone saves **Edit**, and by **Regenerate** in `/config lists`.

## The buttons

|  | Button | What it does |
| :---: | :--- | :--- |
| <img class="inline-ic" src="/icons/activity.png" alt="" /> | **Activity** | Opens the list of lists in the Activity, to arrange it by dragging: see [List of lists in the Activity](/docs/activity-lists-of-lists/). |
| <img class="inline-ic" src="/icons/edit.png" alt="" /> | **Edit** | The title and the lists, in the same form as at creation, with the lines it holds now. |
| <img class="inline-ic" src="/icons/refresh.png" alt="" /> | **Refresh** | Redraws the message with the lists as they are now, titles and progress. It changes nothing, so anyone who sees the message can press it. |
| <img class="inline-ic" src="/icons/other.png" alt="" /> | **More** | The Guide and the news, then **Unlock** and **Delete** when they apply. |

One person at a time edits a list of lists, in the channel or in the Activity. Until they finish, the others can't edit it.

**Delete**, in **More**, asks for a confirmation, then removes the message and the list of lists. The lists it gathers stay untouched in their channels.

## In /config lists

Lists of lists come first in `/config lists`, by title, with **📋 list of lists** next to their channel. **Regenerate** posts the message again at the bottom of its channel, drawn from TTM, and removes the old one if it is still there. **Delete** works as for a task list, alone or with others.

## Limits and special cases

### When it doesn't save

TTM saves nothing and lists every problem with its line. The message gives you back your text, with the wrong lines marked, so you don't lose it:

- a group without lists under it;
- an indented group: groups don't go inside each other;
- an indented list without a group above it;
- a line that isn't a list of this server, or that is a list of lists;
- the same list twice;
- no list at all, or more than **40**;
- a group name longer than 90 characters;
- a message too long even with the titles shortened: see [Known limits](/docs/known-limits/#lists-of-lists).

### The lines and the message

- When the server has more lists than **Unused lists** can hold, its last line says how many are missing: add those by their link.
- The icon rounds down: a list at 99% shows 90%, and a list with at least one task done shows at least 10%.
- When the message is redrawn, a list that was deleted loses its line, and a group left without lists disappears.
- A list of lists can't be sealed: in `/config lists` its button skips **Seal**.

### Editing and deleting

- If the **Edit** form was closed without saving, anyone can turn **Edit** back on with **Unlock**, in **More**.
- If the list of lists changed while your form was open, TTM doesn't save it: the message shows the list of lists as it is now. Open **Edit** again and redo your changes from there.
- Whoever can edit a task list in the channel can edit a list of lists, by the server's [permissions](/docs/configuration/#sync-permissions).
- **Delete** needs *Manage Messages*, as for a task list.
- Deleting the message by hand is not the same as **Delete**: the list of lists stays in TTM, and [`/config lists`](/docs/config-lists/) can bring it back with **Regenerate**, or delete it.

### If the database is unreachable

TTM refuses to create, edit or refresh a list of lists, and says why: the list of lists and the progress of its lists are kept in the database. Try again in a few minutes. The message stays in the channel as it was.

### Premium

TTM is **fully unlocked during the beta**, so this doesn't apply yet. After the beta, on the Free plan, you can't create or edit a list of lists, nor open it in the Activity. The ones you have stay: you can still look at them, follow their links, refresh them and delete them.

A list of lists doesn't take one of your plan's places, and showing a list doesn't count as working on it: see [How the three places work](/docs/premium/#how-the-three-places-work).

## Where to go next

- [`/config lists`](/docs/config-lists/) — bring back a list of lists whose message was deleted.
- [Known limits](/docs/known-limits/#lists-of-lists) — 40 lists, and titles shortened to fit.
