/*
 * IndexNow (analisi SEO del 15/12, raccomandazione 8, nel repo team-tasks-manager): dopo ogni pubblicazione il workflow
 * segnala a Bing, e agli altri motori che condividono IndexNow, gli URL cambiati, così arrivano in giornata senza
 * aspettare il crawler. Bing è l'indice di Copilot e una delle fonti di ChatGPT search. Google non usa IndexNow.
 *
 *   node scripts/indexnow.mjs elenco <sitemap pubblicata, URL o file> <sitemap nuova>
 *       Gli URL da segnalare, uno per riga: quelli nuovi, quelli col lastmod cambiato (src/lib/lastmod.mjs) e quelli
 *       senza lastmod, cioè home e indici, che cambiano con quasi ogni rilascio e non sanno dire quando. Se la sitemap
 *       pubblicata non si legge, tutti.
 *   node scripts/indexnow.mjs invia
 *       Manda gli URL della variabile d'ambiente URLS, uno per riga. Non va lanciato a mano: segnala davvero.
 *
 * La chiave non è un segreto: IndexNow la verifica leggendo il file che la contiene, pubblicato sul sito
 * (public/<chiave>.txt). Chi la cambia cambia anche quel file.
 */
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export const HOST = 'tasks.bitsplitters.app';
export const CHIAVE = '2c888389a8d54967f2312c45c86e12d9';
const PUNTO = 'https://api.indexnow.org/indexnow';

/** Gli URL di una sitemap, ognuno col suo lastmod ('' se non ce l'ha). */
export function vociDellaSitemap(xml) {
  const voci = new Map();
  for (const [, blocco] of String(xml).matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>([^<]+)<\/loc>/.exec(blocco)?.[1];
    if (loc) voci.set(loc.trim(), /<lastmod>([^<]+)<\/lastmod>/.exec(blocco)?.[1].trim() ?? '');
  }
  return voci;
}

/** Gli URL della sitemap nuova da segnalare rispetto a quella pubblicata, nell'ordine della nuova. */
export function daSegnalare(pubblicata, nuova) {
  return [...nuova].filter(([loc, lastmod]) => lastmod === '' || pubblicata.get(loc) !== lastmod).map(([loc]) => loc);
}

/** Il corpo della richiesta: solo URL di questo host, al più 10.000 come vuole il protocollo. */
export function corpo(urls) {
  const urlList = urls.filter((u) => new URL(u).host === HOST).slice(0, 10000);
  return { host: HOST, key: CHIAVE, keyLocation: `https://${HOST}/${CHIAVE}.txt`, urlList };
}

async function leggi(sorgente) {
  if (/^https?:\/\//.test(sorgente)) {
    const risposta = await fetch(sorgente);
    if (!risposta.ok) throw new Error(`${sorgente}: ${risposta.status}`);
    return risposta.text();
  }
  return readFile(sorgente, 'utf8');
}

async function elenco(pubblicata, nuova) {
  let vecchie = new Map();
  try {
    vecchie = vociDellaSitemap(await leggi(pubblicata));
  } catch (e) {
    console.error(`Sitemap pubblicata non letta (${e.message}): segnalo tutti gli URL.`);
  }
  for (const url of daSegnalare(vecchie, vociDellaSitemap(await leggi(nuova)))) console.log(url);
}

async function invia() {
  const urls = (process.env.URLS ?? '').split('\n').map((r) => r.trim()).filter(Boolean);
  const dati = corpo(urls);
  if (dati.urlList.length === 0) {
    console.log('Nessun URL da segnalare.');
    return;
  }
  const risposta = await fetch(PUNTO, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify(dati),
  });
  // 200 e 202 sono buoni (202: la chiave è ancora da verificare); 403 chiave non valida, 422 URL di un altro host,
  // 429 troppe richieste.
  console.log(`IndexNow: ${dati.urlList.length} URL, risposta ${risposta.status}`);
  if (risposta.status !== 200 && risposta.status !== 202) {
    console.error(await risposta.text());
    process.exitCode = 1;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [comando, ...argomenti] = process.argv.slice(2);
  if (comando === 'elenco' && argomenti.length === 2) await elenco(argomenti[0], argomenti[1]);
  else if (comando === 'invia') await invia();
  else {
    console.error('Uso: node scripts/indexnow.mjs elenco <sitemap pubblicata> <sitemap nuova> | invia');
    process.exitCode = 2;
  }
}
