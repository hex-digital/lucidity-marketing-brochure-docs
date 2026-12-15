import { appConfig } from '@/config/app';
import {
  buildSitemapIndex,
  normalizeSiteOrigin,
  xmlResponse,
} from '@/features/sitemap/sitemap-xml';
import { zoneUrl } from '@pkg/next-multizone/helpers/zoneUrl';

export const dynamic = 'force-static';

export async function GET() {
  const origin = normalizeSiteOrigin(appConfig.baseUrl);

  const body = buildSitemapIndex([
    `${origin}/sitemap-web.xml`,
    // zoneUrl returns an absolute URL (NEXT_PUBLIC_DOCS_URL is a full URL),
    // so prefixing the origin wrote it twice and hid the docs from crawlers.
    zoneUrl('docs', '/sitemap.xml'),
  ]);

  return xmlResponse(body);
}
