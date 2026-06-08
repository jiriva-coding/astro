import { describe, it, expect } from 'vitest';
import { SITE_CONFIG, getFullTitle, getCanonicalUrl } from '../src/utils/site-config';

describe('SITE_CONFIG', () => {
  it('has required fields', () => {
    expect(SITE_CONFIG.title).toBe('My Astro Site');
    expect(SITE_CONFIG.description).toBeTruthy();
    expect(SITE_CONFIG.lang).toBe('en');
    expect(SITE_CONFIG.author).toBeTruthy();
    expect(SITE_CONFIG.url).toMatch(/^https?:\/\//);
  });
});

describe('getFullTitle', () => {
  it('returns site title when no page title provided', () => {
    expect(getFullTitle()).toBe('My Astro Site');
  });

  it('returns site title for empty string', () => {
    expect(getFullTitle('')).toBe('My Astro Site');
  });

  it('combines page title with site title', () => {
    expect(getFullTitle('About')).toBe('About | My Astro Site');
  });

  it('handles page title with special characters', () => {
    expect(getFullTitle('Hello & World')).toBe('Hello & World | My Astro Site');
  });
});

describe('getCanonicalUrl', () => {
  it('produces full URL for root path', () => {
    expect(getCanonicalUrl('/')).toBe('https://example.com/');
  });

  it('produces full URL for nested path', () => {
    expect(getCanonicalUrl('/blog/hello')).toBe('https://example.com/blog/hello');
  });

  it('prepends slash when path has none', () => {
    expect(getCanonicalUrl('about')).toBe('https://example.com/about');
  });
});
