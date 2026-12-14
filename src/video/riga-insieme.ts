/*
 * La riga di Editing a list by hand › Putting it together nella lingua della pagina: l'unico blocco di codice di
 * writing-a-list.md che mette insieme owner, canale, ruolo e link. La usa SchermateFunzioni.astro (writing-together):
 * la modale col testo, poi la riga che ne esce, coi nomi della pagina. Solo sul server: legge il Markdown della pagina.
 */
import fs from 'node:fs';
import path from 'node:path';
import { datiDi, type Lingua } from '../i18n/lingue.ts';

export interface RigaInsieme {
  /** La riga come la scrive la pagina, col trattino: il testo della modale. */
  riga: string;
  /** I nomi dell'owner, del canale e del ruolo, senza @ e #. */
  owner: string;
  canale: string;
  ruolo: string;
  /** Il testo dopo l'owner e i due punti, coi nomi come li scrive la pagina. */
  testo: string;
}

/** La riga e i suoi nomi; un errore se la pagina non l'ha più nella forma che si cerca. */
export function rigaInsiemeDi(lingua: Lingua): RigaInsieme {
  const prefisso = datiDi(lingua).prefisso;
  const file = path.join(process.cwd(), 'src', 'content',
    ...(prefisso ? ['traduzioni', prefisso] : ['docs']), 'writing-a-list.md');
  const md = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const trovata = /^```\n(- @(\S+): (.*\]\(mailto:[^)\n]+\).*))\n```$/m.exec(md);
  if (!trovata) throw new Error(`${file}: manca la riga di Putting it together, «- @Nome: …» con un link mailto`);
  const [, riga, owner, testo] = trovata;
  const canale = /#([\p{L}\p{N}_-]+)/u.exec(testo)?.[1];
  const ruolo = /@([\p{L}\p{N}_-]+)/u.exec(testo)?.[1];
  if (!canale || !ruolo) throw new Error(`${file}: la riga di Putting it together non ha un canale e un ruolo`);
  return { riga, owner, canale, ruolo, testo };
}
