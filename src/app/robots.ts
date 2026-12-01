import type { MetadataRoute } from 'next';

/** Hidden from search engines until the client approves (docs/01-prd.md Q9). */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}
