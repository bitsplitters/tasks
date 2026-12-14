/*
 * L'esempio di /config webhook › Example nella lingua della pagina: il metodo, l'URL, gli header e il body del blocco di
 * codice. Lo usa SchermateFunzioni.astro (config-webhook): la modale di create compilata con l'esempio di cui parla la
 * pagina. Solo sul server: legge il Markdown della pagina.
 */
import fs from 'node:fs';
import path from 'node:path';
import { datiDi, type Lingua } from '../i18n/lingue.ts';

export interface EsempioDelWebhook {
  metodo: string;
  url: string;
  headers: string;
  /** Il JSON su più righe, come lo scrive la pagina. */
  body: string;
}

/** I quattro campi dell'esempio; un errore se la pagina non l'ha più nella forma che si cerca. */
export function esempioDelWebhookDi(lingua: Lingua): EsempioDelWebhook {
  const prefisso = datiDi(lingua).prefisso;
  const file = path.join(process.cwd(), 'src', 'content',
    ...(prefisso ? ['traduzioni', prefisso] : ['docs']), 'config-webhook.md');
  const md = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  // La prima riga ha l'etichetta del metodo nella lingua della pagina (Method, Metodo, Méthode…); le altre no.
  const trovato = /^```\n[^:\n]+:\s+(GET|POST|PUT|DELETE)\nURL:\s+(\S+)\nHeaders:\s+(.+)\nBody:\n([\s\S]*?)\n```$/m
    .exec(md);
  if (!trovato) throw new Error(`${file}: manca l'esempio del webhook, «Method: …» seguito da URL, Headers e Body`);
  const [, metodo, url, headers, body] = trovato;
  return { metodo, url, headers, body };
}
