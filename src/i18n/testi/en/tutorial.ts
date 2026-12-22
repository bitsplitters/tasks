/*
 * I testi della pagina del video tutorial (src/pagine/Tutorial.astro) e dei suoi sottotitoli
 * (src/pages/videos/to-do-list-in-discord/[lingua].vtt.ts), spec 2026-12-21-pagina-video-tutorial-design.md, nel repo
 * team-tasks-manager. Le didascalie, `cue.NN.t` il titolo e `cue.NN.d` il testo, sono quelle che il video mostra: il
 * .srt che `registra_tutorial.cjs --sito` scrive accanto alla copia del sito. I tempi stanno in src/lib/tutorial.ts.
 * `{link}` è un link che la pagina scrive da sé.
 */
export const testi = {
  'titolo': 'How to make a to-do list in Discord: the video',
  'seo': 'How to Make a To-Do List in Discord: Video Tutorial',
  'descrizione':
    'An 84-second video: add Team Tasks Manager to your server, make a shared to-do list with /create-list, give each task an owner and a reminder, then edit the list together in the Activity.',
  'nome': 'How to make a to-do list in Discord',
  'riga': '1:24, with music and no voiceover: a caption on screen explains each step. Subtitles in 7 languages.',
  'anteprima.guarda': 'Watch the video',
  'anteprima.immagine':
    'The video thumbnail: "To-do list in Discord", the /create-list command and a to-do list in a Discord channel.',
  'video.scarica': "Your browser can't play this video: {link}.",
  'video.scarica.link': 'download it (MP4, 10 MB)',

  'capitoli': 'Chapters',
  'capitolo.1': 'Add Team Tasks Manager to your server',
  'capitolo.2': 'Create a to-do list with /create-list',
  'capitolo.3': 'Owners, tags and reminders',
  'capitolo.4': 'Edit the list together in the Activity',
  'capitolo.5': 'Get started',

  'trascrizione': 'Transcript',
  'trascrizione.intro': 'The captions of the video, in order. A time takes the video to that moment.',
  'cue.01.t': 'How to make a to-do list in Discord.',
  'cue.01.d': 'A shared checklist, with owners and reminders.',
  'cue.02.t': 'Step 1: Add the bot to your server.',
  'cue.02.d':
    'Open tasks.bitsplitters.app, press Add to Discord and pick your server. It never asks for Administrator.',
  'cue.03.t': 'Step 2: Write a list. Get a shared checklist.',
  'cue.03.d': 'Type /create-list, add a title and your tasks, one per line. Spaces before a dash make a subtask.',
  'cue.04.t': 'Step 3: Tick tasks from the menu.',
  'cue.04.d': 'The message updates in place, so everyone sees it. A group takes its subtasks with it.',
  'cue.05.t': 'Step 4: Owners, tags and reminders.',
  'cue.05.d': 'Give a task to a person or a role, and set when to remind them.',
  'cue.06.t': 'Step 5: Reminders by DM, right on time.',
  'cue.06.d': 'The owner gets a direct message: Done ticks the task, Snooze moves the reminder.',
  'cue.07.t': 'Step 6: Ticked? Tags get pinged.',
  'cue.07.d': 'The users and roles tagged on a task hear about it the moment it is done.',
  'cue.08.t': 'Step 7: Open the list in the Activity.',
  'cue.08.d': 'One click from the channel: the list opens in a window right inside Discord.',
  'cue.09.t': 'Step 8: Work on it together, live.',
  'cue.09.d': 'Teammates join from the channel, and you see their ticks the moment they make them.',
  'cue.10.t': 'Step 9: Tap a task. Pick the owner.',
  'cue.10.d': 'Every action for a task in one panel. Whoever is in the Activity comes first.',
  'cue.11.t': 'Step 10: Date, time, time zone. All in one place.',
  'cue.11.d': 'The reminder starts ten minutes from now, in your time zone. Change what you need and save.',
  'cue.12.t': 'Step 11: Done? Back to the channel.',
  'cue.12.d': 'Exit brings the list back to the channel for everyone, with every change in it.',
  'cue.13.t': 'Team Tasks Manager. Type /create-list to get started.',
  'cue.13.d': 'Available in 8 languages.',

  'guida': 'The same steps in writing, with the other ways to keep a to-do list in Discord: {link}.',
  'guida.link': 'How to make a to-do list in Discord',
  'youtube': 'The video is also on {link}.',
};
