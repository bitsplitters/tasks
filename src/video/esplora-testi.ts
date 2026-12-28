/*
 * Il video di Esplora sull'Activity (RegistrazioneEsplora.astro): i testi della cornice in inglese, la lingua della
 * scheda di Discord, e nelle altre lingue del tutorial per YouTube, il portoghese brasiliano, lo spagnolo d'America
 * Latina, il tedesco e il francese (docs/marketing/bozze/youtube-tutorial.md, nel repo team-tasks-manager). Il tutorial prende la scena e le
 * didascalie, e il registratore ne rinumera le etichette (registra_tutorial.cjs). La scena dell'Activity non sta qui: la
 * disegna la demo del sito nella lingua della pagina, coi testi del bot. I pulsanti si chiamano come nel bundle: Exit è
 * «Sair», «Salir», «Verlassen» e «Quitter» (activity.exit). Le traduzioni seguono quelle della pagina del video (src/i18n/testi/<lingua>/
 * tutorial.ts), accorciate dove la colonna lo chiede: ogni titolo va su due righe a 58 px in 640 px
 * (controllaLeDidascalie in registrazione-esplora.ts).
 */
import type { Lingua } from '../i18n/lingue.ts';

export interface Didascalia {
  passo: string;
  /** La prima riga del titolo, bianca. */
  titolo: string;
  /** La seconda, color ambra. */
  accento: string;
  /** Il testo sotto il titolo, in HTML: in grassetto quello che si vede nella scena. */
  testo: string;
}

export interface TestiDiEsplora {
  /** L'apertura: la prima riga del titolo e la seconda, color ambra. */
  apertura: readonly [string, string];
  /** Una didascalia per scena, nell'ordine del copione (render-esplora.ts). */
  didascalie: readonly Didascalia[];
  /** La chiusura: l'invito e la riga delle lingue. */
  chiusura: { invito: string; lingue: string };
}

