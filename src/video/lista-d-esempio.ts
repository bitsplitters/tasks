/*
 * La lista d'esempio di Getting started nella lingua della pagina: il titolo in corsivo prima del blocco di codice
 * («*Saturday tournament*:») e le righe del blocco, un trattino per task, due spazi prima del trattino per un subtask.
 * La usano le pagine delle schermate (Schermate.astro, SchermateMessaggio.astro, SchermateFunzioni.astro): le immagini
 * mostrano la lista di cui parla il testo. Solo sul server: legge il Markdown della pagina.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Lista, Task } from '../components/home/demo/modello.ts';
import { datiDi, type Lingua } from '../i18n/lingue.ts';

export interface RigaDEsempio {
  sub: boolean;
  testo: string;
}

/** Il titolo e le righe della lista d'esempio; un errore se la pagina non l'ha più nella forma che si cerca. */
export function esempioDi(lingua: Lingua): { titolo: string; righe: RigaDEsempio[] } {
  const prefisso = datiDi(lingua).prefisso;
  const file = path.join(process.cwd(), 'src', 'content',
    ...(prefisso ? ['traduzioni', prefisso] : ['docs']), 'getting-started.md');
  const md = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  // Prima dei due punti uno spazio facoltativo: il francese ci mette lo spazio insecabile («*Tournoi du samedi* :»).
  const esempio = /\*([^*\n]+)\*[  ]?:\s*\n+```\n([\s\S]*?)```/.exec(md);
  if (!esempio) throw new Error(`${file}: manca la lista d'esempio, «*titolo*:» seguito dal blocco di codice`);
  const righe = esempio[2].split('\n').filter((r) => r.trim()).map((r) => {
    const riga = /^(\s*)- (.+)$/.exec(r);
    if (!riga) throw new Error(`${file}: «${r}» non è una riga della lista`);
    return { sub: riga[1].length > 0, testo: riga[2] };
  });
  return { titolo: esempio[1], righe };
}

/** La lista d'esempio come la salva il bot: le posizioni numerate, nessun task fatto, senza owner né promemoria. */
export function listaDEsempio(lingua: Lingua): Lista {
  const { titolo, righe } = esempioDi(lingua);
  let main = 0;
  let sub = 0;
  const tasks: Task[] = righe.map((r) => {
    if (r.sub) sub += 1;
    else [main, sub] = [main + 1, 0];
    return { pos: { main, sub }, testo: r.testo, fatto: false };
  });
  return { titolo, tasks };
}
