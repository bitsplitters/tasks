# tasks.bitsplitters.app

Documentation site for **Team Tasks Manager (TTM)**, built with [Astro](https://astro.build) and served on GitHub Pages at `tasks.bitsplitters.app`.

## Editing content

All the docs are plain **Markdown** in `src/content/docs/`. To change wording, open the `.md` file and edit the text — no code involved.

Each file starts with a small header:

```yaml
---
title: Getting started
description: One-line summary shown under the title and in the docs index.
group: Getting started   # one of the names in src/lib/gruppi-docs.ts
order: 1                 # position within the group
---
```

### Add a page
Create a new `.md` file in `src/content/docs/` with the header above. It appears in the sidebar automatically, in the right group and order. A **new group** must also be added to `GRUPPI_DOCS` in `src/lib/gruppi-docs.ts`, which sets the order of the sidebar and of the docs index, and its name to `gruppo.<chiave>` in `src/i18n/testi/<language>/docs.ts`, in every language: a page whose group isn't listed there doesn't show in the sidebar.

### Release notes
`src/content/docs/release-notes.md` has `releases: true` in its header: each release becomes a box that opens, with
its date and a preview (decided 2026-11-19). Keep writing plain Markdown, with three rules:

- **Under each `## X.Y.Z — Title`, a line `Released YYYY-MM-DD`:** the day the release came out, the same one `/news`
  shows. The page shows it as *19 November 2026*.
- **Every item starts with its title in bold:** `- **A new list announces itself** — …`. The closed box shows the
  bold titles of the first three items, then how many more there are: write the items in order of importance.
- **A `---` line after the last release:** what follows it (the *Coming soon* box) stays outside the boxes.

Never change the title of a published release: `/news` links each release by the anchor made from its title. The
build stops if a release has no date, has a wrong one, or has an item without a bold title. The newest release is
open; a link to another one opens it.

### Use cases
`src/content/use-cases/*.md` are the pages under `/use-cases/`: each one follows a team through one week with TTM,
from Monday 7 to Sunday 13 December 2026 (spec `2026-11-20-casi-d-uso-esempi-completi-design.md` in
`team-tasks-manager`). A page can tell another week with `weekOf`, the Monday it starts on: *New Year's goals* runs
from 28 December 2026 to 3 January 2027. They are examples, not templates: nothing is meant to be pasted as it is.
The one exception is the list of *New Year's goals*, which the page offers as a file to import with `/create-list`:
`public/templates/` holds it in every language, written as **Download** writes a list (UTF-8 with a BOM, `#!ttm/1`
on the first line), and each language's `list.text` starts from the same tasks. Change the file and the page together.

The header carries `title` (the H1), `seoTitle` (the browser title), `name` (the short name in the index),
`description`, `highlights` (what the case shows, for the index, the home and *Other use cases*), `intro`, `order`
and, for another week, `weekOf`, then the data of the story:

- `team`: the server's name, the time zone, and the people, roles and channels, each with an id of 17 to 20 digits. A
  role with `ttm: true` is one that TTM created for an owner of several people, with its `members`.
- `list`: the title, the channel, the moment the page shows it (`at`, in the team's zone), the text as **Bulk update**
  shows it, codes included, `spaced` and `tips` for the settings that change its look, and `look`, which says what to
  notice.
- `webhooks`: the fields of `/config webhook`, the trigger (`completion` or `both`), the setup on the service's side
  and, for Discord, the name and channel the message `postsAs`.
- `settings`: the choices of `/config app`, with the reason.
- `week`: the moments of the week. A `card` reproduces one: a `reminder` as it arrives, a `notice` under the list
  (`claimed`, `assigned`, `updated` with the owner `from` before, `completed`), or what a `webhook` sends when `by`
  ticks the task.

The body is the rest of the page: *Next time*, *What TTM doesn't do here*, *Questions*. A new page also shows up by
itself in the index and in the home's *What teams use it for*, in the order of `order`.

The list is drawn at build time by the engine of the home's demo, so it looks as the bot draws it. **The build
stops** when the bot would refuse the story: more than 20 tasks, 4000 characters or a title over 90; a line it can't
read; a mention, owner or channel that isn't in the team; a reminder without an owner or with more than 49
repetitions; a recurring reminder with *Recurring reminders* missing from `settings`; a `{{wb=…}}` naming a webhook
the page doesn't have, or a body that isn't JSON once its tokens are replaced; a `weekOf` that isn't a Monday; a
moment outside the week, out of order, or with a card on a task that doesn't fit it. The check is `src/lib/esempi/controllo.ts`, the tests are
`scripts/esempi.test.ts`. Write the ids as placeholders while drafting, then replace them: any 17-digit number works,
as long as each one is used for one person, role or channel only.

### Icons
Button/feature icons live in `public/icons/`: they are the bot's emoji. One rule for every page (decided 2026-11-19):

- **A function is its name in bold, then its white icon**, as tall as the text:
  `**More** <img class="inline-ic" src="/icons/other.png" alt="" />`. The same order in prose, in lists and in tables:
  never the icon before the name, never a blue icon, never a drawn Discord button.
- The icon goes where it helps to find the button: the first time a function appears in a section, and in lists and
  tables of buttons. Not on every repetition.
- A button's color is a word: `<span class="c-blue">Blue</span>` (also `c-grey`, `c-green`, `c-red`).
- One exception: when a page shows what Discord displays (the text of a task, a line of a message), the emoji stays as
  it is there, blue and in its place (`*_blue.png`), like the «In the text» column of *Writing a list*.
- Places are not functions: the *In the channel* and *In the Activity* badges (`place-ic`, `place-pill`) keep their
  own style.
- A white icon that is missing here comes from `team-tasks-manager/selfhost/emoji/`, where the bot's emoji are.
- In the light theme the white icons darken by themselves (`--icon-filter`); the blue ones (`*_blue.png`), the
  checkboxes and the batteries of the list of lists (`battery_*.png`) don't, because they show what Discord displays.

### Colors
The site has a dark theme, the default for everyone, and a light one chosen with the switch in the header (decided
2026-11-19). One rule for every page:

- **A color that changes with the theme is a variable in `src/styles/global.css`,** defined in both blocks: `:root`
  (dark) and `:root[data-theme="light"]`. Pages don't write colors by hand.
- **Amber as text, border or focus ring is `--accent-text`;** amber as a background is `--accent`, with `--on-accent`
  text on it: the brand amber on white is 2.1:1, too low for text. The bot's green works the same way (`--bot-text`,
  `--bot`).
- **Discord's colors are the `--dc-*` constants of `src/styles/discord.css`:** Discord reproductions (the demo, the
  illustrations, the tooltips, the place badges) stay dark in both themes.
