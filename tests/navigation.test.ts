import { describe, it, expect } from 'vitest';
import { NAV_ITEMS, isActivePath, buildBreadcrumbs } from '../src/utils/navigation';

describe('NAV_ITEMS', () => {
  it('contains at least one item', () => {
    expect(NAV_ITEMS.length).toBeGreaterThan(0);
  });

  it('every item has label and href', () => {
    for (const item of NAV_ITEMS) {
      expect(item.label).toBeTruthy();
      expect(item.href).toBeTruthy();
    }
  });

  it('first item is Home with href "/"', () => {
    expect(NAV_ITEMS[0]).toEqual({ label: 'Home', href: '/' });
  });
});

describe('isActivePath', () => {
  it('matches root path exactly', () => {
    expect(isActivePath('/', '/')).toBe(true);
  });

  it('root does not match non-root paths', () => {
    expect(isActivePath('/', '/about')).toBe(false);
  });

  it('matches exact non-root path', () => {
    expect(isActivePath('/about', '/about')).toBe(true);
  });

  it('matches child path', () => {
    expect(isActivePath('/blog', '/blog/my-post')).toBe(true);
  });

  it('does not match sibling path', () => {
    expect(isActivePath('/blog', '/about')).toBe(false);
  });

  it('does not match partial segment overlap', () => {
    expect(isActivePath('/blog', '/blogging')).toBe(false);
  });

  it('handles trailing slashes', () => {
    expect(isActivePath('/about/', '/about')).toBe(true);
    expect(isActivePath('/about', '/about/')).toBe(true);
  });
});

describe('buildBreadcrumbs', () => {
  it('returns only Home for root path', () => {
    expect(buildBreadcrumbs('/')).toEqual([{ label: 'Home', href: '/' }]);
  });

  it('builds crumbs for single segment', () => {
    expect(buildBreadcrumbs('/about')).toEqual([
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
    ]);
  });

  it('builds crumbs for nested path', () => {
    expect(buildBreadcrumbs('/blog/my-post')).toEqual([
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog' },
      { label: 'My Post', href: '/blog/my-post' },
    ]);
  });

  it('capitalizes each word in a segment', () => {
    const crumbs = buildBreadcrumbs('/multi-word-segment');
    expect(crumbs[1].label).toBe('Multi Word Segment');
  });

  it('handles three-level nesting', () => {
    const crumbs = buildBreadcrumbs('/a/b/c');
    expect(crumbs).toHaveLength(4);
    expect(crumbs[3]).toEqual({ label: 'C', href: '/a/b/c' });
  });
});
