/*
 * llms.txt (https://llmstxt.org): il sito in poche righe per i modelli linguistici, con l'elenco delle pagine e le loro
 * descrizioni (analisi SEO del 15/12, raccomandazione 15, nel repo team-tasks-manager). È facoltativo: Google non lo
 * usa e per gli altri motori non c'è prova che conti. Costa poco perché lo scrive la build con gli stessi dati delle
 * pagine (titoli, descrizioni, gruppi e ordine della documentazione, i casi d'uso), quindi non resta indietro.
 *
 * Solo le pagine inglesi, nei gruppi dell'indice; le altre lingue in fondo, con l'indice della documentazione di
 * ognuna. Non è nella sitemap: @astrojs/sitemap elenca le pagine, non gli endpoint.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LINGUE_PUBBLICATE } from '../i18n/lingue.ts';
import { t } from '../i18n/t.ts';
import { GRUPPI_DOCS } from '../lib/gruppi-docs';
import { PERCORSO as VIDEO_TUTORIAL } from '../lib/tutorial';

export const GET: APIRoute = async ({ site }) => {
  const abs = (pagina: string) => new URL(pagina, site).href;
  const voce = (titolo: string, url: string, descrizione?: string) =>
    `- [${titolo}](${url})${descrizione ? `: ${descrizione}` : ''}`;
  const docs = (await getCollection('docs')).sort((a, b) => a.data.order - b.data.order);
  const casi = (await getCollection('useCases')).sort((a, b) => a.data.order - b.data.order);

  const righe = [
    '# Team Tasks Manager',
    '',
    `> ${t('en', 'home.description')}`,
    '',
    'Team Tasks Manager (TTM) is a Discord bot and Discord Activity made by bitsplitters (https://bitsplitters.app/).',
    `Add it to a server: ${abs('/invite/')}. Support server: https://discord.gg/ec7j5YRc4R.`,
    '',
  ];
  for (const gruppo of GRUPPI_DOCS) {
    const pagine = docs.filter((d) => d.data.group === gruppo.name);
    if (pagine.length === 0) continue;
    righe.push(`## ${t('en', `docs.gruppo.${gruppo.chiave}`)}`, '');
    righe.push(...pagine.map((d) => voce(d.data.title, abs(`/docs/${d.id}/`), d.data.description)), '');
  }
  // Le guide e il confronto: Markdown in src/pages/guides/ e src/pages/compare/ (layouts/Articolo.astro e Confronto.astro).
  const articoli = Object.entries(import.meta.glob<{ frontmatter: { title: string; description?: string } }>(
    ['./guides/*.md', './compare/*.md'], { eager: true },
  )).map(([file, m]) => voce(m.frontmatter.title, abs(`${file.slice(1, -3)}/`), m.frontmatter.description));
  righe.push('## Guides', '', ...articoli, '');
  // La pagina del video tutorial (spec 2026-12-21-pagina-video-tutorial-design.md, §7, nel repo team-tasks-manager).
  righe.push('## Videos', '', voce(t('en', 'tutorial.titolo'), abs(VIDEO_TUTORIAL), t('en', 'tutorial.descrizione')), '');
  righe.push('## Use cases', '', ...casi.map((c) => voce(c.data.title, abs(`/use-cases/${c.id}/`), c.data.description)), '');
  righe.push(
    '## Optional',
    '',
    voce('Plans and pricing', abs('/premium/')),
    ...LINGUE_PUBBLICATE.filter((l) => l.prefisso).map((l) => voce(`Documentation in ${l.nome}`, abs(`/${l.prefisso}/docs/`))),
    '',
  );
  return new Response(righe.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
