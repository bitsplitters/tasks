// Le immagini delle funzionalità (spec 2026-12-08-immagini-delle-funzionalita-design.md, §6, nel repo
// team-tasks-manager). Il Markdown scrive solo il nome e l'alt:
//
//   <picture class="screen-steps" data-schermata="channel-tick">
//     <img alt="…" />
//   </picture>
//
// Il resto lo mette questo plugin: la `source` del telefono, fino a 640 px, col file `-mobile`; l'`img` col file
// `-desktop`; le misure lette dal PNG, che è a 2×, quindi la metà dei pixel; il caricamento pigro. I file stanno in
// public/screens/ per l'inglese e in public/screens/<prefisso>/ per le traduzioni: la lingua è quella del file Markdown.
// Un file che manca ferma la build col suo nome. Così rifare le immagini (scripts/schermate.cjs) non tocca il Markdown,
// e nemmeno la `fonte` delle traduzioni.
//
// Il blocco va scritto su righe sue, come sopra: per il Markdown è un blocco HTML, cioè un nodo solo. A questo punto
// della pipeline l'HTML scritto a mano è ancora testo grezzo (rehype-raw lo trasforma dopo i plugin), quindi qui si
// riscrive il testo del nodo `raw`. Un `data-schermata` in un'altra forma è un errore, non un'immagine che sparisce.
import { closeSync, existsSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { linguaDiUnFile, percorsoDelFile } from './lingua-del-file.mjs';

const BLOCCO = /<picture class="([^"]+)" data-schermata="([a-z0-9-]+)">\s*<img alt="([^"]*)"\s*\/?>\s*<\/picture>/g;
const TELEFONO = '(max-width: 640px)';
/** Le immagini sono fatte a 2×: la pagina le mostra a metà dei loro pixel. */
const SCALA = 2;

/** Larghezza e altezza di un PNG in pixel, dall'intestazione IHDR. */
export function misureDelPng(file) {
  const fd = openSync(file, 'r');
  try {
    const testa = Buffer.alloc(24);
    readSync(fd, testa, 0, 24, 0);
    if (testa.toString('latin1', 12, 16) !== 'IHDR') throw new Error(`rehype-schermate: ${file} non è un PNG`);
    return { larghezza: testa.readUInt32BE(16), altezza: testa.readUInt32BE(20) };
  } finally {
    closeSync(fd);
  }
}

/**
 * Il blocco completo di una schermata: `classe` e `alt` come li scrive il Markdown, `nome` dei file, `prefisso` della
 * lingua ('' per l'inglese), `cartella` è public/screens.
 */
export function htmlDellaSchermata({ classe, nome, alt, prefisso, cartella }) {
  const sotto = prefisso ? `${prefisso}/` : '';
  const misure = (misura) => {
    const file = join(cartella, prefisso, `${nome}-${misura}.png`);
    if (!existsSync(file)) throw new Error(`rehype-schermate: manca ${file} (data-schermata="${nome}")`);
    const { larghezza, altezza } = misureDelPng(file);
    return `width="${Math.round(larghezza / SCALA)}" height="${Math.round(altezza / SCALA)}"`;
  };
  return `<picture class="${classe}">\n` +
    `  <source media="${TELEFONO}" srcset="/screens/${sotto}${nome}-mobile.png" ${misure('mobile')} />\n` +
    `  <img src="/screens/${sotto}${nome}-desktop.png" ${misure('desktop')} loading="lazy" decoding="async" ` +
    `alt="${alt}" />\n</picture>`;
}

/** I nomi delle schermate di un testo Markdown, in ordine. Per il test che cerca i file in ogni lingua. */
export function schermateDi(testo) {
  return [...testo.matchAll(/data-schermata="([^"]*)"/g)].map((m) => m[1]);
}

export default function rehypeSchermate(opzioni = {}) {
  const cartella = opzioni.cartella ?? join(process.cwd(), 'public', 'screens');
  return (tree, file) => {
    const percorso = percorsoDelFile(file);
    const prefisso = linguaDiUnFile(percorso)?.prefisso ?? '';
    const visita = (n) => {
      if (n.type === 'raw' && n.value.includes('data-schermata')) {
        n.value = n.value.replace(BLOCCO, (_, classe, nome, alt) =>
          htmlDellaSchermata({ classe, nome, alt, prefisso, cartella }));
        if (n.value.includes('data-schermata')) {
          throw new Error(`rehype-schermate: in ${percorso} c'è un data-schermata fuori dalla forma ` +
            '<picture class="…" data-schermata="…"><img alt="…" /></picture>, su righe sue');
        }
      }
      (n.children ?? []).forEach(visita);
    };
    visita(tree);
  };
}
