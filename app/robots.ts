import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: [] }],
    sitemap: 'https://usa-iptv-stream.com/sitemap.xml',
  };
}
