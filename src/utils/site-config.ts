export const SITE_CONFIG = {
  title: 'My Astro Site',
  description: 'A minimal Astro starter project',
  lang: 'en',
  author: 'Astro Developer',
  url: 'https://example.com',
} as const;

export type SiteConfig = typeof SITE_CONFIG;

export function getFullTitle(pageTitle?: string): string {
  if (!pageTitle) return SITE_CONFIG.title;
  return `${pageTitle} | ${SITE_CONFIG.title}`;
}

export function getCanonicalUrl(path: string): string {
  const base = SITE_CONFIG.url.replace(/\/+$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}
