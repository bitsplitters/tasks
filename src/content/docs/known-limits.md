---
title: Known limits
description: The ceilings on lists, tasks, reminders and more — most come from Discord itself, and how to work within them.
group: Reference
order: 9.5
---

Team Tasks Manager works entirely inside Discord, so most of the limits below aren't TTM's choice. They come from Discord itself. For example: how long a message can be, how many menus fit in one message. Where a limit is Discord's, we say so.

## Lists and tasks

| Limit | Value | Why |
| :--- | :--- | :--- |
| Lists in use per server | **3** on the Free plan | See [How the three places work](/docs/premium/#how-the-three-places-work). |
| Characters per list | **4000** | The whole list is edited inside a single Discord field, and Discord caps that field at 4000 characters. This counts *everything shown* — task text, checkboxes, any reminder time and one line break per row — not just what you type. TTM keeps a small safety margin below the hard limit. |
| Items per list | **50** (tasks + subtasks) | Discord allows 5 component rows per message and up to 25 options per dropdown. TTM reserves rows for the action buttons, which leaves room for 50 selectable items in total — subtasks included. Your plan can stop lower: see [What Premium unlocks](/docs/premium/). |
| List title | **90** characters | The create, edit and clone windows don't let you type more. The title also names the list's menu and its history thread, which Discord keeps short. |
| Imported file | `.txt`, up to **64 KB** | `/create-list` imports only the file made by **Download**. What else it checks: see [`/create-list`](/docs/commands/#create-list). |

<div class="callout"><div class="callout-t">Hitting a ceiling?</div>Split the work across several lists. Two focused lists are easier to read than one that's maxed out — and each gets its own reminders, owners and tags.</div>

**Download always gives you a file.** A normal Discord message is capped at 2000 characters. So **Download**, in the **More** <img class="inline-ic" src="/icons/other.png" alt="" /> panel under the list in the channel, never posts the list as text.

It sends a `.txt` file to you alone, in a message only you can see. It's the same file `/create-list` can import back.

**Deleting the message is not the same as deleting the list.** The list keeps its place, and its reminders keep arriving: see [What happens to a fourth list](/docs/premium/#what-happens-to-a-fourth-list).

## Lists of lists

| Limit | Value | Why |
| :--- | :--- | :--- |
| Lists in a list of lists | **40** | A Discord message holds 6000 characters. Each line spends about 120 of them before its title: the icon and the link to the list's message. |
| Titles in a list of lists | Shortened with «…» when needed | So that 40 lists always fit in the message. |

**Long titles are shortened, short ones stay whole.** TTM finds the longest length that fits, and shortens only the titles longer than that, ending them with «…». The list itself keeps its whole title.

TTM refuses a list of lists only if it wouldn't fit even with every title down to 6 characters, which takes many long group names. The message says by how many characters.

**It doesn't update by itself.** In the channel, a list of lists shows the lists as they were when it was drawn, until someone presses **Refresh**: see [It doesn't update by itself](/docs/lists-of-lists/#it-doesnt-update-by-itself).

## Reminders

| Limit | Value | Why |
| :--- | :--- | :--- |
| Reminders waiting at a time | **10** on the Free plan | See [What Premium unlocks](/docs/premium/). |
| Repetitions per reminder | **up to 50** on Premium, none on Free | Recurring reminders are a Premium feature: on the Free plan every reminder is a single event. On Premium a reminder can arrive at most 50 times in total, the first included; choose **1 time** for a one-time reminder. In the text of a list, in **Bulk update** or **Edit the list**, the triplet counts the repetitions after the first: at most 49. |
| How soon a reminder can fire | **5 minutes** from now | The start date must be at least five minutes in the future, so the scheduler has time to pick it up. |
| How punctual a reminder is | within about **10 seconds** | Reminders due together are spread over up to ten seconds, to stay within Discord's rate limits. The reminder still arrives within the right minute. |

Repetitions are offered only on a plan that includes recurring reminders, and only when **Recurring reminders** is on in [/config app](/docs/configuration/#recurring-reminders). By default every reminder is a single event. Recurring reminders you already have keep firing either way: see [Repeating reminders](/docs/reminders/#repeating-reminders-and-the-plan).

### Reminders by direct message

A person's reminder arrives by direct message, so it depends on the owner's DM settings. If the owner doesn't accept direct messages from server members, Discord refuses the message, and that reminder doesn't arrive. The same happens if the owner no longer shares a server with the bot.

To accept direct messages from a server's members, click the server name, then *Privacy Settings*.

After a refused message, TTM remembers it and doesn't try that person again for **6 hours**. After that it tries again, and the first DM that gets through clears the pause.

### Reminders to a role

When a task's owner is a role, the reminder is a message in the list's channel that mentions the role. Discord turns the mention into a notification only in one of these cases:

- the role lets anyone mention it: in *Server Settings → Roles*, the role can be @mentioned by anyone;
- the bot has the *Mention @everyone, @here and All Roles* permission in the list's channel. The invite link grants it.

Otherwise the message appears in the channel, and nobody gets a notification. TTM warns you when you set such a reminder. It also warns you when you make such a role the owner of a task with a reminder.

- **@everyone as owner**: only the bot's permission counts.
- **A role TTM creates** for several owners is born mentionable. Its reminders notify it even without the permission, unless someone turns that setting off.
- **A deleted role** gets no reminder at all. TTM tells you, and the fix is to choose another owner.

In every case, only the members who can see the list's channel are notified.

## Owners and tags

Each task has **one owner**: a person or a role. On Premium it can also be up to 25 people, who share a role TTM creates for them. 25 is the maximum of the owner menu.

A task can carry **up to 25 tags**, the users or roles to notify: 25 is Discord's maximum for one menu.

**Roles TTM creates count toward Discord's 250 roles per server.** At 250 roles, TTM can't create a new one, and it says so. When TTM deletes its roles: see [The roles TTM creates](/docs/owners-and-tags/#the-roles-ttm-creates).

**TTM sees how many members a role has, not who they are.** Swap a member of a role TTM created for someone else, and TTM keeps showing the people it gave the role to: see [The roles TTM creates](/docs/owners-and-tags/#the-roles-ttm-creates).

## Webhooks

| Limit | Value |
| :--- | :--- |
| Webhooks per server | **25** on Premium, no new ones on the Free plan. The picker is a Discord dropdown, and 25 options is its maximum. |
| Webhook name | up to **96** characters \* |
| Webhook URL | up to **2000** characters |

\* Discord's own cap is 100, but the name travels inside the form field's identifier together with a
short marker, and those characters count too: TTM checks 96 and says so if you go over. The error
message quotes the same number you read here.

## The activity timeline

When the timeline is on, TTM posts each action into the list's thread, through a Discord webhook. The thread is next to the list, or in the history channel chosen in [`/config app`](/docs/configuration/#history-tracking).

Discord allows **15 webhooks per channel**, so TTM creates **one webhook per channel** and reuses it for every list in that channel. With a history channel, one webhook there serves every list of the server. The name and picture you see on each message are set per message, so nothing changes visually.

If a channel has already reached Discord's 15 (because of other bots or integrations), the timeline for a new list can't start. Free one up in **Channel settings → Integrations → Webhooks**. TTM checks the history channel when you choose it.

When the history moves to a channel, the webhooks TTM created in the lists' channels stay there, unused: TTM reuses them if you go back to **Next to each list**. To remove them, delete *TTM timeline* in **Channel settings → Integrations → Webhooks** of each channel.

## The Activity

The Activity always opens from a channel, and its home shows only that channel's lists. Two rules, both Discord's, keep the lists of other channels out:

- **Each channel has its own Activity.** Discord runs a separate Activity in every channel, and can't move you from one to another. **Join the Activity** under a list always opens the Activity of that list's channel.
- **Permissions are set channel by channel.** Someone in one channel's Activity may not be allowed to see another channel. TTM's permissions and the [permissions synced](/docs/configuration/#sync-permissions) in `/config app` also change from channel to channel.

To work on a list from another channel, go to that channel and press **Activity** <img class="inline-ic" src="/icons/activity.png" alt="" /> under the list. To see all the server's lists in one place, use a [list of lists](/docs/lists-of-lists/).

## Voice channels

Lists work in the chat of a voice channel too, with one difference: next to them there is no [activity timeline](#the-activity-timeline), because Discord doesn't allow threads in voice channels. To give them a timeline, choose a history channel in [`/config app`](/docs/configuration/#history-tracking): the threads of all lists go there, voice channels included.

Everything else works as in a text channel: the buttons, notifications, reminders, the [Activity](/docs/activity/), **Clone**, **Download**, **Seal** and **Delete**.

When the timeline is on next to each list, whoever creates a list in a voice channel gets a short message about it, visible only to them; the Tutorial's practice list skips it. If you need the timeline, an administrator can choose a history channel. Or create the list in a text channel, or copy it there with **Clone**.

In a voice channel TTM doesn't need *Create public threads* and *Manage webhooks*, which only serve the timeline. It needs *Connect* instead: without it, TTM can't post in the voice channel's chat.

Discord gives *Connect* to everyone by default; if your server takes it away on a voice channel, grant it to TTM there, or `/create-list` tells you it's missing.

---

These numbers reflect the current version of the bot. Anything that changes will be noted in the [Release notes](/docs/release-notes/).
