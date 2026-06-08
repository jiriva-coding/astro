export const SITE_TITLE = 'My Astro Site';

export const NAV_LINKS = [
	{ label: 'Home', href: '/' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'About', href: '/about' },
	{ label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_LINKS = [
	{ label: 'About', href: '/about' },
	{ label: 'Contact', href: '/contact' },
	{ label: 'GitHub', href: 'https://github.com', external: true },
] as const;
