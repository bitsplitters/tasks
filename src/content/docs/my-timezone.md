---
title: /my timezone
description: Your time zone, chosen once — TTM proposes it whenever you pick a date, in every server, in the channel and in the Activity.
group: For you
icons: [timeZone]
order: 1
---

Every time you pick a date for a reminder, TTM proposes a time zone. With `/my timezone` you choose **yours** once, and TTM proposes it in every server, in the channel and in the Activity.

So everyone on the team thinks in their own local time. The command works in servers only, needs no permission, and its panel is visible only to you.

## The panel

<picture class="screen-steps" data-schermata="my-timezone">
  <img alt="The panel of /my timezone, only for you: Your time zone, Current: Europe/Rome · 18:04, and It's the server's time zone. Choose yours: TTM will always propose it, in every server and in the Activity. Under it, Find it on the Time Zone Picker, then press Choose and paste it, and the Choose button, with the pointer on it. Then the form Your time zone, with the field Time zone at: timezones.bitsplitters.app already holding Europe/Rome, and Cancel and Submit." />
</picture>

`/my timezone` shows your current zone and where it comes from:

- **chosen by you**, with **Choose**;
- **your Discord language**, such as `Europe/Rome` for Italian;
- **the server**, when your language is spoken across several zones, such as English (US).

## Choosing your zone

**Choose** opens a form. Paste the official name of your zone, such as `Europe/Rome`.

To find it, open the **[time zone map](https://timezones.bitsplitters.app)**, select your area and copy the value.

From then on TTM proposes your zone whenever you pick a date. A different zone in a reminder applies to that date only: your zone stays.

**Remove my time zone** forgets your choice, and TTM goes back to proposing the zone it uses [until you choose](#until-you-choose).

## Until you choose

TTM doesn't change your zone by itself: a different zone in a reminder applies to that date only.

In the date fields, the channel proposes the zone of your Discord language, and the Activity the zone of your device. A language spoken across several zones gets the server's zone: see [Time zone](/docs/configuration/#time-zone) in `/config app`. The line under the field tells you where the zone comes from, and how to set yours.

In the text of a list, a date without a zone is read in the zone of your Discord language, or in the server's, in the channel and in the Activity alike: your device's zone doesn't count. See [Reminders in the text](/docs/writing-a-list/#reminders-in-the-text).

## In the Activity

The gear at the top right has the same choice: **Time zone**, under **For you, everywhere**. There you can also search for your zone by city or country. See [Your settings](/docs/activity/#your-settings).