export const TESTI: Partial<Record<Lingua, TestiDiEsplora>> = {
  en: {
    apertura: ['Work on it together,', 'right inside Discord.'],
    didascalie: [
      {
        passo: '01 · OPEN', titolo: 'Open the list', accento: 'in the Activity.',
        testo: 'One click from the channel: the list opens in a <b>window right inside Discord</b>.',
      },
      {
        passo: '02 · TOGETHER', titolo: 'Work on it', accento: 'together, live.',
        testo: 'Teammates join from the channel, and you see <b>their ticks</b> the moment they make them.',
      },
      {
        passo: '03 · ASSIGN', titolo: 'Tap a task.', accento: 'Pick the owner.',
        testo: 'Every action for a task in one panel. <b>Whoever is in the Activity</b> comes first.',
      },
      {
        passo: '04 · REMIND', titolo: 'Date, time, time zone.', accento: 'All in one place.',
        testo: 'The reminder starts <b>ten minutes from now</b>, in your time zone. Change what you need and save.',
      },
      {
        passo: '05 · BACK', titolo: 'Done?', accento: 'Back to the channel.',
        testo: '<b>Exit</b> brings the list back to the channel for everyone, with every change in it.',
      },
    ],
    chiusura: { invito: 'Open any list in the Activity', lingue: 'Available in 8 languages' },
  },
  'pt-BR': {
    apertura: ['Trabalhem juntos,', 'dentro do Discord.'],
    didascalie: [
      {
        passo: '01 · ABRIR', titolo: 'Abra a lista', accento: 'na Activity.',
        testo: 'Um clique no canal: a lista abre em uma <b>janela dentro do Discord</b>.',
      },
      {
        passo: '02 · JUNTOS', titolo: 'Trabalhem juntos,', accento: 'ao vivo.',
        testo: 'Seus colegas entram pelo canal e você vê <b>as marcações deles</b> no momento em que as fazem.',
      },
      {
        passo: '03 · ATRIBUIR', titolo: 'Toque em uma tarefa.', accento: 'Escolha o proprietário.',
        testo: 'Todas as ações de uma tarefa em um só painel. <b>Quem está na Activity</b> aparece primeiro.',
      },
      {
        passo: '04 · LEMBRAR', titolo: 'Data, hora e fuso.', accento: 'Tudo em um lugar.',
        testo: 'O lembrete começa <b>daqui a dez minutos</b>, no seu fuso horário. Mude o que precisar e salve.',
      },
      {
        passo: '05 · VOLTAR', titolo: 'Terminou?', accento: 'De volta ao canal.',
        testo: '<b>Sair</b> traz a lista de volta ao canal para todos, com cada mudança.',
      },
    ],
    chiusura: { invito: 'Abra qualquer lista na Activity', lingue: 'Disponível em 8 idiomas' },
  },
  'es-419': {
    apertura: ['Trabajen juntos,', 'dentro de Discord.'],
    didascalie: [
      {
        passo: '01 · ABRIR', titolo: 'Abre la lista', accento: 'en la Activity.',
        testo: 'Un clic desde el canal: la lista se abre en una <b>ventana dentro de Discord</b>.',
      },
      {
        passo: '02 · JUNTOS', titolo: 'Trabajen juntos,', accento: 'en vivo.',
        testo: 'Tus compañeros entran desde el canal y ves <b>sus marcas</b> en el momento en que las hacen.',
      },
      {
        passo: '03 · ASIGNAR', titolo: 'Toca una tarea.', accento: 'Elige el propietario.',
        testo: 'Todas las acciones de una tarea en un solo panel. <b>Quien está en la Activity</b> aparece primero.',
      },
      {
        passo: '04 · RECORDAR', titolo: 'Fecha, hora y zona.', accento: 'Todo en un lugar.',
        testo: 'El recordatorio empieza <b>en diez minutos</b>, en tu zona horaria. Cambia lo que necesites y guarda.',
      },
      {
        passo: '05 · VOLVER', titolo: '¿Terminaste?', accento: 'De vuelta al canal.',
        testo: '<b>Salir</b> regresa la lista al canal para todos, con cada cambio.',
      },
    ],
    chiusura: { invito: 'Abre cualquier lista en la Activity', lingue: 'Disponible en 8 idiomas' },
  },
  de: {
    apertura: ['Arbeitet gemeinsam daran,', 'direkt in Discord.'],
    didascalie: [
      {
        passo: '01 · ÖFFNEN', titolo: 'Öffne die Liste', accento: 'in der Activity.',
        testo: 'Ein Klick im Kanal: Die Liste öffnet sich in einem <b>Fenster direkt in Discord</b>.',
      },
      {
        passo: '02 · GEMEINSAM', titolo: 'Arbeitet gemeinsam,', accento: 'live.',
        testo: 'Dein Team kommt aus dem Kanal dazu, und du siehst <b>seine Häkchen</b> in dem Moment, in dem sie gesetzt werden.',
      },
      {
        passo: '03 · ZUWEISEN', titolo: 'Wähle eine Aufgabe.', accento: 'Gib ihr einen Besitzer.',
        testo: 'Alle Aktionen einer Aufgabe in einem Panel. <b>Wer in der Activity ist</b>, steht oben.',
      },
      {
        passo: '04 · ERINNERN', titolo: 'Datum, Uhrzeit, Zone.', accento: 'Alles an einem Ort.',
        testo: 'Die Erinnerung steht auf <b>zehn Minuten ab jetzt</b>, in deiner Zeitzone. Ändere, was du brauchst, und speichere.',
      },
      {
        passo: '05 · ZURÜCK', titolo: 'Fertig?', accento: 'Zurück in den Kanal.',
        testo: '<b>Verlassen</b> bringt die Liste für alle zurück in den Kanal, mit jeder Änderung.',
      },
    ],
    chiusura: { invito: 'Öffne jede Liste in der Activity', lingue: 'Verfügbar in 8 Sprachen' },
  },
  fr: {
    apertura: ['Travaillez ensemble,', 'directement dans Discord.'],
    didascalie: [
      {
        passo: '01 · OUVRIR', titolo: 'Ouvre la liste', accento: 'dans l’Activity.',
        testo: 'Un clic depuis le salon : la liste s’ouvre dans une <b>fenêtre, directement dans Discord</b>.',
      },
      {
        passo: '02 · ENSEMBLE', titolo: 'Travaillez ensemble,', accento: 'en direct.',
        testo: 'Tes coéquipiers arrivent depuis le salon, et tu vois <b>leurs coches</b> au moment où ils les font.',
      },
      {
        passo: '03 · ATTRIBUER', titolo: 'Touche une tâche.', accento: 'Choisis le propriétaire.',
        testo: 'Toutes les actions d’une tâche dans un seul panneau. <b>Ceux qui sont dans l’Activity</b> apparaissent en premier.',
      },
      {
        passo: '04 · RAPPELER', titolo: 'Date, heure, fuseau.', accento: 'Au même endroit.',
        testo: 'Le rappel est réglé <b>dans dix minutes</b>, dans ton fuseau horaire. Change ce qu’il faut et enregistre.',
      },
      {
        passo: '05 · RETOUR', titolo: 'Fini ?', accento: 'Retour au salon.',
        testo: '<b>Quitter</b> ramène la liste dans le salon pour tout le monde, avec chaque modification.',
      },
    ],
    chiusura: { invito: 'Ouvre n’importe quelle liste dans l’Activity', lingue: 'Disponible en 8 langues' },
  },
};
