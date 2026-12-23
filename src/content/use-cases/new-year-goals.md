---
title: Keep your New Year's goals past January
seoTitle: Discord Goal Tracker for New Year's Resolutions
name: New Year's goals
description: "Four friends write their 2027 goals in one list on their server: each takes their own, a check-in pings them every Sunday of the year, and a goal reached posts itself in #wins."
highlights: "A list imported from a file, goals taken and given, a tag to join a goal, a goal added from a message, reminders every day and every Sunday, a webhook for the wins."
result: "Four friends check in on their goals every Sunday of the year."
intro: |
  Mia, Noah, Priya and Theo have been friends since school, and **Night Owls** is their server: they play there most nights. Every January they swear this is the year, and by February nobody remembers what they swore. This time Mia puts the goals where they already talk, with a ping every Sunday evening. She starts from the list of this page, which you can <a href="/templates/our-2027-goals.txt" download>download</a> and import too. This is the week from Monday 28 December 2026 to Sunday 3 January 2027.
order: 7
weekOf: 2026-12-28
team:
  guild: Night Owls
  zone: America/Los_Angeles
  people:
    - { id: "11879044175621001", name: Mia, username: mia.owl, color: "#eb459e", about: "Started the server. She brings the list." }
    - { id: "11879044175621002", name: Noah, username: noah.plays, color: "#3ba55c", about: "Finds the cheapest flights. Wants to learn the guitar." }
    - { id: "11879044175621003", name: Priya, username: priya.moves, color: "#f0b232", about: "Wants to move more this year." }
    - { id: "11879044175621004", name: Theo, username: theo.builds, color: "#5865f2", about: "Has had a bookshelf half-built since March." }
  roles:
    - { id: "11879044175622001", name: Owls, about: "All four of them.", members: ["11879044175621001", "11879044175621002", "11879044175621003", "11879044175621004"] }
  channels:
    - { id: "11879044175623001", name: goals, about: "Where the list lives, and where they talk about it." }
    - { id: "11879044175623002", name: wins, about: "Where a goal reached posts itself." }
