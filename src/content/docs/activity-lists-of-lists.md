---
title: List of lists in the Activity
description: Arrange a list of lists by dragging its lines, or create one from the home of the channel.
group: In the Activity
icons: [task_list]
place: activity
order: 3
premium: true
---

A team with many lists loses sight of them: each one lives in its own channel, and nobody sees the whole picture. A **list of lists** gathers them in one place, alone or in groups, with how much of each is done. In the Activity you arrange it without writing: you drag its lines into place. To read it, the message in the channel is enough: see [List of lists in the channel](/docs/lists-of-lists/).

It is a Premium feature: see [Premium](#premium) at the bottom.

## Ways in

<picture class="screen-steps" data-schermata="activity-lol-open">
  <img alt="The home of #scrims in the Activity: New list, then Now in the Activity with Saturday tournament, 0/6. Under it Lists of lists, with Events, 8/19, and the pointer on it. Then Task lists, with Monthly league, 3/8, and Prizes and sponsors, 5/5. Then the page of Events: Home at the top left, News, Invite and Settings at the right. Under the title, the group Tournaments in bold, with its two lists indented under it, Saturday tournament and Monthly league, then Prizes and sponsors on its own, small and grey because it's complete. Each list ends with a small ↗. Below, the bar and the blue Edit button." />
</picture>

- **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, under the list of lists in the channel — the Activity opens straight on it, in the editor if nobody is editing it.
- **The home of the channel** — the lists of lists have their own part, **Lists of lists**, above the task lists. Each one shows its title, its icon and the tasks done of all its lists. Tap one to see it, with **Edit** under it.
- **Join the Activity** <img class="inline-ic" src="/icons/activity.png" alt="" />, under a list of lists someone is arranging — you get in and follow it, read-only, until they are done.

The home shows only the lists of its channel: a list of lists is how you see the lists of the whole server from one channel.

## What the page shows

The same lines as the message in the channel. Each line is a list: an icon that shows how much of it is done, its title, then a small ↗ that takes you to its message, even in another channel. A list from another channel has the channel's name after its title. A group is its name in bold, with its lists indented under it and an icon that adds them up.

With [Completed tasks and lists dimmed](/docs/configuration/#completed-tasks-and-lists-dimmed) on, a complete list is small and grey, as a completed task. The bar at the bottom counts the done tasks of every list against their total. The icons are those of the channel: see [What the message shows](/docs/lists-of-lists/#what-the-message-shows).

## Edit it

<picture class="screen-steps" data-schermata="activity-lol-edit">
  <img alt="The page of Events with the pointer on Edit. Then the editor: the Title field with Events, then one line per row, each with the six dots of its handle at the left and × at the right. Tournaments, with its name in bold, then Saturday tournament and Monthly league indented under it, then Prizes and sponsors. At the bottom, two grey buttons with an icon, a folder with a plus and a sheet with a plus, then Cancel and Save, which is off." />
</picture>

**Edit** turns the page into the editor. In the Activity one person at a time arranges a list of lists: the others see it read-only, kept up to date, until it is free again. **Save** redraws the message in the channel; **Cancel** leaves it as it was.

## Arrange it

- **The title** is the field at the top.
- **Drag** a line by its handle, at its left, with the mouse or a finger. On the keyboard, focus the handle and use ↑ and ↓. A line shows where it lands, indented when the list goes into a group.
- **A group brings its lists along.** A list dropped under a group's name goes into the group; at the end of a group, move it to the left to take it out.
- **×** takes a line away. A list goes back among the unused ones; a group leaves its lists out of the groups.

The two buttons with an icon stay at the bottom with **Cancel** and **Save** while the lines scroll. **Save** stays off until something changes, and while a rule of [When it doesn't save](/docs/lists-of-lists/#when-it-doesnt-save) doesn't hold.

### Add a list

<picture class="screen-steps" data-schermata="activity-lol-add">
  <img alt="The editor of Events with the pointer on the button with a sheet and a plus. Then the same editor, darkened, with a sheet over its bottom: UNUSED LISTS, with × to close it, the field Search by title or channel, then Test list and Draft, each with · #staff after its title, its handle at the left and + at the right." />
</picture>

**Unused lists** holds the task lists of the server that aren't in the list of lists yet. On a wide window it stays beside the lines; on a phone it opens in a sheet, from the button with a **sheet and a plus**. Search by title or channel, then drag a list into place, or press **+** to put it at the bottom.

### Add a group

<picture class="screen-steps" data-schermata="activity-lol-group">
  <img alt="The editor of Events with the pointer on the button with a folder and a plus. Then the same editor with a new line at the bottom: an empty box, the field Group name with a red border, and × at the right. Under it: A group needs at least one list: drag one under its name, or remove the group. Save is off." />
</picture>

The button with a **folder and a plus** adds a group at the bottom and opens its name. Until a list is under it, its line says why **Save** stays off: drag a list under its name, or remove the group.

## Create one from the home

<picture class="screen-steps" data-schermata="activity-lol-create">
  <img alt="The New list dialog: List type, with Task list in blue and List of lists in grey, and the pointer on List of lists. Under them List Title, empty, and List of activities, with three example lines. Then the same dialog with List of lists in blue: List Title, empty, then There are no lists yet. Add the first one from Unused lists. At the bottom, the folder and sheet buttons, Cancel and Create, which is off." />
</picture>

**New list**, in the home of the channel, asks first for the **List type**: **Task list** or **List of lists**. For a list of lists you get the title and the same editor, empty, with the two buttons at the bottom. Add the lists, then press **Create**: the list of lists is born in the channel of the Activity, and the page goes to it.

## It updates by itself

While the Activity is open, the lines follow their lists: icons and titles change as the lists are ticked or renamed, in the editor, on the page and in the home. The order you chose never changes. A list deleted in the meantime leaves the lines, and the strip at the top names it.

The message in the channel waits for **Refresh**: see [It doesn't update by itself](/docs/lists-of-lists/#it-doesnt-update-by-itself).

## Limits and special cases

### Who is editing

Whoever opens a free list of lists from **Activity** under its message, or presses **Edit**, takes it. The others see its lines read-only, with *Editing: Marco* under them. Meanwhile the message in the channel keeps its lines and links, with only **Join the Activity** under them, and its last line says *Being edited in the Activity: Marco*.

When the list of lists is free again, **Edit** lights up for everyone looking at it: the first who presses it takes it. The turn ends with **Save** or **Cancel**, after 30 seconds without a touch (a warning comes at 20), or when the connection drops and doesn't come back within 30 seconds. Whoever is done stays on the list of lists, and **Home** <img class="inline-ic" src="/icons/home.png" alt="" /> goes back to the home.

In the channel there are no turns: two people can open **Edit** together, and whoever saves second is told. See [Editing and deleting](/docs/lists-of-lists/#editing-and-deleting).

### Lines and titles

- A line never wraps: on a narrow screen, a long title ends with «…», and the ↗ after it stays in sight.
- The ↗ leaves the Activity: Discord asks before opening the message.
- The title and a group's name take up to 90 characters.
- The list of lists holds up to **40** lists. The same list can be in several lists of lists.

### If the database is unreachable

In the Activity a list of lists doesn't open, and can't be created. An editor already open stays as it is, without updates, and can't save until the database is back.

### Premium

TTM is **fully unlocked during the beta**, so this doesn't apply yet. After the beta, on the Free plan, you can't create or edit a list of lists, nor open it in the Activity. The ones you have stay in the channel: you can still look at them, follow their links, refresh them and delete them.

A list of lists doesn't take one of your plan's places, and showing a list doesn't count as working on it: see [How the three places work](/docs/premium/#how-the-three-places-work).

## Where to go next

- [List of lists in the channel](/docs/lists-of-lists/) — create one with a command, how the lines are written, what the message shows.
- [The Activity](/docs/activity/) — how to get in, the home of the channel, and back to the channel.
