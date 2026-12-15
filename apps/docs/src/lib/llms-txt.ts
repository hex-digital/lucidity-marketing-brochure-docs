import { llms } from 'fumadocs-core/source';
import { appConfig } from '@/config/app';
import { seoConfig } from '@/config/seo';
import { joinPublicDocsUrl } from '@/lib/join-public-docs-url';
import { source } from '@/lib/source';

/** A Markdown link whose address is a path, as Fumadocs writes them: `](/get-started)`. */
const PATH_LINK = /\]\((\/[^)\s]*)\)/g;

/**
 * The docs index at `/docs/llms.txt` (https://llmstxt.org): a heading, the
 * docs' own description, then every page in the sidebar's order.
 *
 * Fumadocs writes each link with the page's path inside the docs app
 * (`/get-started`). On the public site the docs sit under `/docs`, so those
 * links answered 404; each is rewritten to the page's full public address.
 * A folder with no description was listed as "undefined"; it now has none.
 */
export function docsLlmsTxt(): string {
  const index = llms(source, {
    renderDescription(node, ctx) {
      if (typeof node.description === 'string') return node.description;
      if (node.type === 'page')
        return source.getNodePage(node, ctx.lang)?.data.description ?? '';
      return '';
    },
  }).index();

  // The first line is the page tree's name; the file's own heading replaces it.
  const pages = index
    .split('\n')
    .slice(1)
    .join('\n')
    .replace(
      PATH_LINK,
      (_link, path: string) => `](${joinPublicDocsUrl(appConfig.baseUrl, path)})`,
    );

  return [
    '# Lucidity.js documentation',
    '',
    `> ${seoConfig.description}`,
    '',
    `The full text of every page is in one file at ${joinPublicDocsUrl(appConfig.baseUrl, '/llms-full.txt')}.`,
    pages,
  ]
    .join('\n')
    .trimEnd()
    .concat('\n');
}
