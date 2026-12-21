/*
 * I sottotitoli WebVTT del video tutorial, uno per lingua pubblicata: /videos/to-do-list-in-discord/it.vtt e gli altri,
 * `en.vtt` per l'inglese (spec 2026-12-21-pagina-video-tutorial-design.md, §5, nel repo team-tasks-manager). Li scrive la
 * build dagli stessi testi della trascrizione della pagina (src/lib/tutorial.ts). Non sono nella sitemap: è un
 * endpoint, come llms.txt.
 */
import type { APIRoute } from 'astro';
import { LINGUE_PUBBLICATE } from '../../../i18n/lingue.ts';
import type { Lingua } from '../../../i18n/lingue.ts';
import { sottotitoli } from '../../../lib/tutorial';

export function getStaticPaths() {
  return LINGUE_PUBBLICATE.map((l) => ({ params: { lingua: l.prefisso || 'en' }, props: { lingua: l.codice } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(sottotitoli((props as { lingua: Lingua }).lingua), { headers: { 'Content-Type': 'text/vtt; charset=utf-8' } });
