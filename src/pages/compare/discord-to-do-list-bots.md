---
layout: ../../layouts/Articolo.astro
title: "Discord to-do list bots compared"
seoTitle: "Best Discord To-Do List Bots Compared (2026)"
description: "An honest comparison of Discord bots for to-do lists and tasks: Team Tasks Manager, Todo Bot, To-Do List Bot, Task Manager and Apollo, with sources."
updated: "By the team that makes Team Tasks Manager. Last checked: 15 December 2026."
---

We build Team Tasks Manager (TTM), so we are not neutral. We wrote this page to be useful anyway: it lists where other bots are the better pick, and every claim about another bot has a public source and a date.

## The short answer

For a shared checklist that lives in a channel, with owners, reminders and a live window inside Discord (an Activity), TTM is built for that. For a quick list with the least setup, Todo Bot or To-Do List Bot is enough. For a full project board inside Discord, look at Task Manager. For events with sign-ups, use Apollo: it is a calendar bot, not a task bot.

## Comparison table

How to read the table:

- **Yes:** the bot's own public pages say so.
- **Not stated:** its pages don't mention it, which is not proof it is missing.
- **Not checked:** we didn't look it up.

| Feature | TTM | Todo Bot | To-Do List Bot | Task Manager | Apollo |
|---|---|---|---|---|---|
| Shared task list in a channel | Yes | Yes | Yes | Yes, as a board | Not stated |
| Personal list | No | Partly: works in DMs | Yes | Not stated | Not stated |
| Assign a task to a person or role | Yes | Yes | Yes | Yes, to members | Not stated |
| Several owners on one task | Yes, on Premium | Yes (teams) | Not stated | Not stated | Not stated |
| Subtasks and task groups | Yes | Not stated | Not stated | Projects and milestones | Not stated |
| Reminders on a task | Yes, by direct message | Not stated | Not stated | Yes, for deadlines | Yes, for events |
| Repeating reminders | Premium | Not stated | Not stated | Repeating tasks | Yes, for events |
| Window inside Discord (Activity) | Yes | No | No | No | Not checked |
| Calendar, sign-ups, RSVP | No | Not stated | Not stated | Not stated | Yes |
| Kanban-style columns | No | Not stated | Not stated | Yes, also on a web board | Not stated |
| Webhook when a task changes | Premium | Not stated | Not stated | Not stated | Not stated |
| Interface languages | 7 | English | Several | 20+ | Not stated |
| Reads message text or the member list | No | No | Member list | Member list | Not checked |

Where the data comes from:

- **TTM:** our documentation.
- **The other bots:** their own pages, read on December 15, 2026 ([todo-bot.com](https://www.todo-bot.com/), To-Do List Bot's page on [app.xernerx.com](https://app.xernerx.com/bots/todo), Task Manager's page on [top.gg](https://top.gg/bot/602460094940184587), [apollo.fyi](https://apollo.fyi/)).
- **Activity and member list:** the flags each app declares to Discord, as shown by [discord.watch](https://discord.watch/) on November 18, 2026.
- **Todo Bot's language and its limit of 13 tasks:** our notes of November 17, 2026, not re-read.

TTM's plan limits are on the [Premium](/premium/) and [Known limits](/docs/known-limits/) pages.

## Ease of use

Apollo is left out here: it plans events and has no task lists.

| | TTM | Todo Bot | To-Do List Bot | Task Manager |
|---|---|---|---|---|
| Commands to create and use a list | One: `/create-list` | One: `/list` | `/list` and `/item`, with 12 subcommands | `/task`, with 23 subcommands |
| Tick a task | Pick it in the menu under the list | A click on the list | `/item status` | `/task status` |
| Add tasks to a list | **Bulk update**: a form with one line per task; or **Add to a list** on a message | **Add new item** on the list | `/item add`, or **Add to List** on a message | `/task create` |
| Command names in your language | Yes: `/create-list` in six languages | Not stated | Not stated; replies follow your language | Not stated; the bot speaks 20+ languages |

TTM and Todo Bot work the same way: one command makes the list, then the team clicks on the list itself. To-Do List Bot and Task Manager work through commands: there is more to learn, and everything can be typed. Task Manager also shows the tasks on a web board, outside Discord.

Where the data comes from:

- **Commands:** the five most used that each app's page in Discord's App Directory shows ([TTM](https://discord.com/discovery/applications/1531611457152618516), [Todo Bot](https://discord.com/discovery/applications/1344124592616247409), [To-Do List Bot](https://discord.com/discovery/applications/782105629572464652), [Task Manager](https://discord.com/discovery/applications/602460094940184587)), read on December 15, 2026.
- **How a task is ticked or added:** [todo-bot.com](https://www.todo-bot.com/), [app.xernerx.com](https://app.xernerx.com/bots/todo) and Task Manager's page on [top.gg](https://top.gg/bot/602460094940184587), read the same day.
- **TTM:** [The list in the channel](/docs/the-task-list/) and [Commands](/docs/commands/#command-names-in-your-language).

## Choose TTM if…

- the list should sit in a channel where everyone sees it, and update when someone ticks a box;
- after `/create-list`, the team works with clicks and has no commands to learn;
- tasks need an owner, and the owner should get a reminder at a set time, with Done and Snooze in the message;
- you want to open the list in a window inside Discord and work on it live with your team (the Activity);
- you want tasks with subtasks, clones of a list across channels, or a list exported to a file;
- you prefer a bot with no privileged intents: TTM doesn't read chat messages or the member list;
- your team doesn't speak English first: the bot and the Activity come in seven languages.

TTM is not the best pick if you want a personal list in your DMs, a calendar of events, or a kanban board. A list holds at most 50 tasks, subtasks included, and 4000 characters ([Known limits](/docs/known-limits/)), so very large backlogs belong elsewhere.

## Choose Todo Bot if…

- you want the simplest start: one `/list` command;
- you want to assign a whole list or single items to users, roles or teams, and see who completed what;
- you want to use it in direct messages too.

Todo Bot does less: its site doesn't mention reminders, and our November 2026 notes found a limit of 13 tasks per list and one language.

## Choose To-Do List Bot if…

- you want both a personal list that follows you across servers and lists for the server;
- you need to assign items to people, in a bot that adapts to your language or your server's.

Its public page lists reordering and priorities as "coming soon" and doesn't mention reminders or due dates.

## Choose Task Manager if…

- you need a project board inside Discord: columns, deadlines with reminders, repeating tasks, comments and files, projects and milestones;
- you also want your tasks on a web Kanban board, outside Discord;
- the team is comfortable with a larger command set.

That is more than TTM offers for project work.

## Choose Apollo if…

- you plan events: sign-ups, waitlists, recurring events, event reminders, Google Calendar sync.

Apollo's site doesn't mention task lists.

## Also worth a look

KanbanCord brings kanban boards to Discord, for teams that think in columns rather than checklists. It is open source.

## How we compared

- We read each bot's public site, documentation or directory page on December 15, 2026, with no logins and no private data. Where a page says nothing about a feature, the table says "Not stated", not "No".
- Facts we did not re-read are marked, with the date of our earlier notes.
- We picked bots people meet when they search for to-do list and task bots in Discord, plus one calendar bot to show where a task bot stops.
- Server counts are left out: directories show installations, not use.
- We update this page when a bot changes, and we retire it when it gets old. Spot a mistake? [Tell us](/docs/community/) and we'll fix it.

New to lists in Discord? Start with [how to make a to-do list in Discord](/guides/to-do-list-in-discord/). Want to try TTM? [Add it to your server](/invite) or read [Getting started](/docs/getting-started/).