list:
  title: Our 2027 goals
  channel: "11879044175623001"
  at: 2027-01-01T12:00
  spaced: true
  look: |
    Each area is a group, with a blank line around it; the check-in closes the template, and Theo's goal, added from his message, comes after it. «Cancel the subscriptions nobody uses» is done and faded, with **Wins** on the line above it: the webhook that posted it in #wins. The guitar and the check-in show their reminders and how often they come back: every day, 30 times; every 7 days, 50 times. «Read a book a month» is Mia's, and ends with the two friends who joined it.
  text: |
    - [] Health
     - [] <@11879044175621003>: Move 30 minutes, three times a week
     - [] Drink more water, less soda
     - [] <@11879044175621004>: Sleep before midnight on weeknights
    - [] Learning
     - [] <@11879044175621001>: Read a book a month <@11879044175621004> <@11879044175621003>
     - [] <t:1798858800> [0m,1d,29] <@11879044175621002>: Guitar, 20 minutes a day
    - [] Money
     - [] Save a little every month
     - [X] {{wb=Wins}} <@11879044175621002>: Cancel the subscriptions nobody uses
    - [] Together
     - [] A game night every month
     - [] <@11879044175621002>: Plan a trip with the group
     - [] Meet up in person at least once
    - [] <t:1799035200> [0m,7d,49] <@&11879044175622001>: Sunday check-in: what moved this week?
    - [] {{wb=Wins}} <@11879044175621004>: Finish the bookshelf I started in March. No excuses this time. ([link](https://discord.com/channels/1187904417562000000/11879044175623001/1187904417562399001))
webhooks:
  - name: Wins
    service: discord
    trigger: completion
    method: POST
    url: https://discord.com/api/webhooks/<id>/<token>
    headers: "Content-Type: application/json"
    body: |
      {"content": "🎉 **Goal reached!**\n{{task}}", "allowed_mentions": {"parse": []}}
    postsAs: { name: Wins, channel: "11879044175623002", color: "#f0b232" }
    setup: |
      Mia opens the settings of #wins, then *Integrations → Webhooks → New Webhook*. She names it Wins and presses **Copy Webhook URL**: that's the URL above. The URL is a password for the channel: anyone who has it can post there, so she pastes it only into `/config webhook`.

      `{{task}}` is the goal with its owner in front, so the message says whose win it is. `allowed_mentions` with an empty `parse` means the message pings nobody: the name shows, and the phones stay quiet. The trigger is the completion only: unticking a goal by mistake posts nothing.
settings:
  - setting: Space around groups
    choice: On
    why: "Every area is a group: a blank line shows where Health ends and Learning begins."
  - setting: Completed tasks and lists dimmed
    choice: On
    why: "A goal reached fades, and what's still open stands out. On a list that lasts a year, that's most of what they look at."
  - setting: Recurring reminders
    choice: On
    why: "The check-in comes back every Sunday, the guitar every evening. With the setting off, every reminder fires once."
    premium: true
  - setting: History tracking
    choice: Next to each list
    why: "The thread of the list keeps a line for every goal taken, changed or reached, with who did it and when. In December it's the diary of their year."
week:
  - at: 2026-12-28T21:00
    text: "Mia downloads the list of this page and runs `/create-list` in #goals, with the file in its **file** option. TTM creates «Our 2027 goals»: four areas with their goals, and a Sunday check-in, with no owners yet. Then she creates the **Wins** webhook with `/config webhook`, for #wins, and writes under the list: «Take yours, add your own.»"
  - at: 2026-12-28T21:20
    text: "Priya **takes** «Move 30 minutes, three times a week»: she presses **Owner** until it turns blue, then picks the goal without choosing anyone. The channel says she took it, and mentions nobody: she already knows."
    card: { kind: notice, type: claimed, by: "11879044175621003", task: "1.1" }
  - at: 2026-12-29T22:30
    text: "Theo writes his own goal in #goals: «Finish the bookshelf I started in March. No excuses this time.» He opens **Apps** on his message and chooses **Add to a list** <img class=\"inline-ic\" src=\"/icons/task.png\" alt=\"\" />: the message becomes the last task of the list, with a link back to it. He takes it with **Owner**, and links it to Wins with **Webhook** <img class=\"inline-ic\" src=\"/icons/api.png\" alt=\"\" />."
  - at: 2026-12-29T22:45
    text: "Mia takes «Read a book a month»: she'll choose the books. Theo and Priya want in, and **tag themselves**: **Tag** blue, then the goal, with nobody chosen. Each click adds only whoever clicks. The goal stays Mia's: tags say who's in, not who ticks it."
  - at: 2026-12-30T20:00
    text: "Noah always finds the cheapest flights, so Mia **gives** him «Plan a trip with the group»: she picks him in the menu under **Owner**, then the goal. The notification mentions him, so Discord tells him."
    card: { kind: notice, type: assigned, by: "11879044175621001", task: "4.2" }
  - at: 2026-12-31T23:20
    text: "New Year's Eve, on a voice call. Mia opens the list with **Activity** <img class=\"inline-ic\" src=\"/icons/activity.png\" alt=\"\" />, and the others join with **Join the Activity**. Noah takes «Cancel the subscriptions nobody uses» and links it to Wins. With **Content** he turns «Learn something new, 20 minutes a day» into «Guitar, 20 minutes a day», and gives it a **Reminder** every evening at 7 PM from 1 January, 30 times: saving it makes him the owner. Theo takes «Sleep before midnight on weeknights». On a server called Night Owls, nobody believes him."
  - at: 2026-12-31T23:45
    text: "Mia gives the check-in to @Owls, with a reminder on Sundays at 8 PM, every 7 days, 50 times: the last one comes on 12 December. At midnight they leave the Activity. The list goes back to #goals with a summary of what they changed, and its thread records each change with who made it."
  - at: 2027-01-01T11:00
    text: "New Year's Day. Noah cancels three streaming services nobody watched, and ticks «Cancel the subscriptions nobody uses». Wins posts it in #wins, under the name of the webhook."
    card: { kind: webhook, webhook: Wins, task: "3.2", by: "11879044175621002" }
  - at: 2027-01-01T19:00
    text: "The first guitar reminder reaches Noah by direct message. It comes back every evening, until 30 January."
    card: { kind: reminder, task: "2.2" }
  - at: 2027-01-03T20:00
    text: "The first check-in arrives in #goals, as a reply to the list, and mentions @Owls: all four are notified. Under it each says what moved this week. Next Sunday it comes back by itself."
    card: { kind: reminder, task: "5" }
---

## Next time

On 31 December 2027 the four meet in the Activity again and go through the year. Then Mia presses **Download** <img class="inline-ic" src="/icons/download.png" alt="" /> in **More** <img class="inline-ic" src="/icons/other.png" alt="" />: the file keeps the goals, the owners, the ticks and the reminders. With **Seal** <img class="inline-ic" src="/icons/seal.png" alt="" /> the list stays in #goals as a record of 2027, without buttons: its reminders stop, and its place frees up. A sealed list can't be downloaded, so the file comes first. See [Seal](/docs/list-actions/#seal).

For 2028 Mia imports the file with `/create-list`. A tick stays a tick, and a reminder whose date has passed comes back without firing: she changes `[X]` to `[]` in the file, and gives the check-in a new date with **Reminder**. See [Reuse a list anywhere](/docs/tips/#reuse-a-list-anywhere).

## What TTM doesn't do here

TTM doesn't count streaks or draw charts. The guitar reminder comes every evening whether Noah played or not, and nothing records the evenings he did. A goal is open or reached, and the thread of the list says who did what, and when. For streaks and graphs there are habit apps: TTM keeps the goals where the friends already talk.

## Questions

### Can we start from Mia's list?

Yes: <a href="/templates/our-2027-goals.txt" download>download it</a>, then run `/create-list` in the channel where you want it, with the file in its **file** option. It holds only the goals: no owners, reminders or webhooks, which belong to the people and the webhooks of Night Owls. It's a text file: change the goals before you import it, or later with **Bulk update** <img class="inline-ic" src="/icons/edit.png" alt="" />. See [Reuse a list anywhere](/docs/tips/#reuse-a-list-anywhere).

### Why doesn't Noah press Done after practising?

On a repeating reminder the direct message has only **Done**, and Done completes the task: the series stops. The guitar is a goal for all of January, so after practising Noah leaves the message as it is, and the reminder comes back the next evening. He'll press Done on 30 January. See [Done and Snooze: the exceptions](/docs/reminders/#done-and-snooze-the-exceptions).

### Why does the check-in ping everyone, and the guitar only Noah?

A reminder goes to the owner of its task. The check-in belongs to @Owls, so it's a message in #goals that mentions the role, and everyone in it is notified. The guitar is Noah's, so it reaches him by direct message. Repeating reminders are a [Premium](/premium/) feature, unlocked for every server during the beta. See [Repeating reminders](/docs/reminders/#repeating-reminders).

### Can Priya tick «Read a book a month»?

No: a tag says who's in, not who can tick. The goal is Mia's, and she ticks it in December. To share a goal, give it to several people with **Owner**: TTM creates a role for them and makes it the owner. An owner of several people is a [Premium](/premium/) feature, unlocked for every server during the beta. See [Owners and tags](/docs/owners-and-tags/).