- **A tint is `color-mix(in srgb, var(--x) N%, transparent)`** from a variable, never a hand-written `rgba()`.
- **A new color comes with its contrast measured in both themes:** at least 4.5:1 for text, 3:1 for large text and
  for the focus ring.

## Languages

The site is in English and in the languages switched on in `src/i18n/lingue.ts` (`pubblicata: true`); since 2026-11-24
all seven. A language that is off has no pages, no entry in the language menu and no hreflang.

Where the translations live, next to their English file with the same name:

| English | Translation |
|---|---|
| `src/content/docs/<page>.md` | `src/content/traduzioni/<prefix>/<page>.md` |
| `src/content/use-cases/<case>.md` | `src/content/traduzioni-casi/<prefix>/<case>.md` |
| `src/pages/<legal>.md` | `src/pages/<prefix>/<legal>.md` |
| `src/i18n/testi/en/<zone>.ts` | `src/i18n/testi/<prefix>/<zone>.ts` |

Every translation records the English version it was translated from: `fonte`, the first 12 hex characters of the
SHA-256 of the English file with LF line endings. It sits in the frontmatter of a Markdown file and in
`export const fonte = '…'` in a text module.

- **Whoever changes an English text updates its translations in the same commit**, then signs them:
  `npm run traduzioni -- --firma <files…>` writes the new `fonte`. Sign a translation only after updating it.
