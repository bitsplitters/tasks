---
title: From a message
description: "Turn a message into a task of a list, or into a new list, from the message's Apps menu."
group: In the channel
place: channel
order: 3
---

Plans often start in the chat: someone writes what needs doing, and the message scrolls away. TTM turns that message into a task, or into a whole list, without copying it by hand. Right-click the message, or press and hold it on your phone, then open **Apps**: there you find **Add to a list** and **New list from message**.

Both work on any message with text, yours or someone else's. The message stays as it is: TTM doesn't react to it or reply to it.

## Add to a list

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/from-message-add-mobile.png" width="454" height="625" />
  <img src="/screens/from-message-add-desktop.png" width="868" height="458" loading="lazy" alt="Mia's message in Discord with its menu open: Apps is highlighted, and in the menu beside it the pointer is on Add to a list. Then TTM's notification in the channel, Mia: I added a task from a message. Below, with Mia as its author, the new task: 5 Don't forget to order pizza for the final (link)." />
</picture>

The message becomes a task at the bottom of a list in the channel, with a link back to the message.

With **one list** in the channel, the task goes straight into it. With **more lists**, TTM asks which one: the menu shows them from the most recently changed, each with how many tasks are done. The notification in the channel says so, as for the other actions on a list.

**Only the lists of this channel.** Lists of other channels don't show up. The task stays next to the conversation it comes from: whoever reads the list finds the message in the same channel. Another channel can also have its own permissions, with lists you can't see or use.

The task is the text of the message:

- **On one line.** Line breaks become spaces.
- **With a link back.** The task ends with *(link)*: click it to open the message. In **Bulk update** it reads `[link](🔗1)`, like any other [link](/docs/writing-a-list/#links-and-emoji-by-name).
- **As it was written.** An `@name` typed by hand, a `#` or a date stay text: the task gets no owner and no reminder. Real mentions of people and roles become [tags](/docs/owners-and-tags/#tags), and nobody is notified.
- **Discord dates written out.** A Discord date in the message, such as `<t:1765213200:F>`, becomes a written date in your time zone, so it doesn't vanish.
- **Up to 1000 characters**, the most a task holds, link included. A longer message is shortened with «…», and a message only you can see tells you.

The task has no owner and no reminder: add them with the [second row](/docs/channel-tasks/#the-second-row) under the list. The [notification](/docs/configuration/#notification-mode) goes out as for any change to the list, and with the timeline on, a line in the list's thread says who added a task from a message.

### When it doesn't add

TTM tells you why, in a message only you can see:

- **There's no list in the channel.** Create one with `/create-list`, or use **New list from message**. A thread never has one: lists don't live in threads.
- **The message has no text**, only an image, an embed or a sticker.
- **The message is a TTM list.** A list can't become a task.
- **The list is full**: there's no room for another task.
- **Someone else is editing the list.** Try again when they're done.
- **The list is open in the Activity.** Add the task there, or try again later.
- **The list isn't there any more**: it was deleted or sealed after the menu showed it.
- **The menu has expired.** It lasts 15 minutes: use **Add to a list** on the message again.
- **You can't use TTM in this channel**, by the server's [permissions](/docs/configuration/#sync-permissions).

## New list from message

<picture class="screen-steps">
  <source media="(max-width: 640px)" srcset="/screens/from-message-new-mobile.png" width="454" height="939" />
  <img src="/screens/from-message-new-desktop.png" width="868" height="546" loading="lazy" alt="Leo's message in Discord, a title and a list with a subtask, with its menu open: Apps is highlighted, and the pointer is on New list from message. Then the Create your activities list form, filled in with the message: the title Saturday tournament and one task per line, the subtask indented and the link back to the message on the first task." />
</picture>

The message becomes a new list, one task per line.

The creation form of `/create-list` opens, filled in with the message. Fix what you need and submit: the list appears in the channel, as with `/create-list`. The form opens straight away, even if your server shows the explanation first: the text is already there.

How the form is filled in:

- **The title.** If the message has several lines and the first isn't an item of a list, the first line becomes the title, without a colon at the end. Otherwise the title is empty: write one, the form needs it. A title longer than 90 characters is shortened.
- **The tasks.** Every other line that isn't empty becomes a task. The bullets `*` and `•` and the numbers `1.` and `1)` become a dash `-`; a line without one gets it.
- **Subtasks.** An indented item becomes a subtask of the one above, as in [Tasks and subtasks](/docs/writing-a-list/#tasks-and-subtasks). The first task can't be a subtask.
- **Headings and quotes** lose their sign. Empty lines go.
- **Mentions** of people and roles become tags. A mention followed by a colon at the start of a line, like `@Ava: book the room`, makes that person the [owner](/docs/writing-a-list/#owners-the-mention-with-a-colon): check it in the form before you save.
- **The link back** to the message ends the first task.

The text stops at the last whole line that fits the form's 4000 characters. The other limits of a list, 50 tasks and the length of a message, are checked when you save, with their usual messages.

### When the form doesn't open

- **The message has no text.**
- **The message is a TTM list.** To copy it, use **Clone list** in **More**.
- **The message is in a thread.** Lists live in text channels and in the chat of voice channels.
- **You can't use `/create-list` in this channel**, by the server's [permissions](/docs/configuration/#sync-permissions). Whoever manages the server can also limit the two commands in *Server Settings → Integrations*.

## Where to go next

- [Editing a list by hand](/docs/writing-a-list/) — what the text of a list can hold.
- [Editing a task in the channel](/docs/channel-tasks/) — owner, tags and reminder for the new task.
