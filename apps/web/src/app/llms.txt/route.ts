import { appConfig } from '@/config/app';
import { seoConfig } from '@/config/seo';
import { normalizeSiteOrigin } from '@/features/sitemap/sitemap-xml';

export const dynamic = 'force-static';

/**
 * `/llms.txt` (https://llmstxt.org), where an AI tool looks first. The
 * documentation is a separate app under `/docs` with an index of its own,
 * so this file says what Lucidity.js is and points there, then lists the
 * marketing site's two pages, the same two its sitemap lists.
 */
export function GET() {
  const origin = normalizeSiteOrigin(appConfig.baseUrl);
  const docs = normalizeSiteOrigin(appConfig.docsUrl);

  const text = [
    '# Lucidity.js',
    '',
    `> ${seoConfig.description}`,
    '',
    seoConfig.title,
    '',
    '## Documentation',
    '',
    `- [Documentation index](${docs}/llms.txt): Every documentation page, with a line on each.`,
    `- [Full documentation](${docs}/llms-full.txt): The text of every documentation page in one file.`,
    `- [Get started](${docs}/get-started)`,
    '',
    '## Site',
    '',
    `- [Lucidity.js](${origin}/)`,
    `- [Talk to sales](${origin}/sales)`,
    '',
  ].join('\n');

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
