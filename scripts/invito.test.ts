/*
 * Il foglio di /not-added/ (src/pages/not-added.astro) promette che cosa TTM può fare in un server e che cosa no: deve
 * restare vero per i permessi che chiede l'invito (src/pages/invite/[...canale].astro). «Leggere le conversazioni» non
 * dipende da un permesso ma dagli intent del bot, che non ne chiede (Start.java, nel repo team-tasks-manager): qui si
 * controlla solo che la riga ci sia. Si lancia dalla cartella tasks con `node --test "scripts/*.test.ts"`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const leggi = (file: string) => readFileSync(new URL(`../src/pages/${file}`, import.meta.url), 'utf8');
const PERMESSI = BigInt(leggi('invite/[...canale].astro').match(/&permissions=(\d+)&/)![1]);
const concede = (bit: number) => (PERMESSI & (1n << BigInt(bit))) !== 0n;

/** I bit dei permessi di Discord (https://discord.com/developers/docs/topics/permissions). */
const BIT = {
  KICK_MEMBERS: 1, BAN_MEMBERS: 2, ADMINISTRATOR: 3, MANAGE_CHANNELS: 4, MANAGE_GUILD: 5,
  VIEW_CHANNEL: 10, SEND_MESSAGES: 11, EMBED_LINKS: 14,
} as const;

/** Per ogni riga del foglio, i permessi che la fanno vera: tutti concessi le spuntate, nessuno le barrate. */
const SPUNTATE: Record<string, (keyof typeof BIT)[]> = {
  liste: ['VIEW_CHANNEL', 'SEND_MESSAGES', 'EMBED_LINKS'],
  avvisi: ['SEND_MESSAGES'],
};
const BARRATE: Record<string, (keyof typeof BIT)[]> = {
  messaggi: [],
  membri: ['KICK_MEMBERS', 'BAN_MEMBERS', 'ADMINISTRATOR'],
  server: ['MANAGE_GUILD', 'MANAGE_CHANNELS', 'ADMINISTRATOR'],
};

test('le righe spuntate del foglio sono fra i permessi dell\'invito', () => {
  for (const [riga, permessi] of Object.entries(SPUNTATE)) {
    for (const nome of permessi) assert.ok(concede(BIT[nome]), `${riga}: l'invito non chiede ${nome}`);
  }
});

test('le righe barrate del foglio non sono fra i permessi dell\'invito', () => {
  for (const [riga, permessi] of Object.entries(BARRATE)) {
    for (const nome of permessi) assert.ok(!concede(BIT[nome]), `${riga}: l'invito chiede ${nome}`);
  }
});

test('la pagina mostra le righe controllate qui, e nessun\'altra', () => {
  const elenchi = [...leggi('not-added.astro').matchAll(/\{\[([^\]]+)\]\.map\(\(riga\)/g)].map((m) => m[1].match(/\w+/g));
  assert.deepEqual(elenchi, [Object.keys(SPUNTATE), Object.keys(BARRATE)]);
});
