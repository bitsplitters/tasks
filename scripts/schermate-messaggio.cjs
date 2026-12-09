/*
 * Le immagini di From a message (public/screens/[<prefisso>/]from-message-<funzione>-<misura>.png): per «Add to a
 * list» e per «New list from message» il menu del messaggio col puntatore sulla voce e quello che appare dopo, dalla
 * pagina src/video/SchermateMessaggio.astro.
 *
 * Con astro dev acceso (npx astro dev --host 127.0.0.1 --port 4321), dalla cartella tasks:
 *
 *   node scripts/schermate-messaggio.cjs                 le quattro immagini inglesi, in public/screens
 *   node scripts/schermate-messaggio.cjs --lingua it     le quattro immagini italiane, in public/screens/it
 *
 * La larga ha le due scene affiancate, la stretta una sopra l'altra, per il telefono. Tutte e due sono a 2×, sullo
 * sfondo trasparente: la pagina le mostra più piccole della misura vera, larghe quanto la colonna del testo, e a 2×
 * restano nitide anche così. Poi sharp, che arriva con Astro, le riduce a una tavolozza: un quarto del peso, senza
 * differenze che si vedano (prova dell'8/12: 46-73 KB invece di 166-256). Lo script stampa la misura in px CSS di
 * ognuna: sono width e height del <picture> nella pagina della lingua, da riallineare quando cambiano. Quando
 * rifarle: a ogni cambio dei testi del bot che mostrano (il menu App, la notifica dell'aggiunta, la modale di
 * /create-list), della lista d'esempio di getting-started.md o del messaggio di Mia (messaggio.aggiungi nei testi del
 * sito). --lingua vuole il codice di src/i18n/lingue.ts (es-ES, pt-BR). Servono playwright-core e Chrome, come per
 * scripts/schermate-lista.cjs (PLAYWRIGHT_CORE, CHROME); URL cambia l'indirizzo della pagina.
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PAGINA = process.env.URL || 'http://127.0.0.1:4321/schermate-messaggio';
const SCALA = 2;

/** Il prefisso della lingua (--lingua), dalle lingue pubblicate di src/i18n/lingue.ts. */
function prefissoDegliArgomenti(argomenti) {
  const i = argomenti.indexOf('--lingua');
  if (i < 0) return '';
  const codice = argomenti[i + 1];
  const sorgente = fs.readFileSync(path.join(__dirname, '..', 'src', 'i18n', 'lingue.ts'), 'utf8');
  const riga = sorgente.split(/\r?\n(?=\s*\{)/).find((r) => r.includes(`codice: '${codice}'`));
  if (!codice || !riga || !/pubblicata: true/.test(riga)) throw new Error(`--lingua vuole una lingua pubblicata, non ${codice}`);
  return /prefisso: '([^']*)'/.exec(riga)[1];
}

(async () => {
  const prefisso = prefissoDegliArgomenti(process.argv.slice(2));
  const uscita = path.join(__dirname, '..', 'public', 'screens', prefisso);
  fs.mkdirSync(uscita, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME });
  try {
    const page = await browser.newPage({ viewport: { width: 1100, height: 1400 }, deviceScaleFactor: SCALA });
    page.on('pageerror', (e) => console.error(e.message));
    await page.goto(`${PAGINA}${prefisso ? `/${prefisso}` : ''}`, { waitUntil: 'load' });
    // La pagina mette il sottomenu, il puntatore e l'altezza delle scene dopo i font, poi scrive data-pronto.
    await page.waitForFunction(() => document.documentElement.dataset.pronto !== undefined);
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => undefined))));
    for (const composto of ['add-desktop', 'add-mobile', 'new-desktop', 'new-mobile']) {
      const box = page.locator(`[data-composto="${composto}"]`);
      const { width, height } = await box.boundingBox();
      const file = path.join(uscita, `from-message-${composto}.png`);
      const png = await box.screenshot({ type: 'png', omitBackground: true });
      await sharp(png).png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }).toFile(file);
      const kb = Math.round(fs.statSync(file).size / 1024);
      console.log(`${path.relative(process.cwd(), file)}: ${Math.round(width)} × ${Math.round(height)} px CSS, ${kb} KB`);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
