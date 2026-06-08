export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
];

/**
 * Return true when `currentPath` matches `href` exactly,
 * or when `currentPath` starts with `href/` (for nested routes).
 */
export function isActivePath(href: string, currentPath: string): boolean {
  if (href === '/') return currentPath === '/';
  const normalizedHref = href.replace(/\/+$/, '');
  const normalizedPath = currentPath.replace(/\/+$/, '');
  return (
    normalizedPath === normalizedHref ||
    normalizedPath.startsWith(`${normalizedHref}/`)
  );
}

/**
 * Build breadcrumb items from a URL path.
 * E.g. "/blog/my-post" → [{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "My Post", href: "/blog/my-post" }]
 */
export function buildBreadcrumbs(path: string): { label: string; href: string }[] {
  const crumbs: { label: string; href: string }[] = [{ label: 'Home', href: '/' }];
  const segments = path.split('/').filter(Boolean);

  let accumulated = '';
  for (const segment of segments) {
    accumulated += `/${segment}`;
    const label = segment
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
    crumbs.push({ label, href: accumulated });
  }

  return crumbs;
}
