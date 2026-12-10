import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const BASE = 'https://justin-scott.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/projects', '/projects/leasetrace'].map((path) => ({
    url: `${BASE}${path}`,
  }));
}