- **The build checks it** (`controllo-traduzioni` in `astro.config.mjs`): for a published language, a missing
  translation, a `fonte` that is not today's English, different keys or placeholders in a text module, or headings that
  differ in number, level or order stop the build. The headings must match because the anchors of a translated page are
  the English ones: `/it/docs/reminders/#how-it-works`.
- **In French the space before `:`, `;`, `?`, `!` and inside «» is a no-break space (U+00A0)**, or the mark can end up
  alone at the start of a line. The same check stops the build on a normal one; code is left out, because it is what the
  reader copies (`spaziDaFissare` in `src/lib/traduzioni.mjs`).
- **`npm run traduzioni`** lists what is missing or behind and, for each translation behind, the diff of the English
  since the version it was translated from.
- **A new page** is the English file plus one translation per published language.
- **Names of buttons, panels and commands come from the bot's bundle in that language**
  (`slash-resource_<lang>.properties` in `team-tasks-manager`): the page must say what the user sees on Discord.
- **A use case translation is a whole example** in its language (the list, the webhooks, the cards): the ids, times and
  cards stay those of the English one, and the build stops if they differ.
- **The home demo speaks the page's language.** The bot's texts are `src/components/home/demo/testi/<prefix>.ts`,
  generated from the bundle by `npm run testi-demo` (with `team-tasks-manager` next to `tasks`, or
  `TTM_RISORSE=<its src/main/resources>`); `npm test` checks them against the bundle the same way. The demo's other
  texts (Discord, tooltips, the example list) are the `demo` zone.
- **Each language has its own home videos and list screenshots**, made with `astro dev` running:
  `node scripts/registra-video.cjs --lingua <code>` writes `public/video/<prefix>/`, `node scripts/schermate-lista.cjs
  --lingua <code>` writes `public/screens/<prefix>/`. Without `--lingua`, the English ones.
- **The video tutorial has one video for every language**, subtitled: `/videos/to-do-list-in-discord/` plays
  `public/video/tutorial/`, the YouTube tutorial recorded with `node registra_tutorial.cjs --sito` in
  `team-tasks-manager/docs/brand/tutorial/` (`docs/marketing/bozze/youtube-tutorial.md` there). Its captions are the
  `tutorial` zone, which writes both the transcript on the page and the subtitles
  (`/videos/to-do-list-in-discord/<prefix>.vtt`, `en.vtt` for English); their times are in `src/lib/tutorial.ts`,
  copied from the `.srt` the script writes next to the video. A new recording updates the times, the length and the
  file size there and in the `tutorial` zone.
- **A page with one address for every language** (the 404, `/added/<channel>/`, `/not-added/`) carries every language's
  texts and shows the visitor's (`src/i18n/lingua-in-pagina.ts`). The arrival pages must keep one address: it is what
  counts the installs of each channel. Their texts are the `arrivo` zone.

### Tables, guides and release images
- A Markdown table with three columns or more becomes a list of cards where it doesn't fit
  (`src/lib/rehype-tabelle.mjs`): give every column a header, except the one with the icons.
- `invito: true` in the frontmatter of an article page adds the two invite buttons at the end.
- A release shows `public/releases/<version>/<language code>.webp` on top of its box, when the file is there.

## Local preview

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy

Push `production`. GitHub Actions (`.github/workflows/deploy.yml`) builds the site and publishes it to GitHub Pages.
Work happens on `develop`, which nothing publishes; a release merges its `release/X.Y.Z` branch into `production`,
and an urgent fix is a hotfix branch from `production` (`team-tasks-manager/docs/how-to/rilasciare-una-versione.md`).

Repo settings needed once: **Settings → Pages → Source = GitHub Actions**, `production` among the deployment branches
of the `github-pages` environment (**Settings → Environments**), `production` as the default branch, and a DNS record `CNAME tasks → bitsplitters.github.io` (DNS only) on Cloudflare.
