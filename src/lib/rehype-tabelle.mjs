// Le tabelle a schede sul telefono. Una tabella con tre colonne o più non ci sta in una colonna stretta: scorreva di
// lato, con le ultime colonne fuori dallo schermo e niente che lo dicesse. Dove lo spazio manca, docs.css fa di ogni riga
// una scheda: la prima cella col testo è il titolo, le altre stanno sotto, col nome della loro colonna davanti.
//
// Il CSS il nome della colonna non può leggerlo dall'intestazione, quindi lo scrive qui, in `data-col`. I ruoli ARIA
// servono perché `display: block` toglie alla tabella la sua struttura per gli screen reader. Le tabelle a due colonne
// restano com'erano: ci stanno.
//
// Le icone delle celle sono HTML scritto a mano, a questo punto della pipeline ancora testo grezzo (`raw`).
const eTag = (n, tag) => n?.type === 'element' && n.tagName === tag;
const figliDi = (n, ...tag) => (n?.children ?? []).filter((f) => tag.some((t) => eTag(f, t)));
const testoDi = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(testoDi).join('')).trim();
const haImmagine = (n) => (n.type === 'raw' ? /<img\b/.test(n.value) : eTag(n, 'img') || (n.children ?? []).some(haImmagine));

const classe = (n, nome) => {
  n.properties.className = [...(n.properties.className ?? []), nome];
};

export function tabellaASchede(tabella) {
  const testa = figliDi(figliDi(tabella, 'thead')[0], 'tr')[0];
  const corpo = figliDi(tabella, 'tbody')[0];
  if (!testa || !corpo) return false;
  const colonne = figliDi(testa, 'th').map(testoDi);
  if (colonne.length < 3) return false;

  classe(tabella, 'schede');
  tabella.properties.role = 'table';
  for (const gruppo of [figliDi(tabella, 'thead')[0], corpo]) gruppo.properties.role = 'rowgroup';
  testa.properties.role = 'row';
  for (const th of figliDi(testa, 'th')) th.properties.role = 'columnheader';

  const righe = figliDi(corpo, 'tr').map((tr) => figliDi(tr, 'td', 'th'));
  // La colonna del titolo: la prima che ha testo in ogni riga. Prima può esserci quella dell'icona, senza intestazione.
  const titolo = Math.max(0, colonne.findIndex((_, i) => righe.every((celle) => celle[i] && testoDi(celle[i]))));
  const conNome = colonne.filter((nome, i) => nome && i !== titolo).length;
  for (const tr of figliDi(corpo, 'tr')) tr.properties.role = 'row';
  for (const celle of righe) {
    celle.forEach((cella, i) => {
      cella.properties.role = 'cell';
      if (i === titolo) classe(cella, 'sc-titolo');
      else if (!testoDi(cella) && !haImmagine(cella)) classe(cella, 'sc-vuota');
      else if (!colonne[i]) classe(cella, 'sc-icona');
      // Con una sola colonna oltre al titolo il suo nome non dice niente: è la descrizione.
      else if (conNome > 1) cella.properties.dataCol = colonne[i];
    });
  }
  return true;
}

export default function rehypeTabelle() {
  return (tree) => {
    const visita = (n) => {
      if (eTag(n, 'table')) tabellaASchede(n);
      else (n.children ?? []).forEach(visita);
    };
    visita(tree);
  };
}
