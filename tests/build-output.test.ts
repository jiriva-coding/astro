import { describe, it, expect, beforeAll } from 'vitest';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as cheerio from 'cheerio';

const ROOT = resolve(import.meta.dirname, '..');
let $: cheerio.CheerioAPI;

beforeAll(() => {
  execSync('npm run build', { cwd: ROOT, stdio: 'pipe' });
  const html = readFileSync(resolve(ROOT, 'dist/index.html'), 'utf-8');
  $ = cheerio.load(html);
});

describe('index.html build output', () => {
  it('sets lang="en" on <html>', () => {
    expect($('html').attr('lang')).toBe('en');
  });

  it('has a <title> matching site config', () => {
    expect($('title').text()).toBe('My Astro Site');
  });

  it('includes meta description', () => {
    expect($('meta[name="description"]').attr('content')).toBeTruthy();
  });

  it('includes meta author', () => {
    expect($('meta[name="author"]').attr('content')).toBeTruthy();
  });

  it('includes canonical link', () => {
    const canonical = $('link[rel="canonical"]').attr('href');
    expect(canonical).toBe('https://example.com/');
  });

  it('includes Astro generator meta tag', () => {
    expect($('meta[name="generator"]').attr('content')).toMatch(/^Astro/);
  });

  it('renders navigation with links', () => {
    const links = $('nav a');
    expect(links.length).toBeGreaterThanOrEqual(3);
    expect(links.first().attr('href')).toBe('/');
  });

  it('marks the Home link as aria-current="page"', () => {
    const homeLink = $('nav a[href="/"]');
    expect(homeLink.attr('aria-current')).toBe('page');
  });

  it('renders main heading', () => {
    expect($('main h1').text()).toBe('My Astro Site');
  });

  it('renders site description in main', () => {
    expect($('main p').text()).toContain('minimal Astro starter');
  });
});
