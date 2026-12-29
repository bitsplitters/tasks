/*
 * Le immagini delle funzionalità (spec 2026-12-08-immagini-delle-funzionalita-design.md, nel repo team-tasks-manager):
 * ogni [data-composto] delle pagine delle schermate diventa public/screens/[<prefisso>/]<data-composto>.png. Le pagine
 * sono src/video/SchermateFunzioni.astro e SchermateMessaggio.astro, che esistono solo con astro dev.
 *
 * Con astro dev acceso (npx astro dev --host 127.0.0.1 --port 4321), dalla cartella tasks:
 *
 *   node scripts/schermate.cjs                          tutte le immagini, in tutte le lingue pubblicate
 *   node scripts/schermate.cjs --lingua it              solo quelle italiane, in public/screens/it
 *   node scripts/schermate.cjs --solo tick,more         solo le composizioni che cominciano così
 *   node scripts/schermate.cjs --pagina schermate-messaggio
 *
 * Le immagini sono a 2×, sullo sfondo trasparente: la pagina del sito le mostra più piccole, larghe quanto la colonna
 * del testo, e a 2× restano nitide anche così. Poi sharp, che arriva con Astro, le riduce a una tavolozza: un quarto
 * del peso, senza differenze che si vedano (prova dell'8/12: 46-73 KB invece di 166-256). Le misure nella pagina del
 * sito le mette src/lib/rehype-schermate.mjs, dal PNG: rifarle non tocca il Markdown. Quando rifarle: a ogni cambio
 * dei testi del bot che mostrano, della lista d'esempio di getting-started.md o dell'aspetto della demo. --lingua
 * vuole il codice di src/i18n/lingue.ts (es-ES, pt-BR). Servono playwright-core e Chrome, come per
 * scripts/registra-video.cjs (PLAYWRIGHT_CORE, CHROME); URL cambia l'indirizzo del server.
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SERVER = (process.env.URL || 'http://127.0.0.1:4321').replace(/\/$/, '');
const PAGINE = ['schermate-funzioni', 'schermate-messaggio'];
const SCALA = 2;

/** Il valore dell'opzione, o undefined. */
function opzione(argomenti, nome) {
  const i = argomenti.indexOf(nome);
  if (i < 0) return undefined;
  if (!argomenti[i + 1] || argomenti[i + 1].startsWith('--')) throw new Error(`${nome} vuole un valore`);
  return argomenti[i + 1];
}

/** Le lingue pubblicate di src/i18n/lingue.ts: codice e prefisso. */
function lingue() {
  const sorgente = fs.readFileSync(path.join(__dirname, '..', 'src', 'i18n', 'lingue.ts'), 'utf8');
  return sorgente.split(/\r?\n(?=\s*\{)/)
    .filter((r) => /codice: '/.test(r) && /pubblicata: true/.test(r))
    .map((r) => ({ codice: /codice: '([^']*)'/.exec(r)[1], prefisso: /prefisso: '([^']*)'/.exec(r)[1] }));
}

(async () => {
  const argomenti = process.argv.slice(2);
  const tutte = lingue();
  const codice = opzione(argomenti, '--lingua');
  const scelte = codice ? tutte.filter((l) => l.codice === codice) : tutte;
  if (scelte.length === 0) throw new Error(`--lingua vuole una lingua pubblicata, non ${codice}`);
  const pagina = opzione(argomenti, '--pagina');
  if (pagina && !PAGINE.includes(pagina)) throw new Error(`--pagina vuole una di ${PAGINE.join(', ')}`);
  const solo = (opzione(argomenti, '--solo') ?? '').split(',').filter(Boolean);
  const browser = await chromium.launch({ executablePath: CHROME });
  let fatte = 0;
  try {
    for (const p of pagina ? [pagina] : PAGINE) {
      for (const l of scelte) {
        const uscita = path.join(__dirname, '..', 'public', 'screens', l.prefisso);
        fs.mkdirSync(uscita, { recursive: true });
        // Il fuso del dispositivo è quello della demo (demo/modello.ts, ZONA): l'Activity non aggiunge l'ora del
        // dispositivo sotto i campi del promemoria, e le immagini vengono uguali su ogni macchina.
        const page = await browser.newPage({
          viewport: { width: 1400, height: 1400 }, deviceScaleFactor: SCALA, timezoneId: 'Europe/Rome',
        });
        page.on('pageerror', (e) => console.error(`${p} ${l.codice}: ${e.message}`));
        await page.goto(`${SERVER}/${p}${l.prefisso ? `/${l.prefisso}` : ''}`, { waitUntil: 'load' });
        // La pagina mette gli stati, il puntatore e le misure dopo i font, poi scrive data-pronto; un errore va nel
        // titolo.
        await page.waitForFunction(() => document.documentElement.dataset.pronto !== undefined ||
          document.title.startsWith('ERRORE'));
        const titolo = await page.title();
        if (titolo.startsWith('ERRORE')) throw new Error(`${p} ${l.codice}: ${titolo}`);
        // Le immagini (l'avatar, le emoji, le icone) decodificate prima della foto, non solo scaricate.
        await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => undefined))));
        // La scena stretta usa la maschera SVG di quella larga (stesso id): resta visibile anche quando la larga è nascosta,
        // altrimenti le icone col più perdono il disegno.
        await page.addStyleTag({ content: 'mask, mask * { visibility: visible !important; }' });
        const nomi = await page.locator('[data-composto]').evaluateAll((els) => els.map((e) => e.dataset.composto));
        for (const nome of nomi.filter((n) => solo.length === 0 || solo.some((s) => n.startsWith(s)))) {
          const box = page.locator(`[data-composto="${nome}"]`);
          const file = path.join(uscita, `${nome}.png`);
          // Le altre nascoste: una finestra più alta della sua composizione finirebbe nella foto di quella accanto.
          await page.evaluate((n) => document.querySelectorAll('[data-composto]').forEach((e) => {
            e.style.visibility = e.dataset.composto === n ? '' : 'hidden';
          }), nome);
          const png = await box.screenshot({ type: 'png', omitBackground: true });
          await sharp(png).png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }).toFile(file);
          const { width, height } = await sharp(file).metadata();
          const kb = Math.round(fs.statSync(file).size / 1024);
          console.log(`${path.relative(process.cwd(), file)}: ${width / SCALA} × ${height / SCALA} px CSS, ${kb} KB`);
          fatte += 1;
        }
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
  if (fatte === 0) throw new Error('nessuna immagine: controlla --solo');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
