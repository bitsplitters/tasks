/*
 * Lo Short di Capodanno (RegistrazioneCapodanno.astro): i testi della cornice nelle lingue degli Shorts, cioè
 * l'inglese, il portoghese brasiliano, lo spagnolo d'America Latina, il tedesco e il francese (dal 22/12;
 * docs/marketing/bozze/youtube-shorts.md, nel repo team-tasks-manager). Le schede di Discord non stanno qui: vengono
 * dalla pagina «New Year's goals» della stessa lingua, coi suoi nomi e i suoi canali. Una didascalia per passo,
 * nell'ordine dei PASSI di registrazione-capodanno.ts: la lista, chi prende un obiettivo, chi lo dà a un amico, il
 * promemoria di ogni sera, quello di ogni domenica, il webhook. Il comando della chiusura è quello che Discord mostra in quella lingua (tasklist.name nel bundle del bot).
 * Niente prezzi, niente Premium: le funzioni sì.
 */
import type { Lingua } from '../i18n/lingue.ts';

export interface Didascalia {
  passo: string;
  /** La prima riga del titolo, bianca. */
  titolo: string;
  /** La seconda, color ambra. */
  accento: string;
}

export interface TestiDelloShort {
  didascalie: readonly Didascalia[];
  /** Sotto il nome, nella chiusura, una frase per riga: scaricare la lista, importarla. */
  invito: readonly [string, string];
}

export const TESTI: Partial<Record<Lingua, TestiDelloShort>> = {
  en: {
    didascalie: [
      { passo: "NEW YEAR'S GOALS", titolo: 'Keep your 2027 goals', accento: 'past January.' },
      { passo: '01 · TAKE', titolo: 'Everyone takes', accento: 'their own goals.' },
      { passo: '02 · GIVE', titolo: 'Give a goal', accento: 'to a friend.' },
      { passo: '03 · REMIND', titolo: 'A reminder', accento: 'every evening.' },
      { passo: '04 · CHECK IN', titolo: 'A check-in', accento: 'every Sunday.' },
      { passo: '05 · CELEBRATE', titolo: 'A goal reached', accento: 'posts itself in #wins.' },
    ],
    invito: ['Download the list.', 'Import it with /create-list.'],
  },
  'pt-BR': {
    didascalie: [
      { passo: 'METAS DE ANO NOVO', titolo: 'Leve suas metas de 2027', accento: 'para além de janeiro.' },
      { passo: '01 · PEGAR', titolo: 'Cada um pega', accento: 'as suas metas.' },
      { passo: '02 · DAR', titolo: 'Dê uma meta', accento: 'a um amigo.' },
      { passo: '03 · LEMBRAR', titolo: 'Um lembrete', accento: 'toda noite.' },
      { passo: '04 · CHECK-IN', titolo: 'Um check-in', accento: 'todo domingo.' },
      { passo: '05 · COMEMORAR', titolo: 'Uma meta alcançada', accento: 'se publica sozinha em #conquistas.' },
    ],
    invito: ['Baixe a lista.', 'Importe com /criar-lista.'],
  },
  'es-419': {
    didascalie: [
      { passo: 'METAS DE AÑO NUEVO', titolo: 'Mantén tus metas de 2027', accento: 'más allá de enero.' },
      { passo: '01 · TOMAR', titolo: 'Cada quien toma', accento: 'sus metas.' },
      { passo: '02 · DAR', titolo: 'Dale una meta', accento: 'a un amigo.' },
      { passo: '03 · RECORDAR', titolo: 'Un recordatorio', accento: 'cada noche.' },
      { passo: '04 · REPASO', titolo: 'Un repaso', accento: 'cada domingo.' },
      { passo: '05 · CELEBRAR', titolo: 'Una meta cumplida', accento: 'se publica sola en #logros.' },
    ],
    invito: ['Descarga la lista.', 'Impórtala con /crear-lista.'],
  },
  de: {
    didascalie: [
      { passo: 'NEUJAHRSVORSÄTZE', titolo: 'Halte deine Ziele 2027', accento: 'über den Januar hinaus.' },
      { passo: '01 · NEHMEN', titolo: 'Jeder nimmt', accento: 'seine eigenen Ziele.' },
      { passo: '02 · GEBEN', titolo: 'Gib ein Ziel', accento: 'einem Freund.' },
      { passo: '03 · ERINNERN', titolo: 'Eine Erinnerung', accento: 'jeden Abend.' },
      { passo: '04 · CHECK-IN', titolo: 'Ein Check-in', accento: 'jeden Sonntag.' },
      { passo: '05 · FEIERN', titolo: 'Ein erreichtes Ziel', accento: 'postet sich selbst in #erfolge.' },
    ],
    invito: ['Lade die Liste herunter.', 'Importiere sie mit /liste-erstellen.'],
  },
  fr: {
    didascalie: [
      { passo: 'RÉSOLUTIONS DU NOUVEL AN', titolo: 'Tiens tes objectifs 2027', accento: 'au-delà de janvier.' },
      { passo: '01 · PRENDRE', titolo: 'Chacun prend', accento: 'ses objectifs.' },
      { passo: '02 · DONNER', titolo: 'Donne un objectif', accento: 'à un ami.' },
      { passo: '03 · RAPPELER', titolo: 'Un rappel', accento: 'chaque soir.' },
      { passo: '04 · FAIRE LE POINT', titolo: 'Un point', accento: 'chaque dimanche.' },
      { passo: '05 · CÉLÉBRER', titolo: 'Un objectif atteint', accento: 'se publie tout seul dans #victoires.' },
    ],
    invito: ['Télécharge la liste.', 'Importe-la avec /creer-liste.'],
  },
};
