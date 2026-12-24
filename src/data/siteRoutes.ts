import { PROJECTS_DATA, RESEARCH_DATA } from './portfolio.ts';

export const SITE_NAME = 'by Tanishq';

export const SITE_NAV = [
  { path: '/about/', label: 'About' },
  { path: '/work-archive/', label: 'Work archive' },
  { path: '/blogs/', label: 'Writing' },
  { path: '/speaking/', label: 'Community' },
  { path: '/contact/', label: 'Contact' },
] as const;

export const [ABOUT, ARCHIVE, WRITING, COMMUNITY, CONTACT] = SITE_NAV;

export const RESUME = { path: '/resumeTanishqRay.pdf', label: 'Resume' } as const;
export const PRIMARY_MENU = [ABOUT, ARCHIVE, COMMUNITY, RESUME, CONTACT] as const;

export const projectPath = (id: string) => `/work/${id}/`;
const researchPath = (id: string) => `/blog/${id}/`;
export const researchListingPath = (id: string) => `${WRITING.path}#${id}`;
const researchDestinations: Readonly<Record<string, { projectId: string; section: string }>> = {
  'marrow-research': { projectId: 'marrow', section: 'marrow-overview' },
  clearspeak: { projectId: 'clearspeak', section: 'clearspeak-abstract' },
};

export const articlePath = (id: string) => {
  const destination = researchDestinations[id];
  return destination ? `${projectPath(destination.projectId)}#${destination.section}` : researchPath(id);
};

export const SITE_PAGES = [
  { path: '/', title: SITE_NAME, kind: 'home' },
  { path: ABOUT.path, title: 'About', kind: 'about' },
  { path: ARCHIVE.path, title: 'Work archive', kind: 'archive' },
  { path: WRITING.path, title: 'Research notes', kind: 'writing' },
  { path: COMMUNITY.path, title: 'Community', kind: 'community' },
  { path: CONTACT.path, title: 'Contact', kind: 'contact' },
  ...PROJECTS_DATA.map((item) => ({
    path: projectPath(item.id), title: item.title, kind: 'project' as const, item,
  })),
  ...RESEARCH_DATA.map((item) => ({
    path: researchPath(item.id), title: item.title, kind: 'article' as const, item,
  })),
] as const;

export const NOT_FOUND = { path: '/404.html', title: 'Page not found', kind: 'not-found' } as const;
export type SitePage = (typeof SITE_PAGES)[number] | typeof NOT_FOUND;

export function findSitePage(pathname: string): SitePage {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return SITE_PAGES.find((page) => page.path === path) ?? NOT_FOUND;
}

export function siteTitle(page: SitePage) {
  return page.kind === 'home' ? SITE_NAME : `${page.title} — ${SITE_NAME}`;
}

export function canonicalPath(page: SitePage) {
  const destination = page.kind === 'article' ? researchDestinations[page.item.id] : undefined;
  return destination ? projectPath(destination.projectId) : page.path;
}

export const LEGACY_HOME_LINKS: Readonly<Record<string, string>> = {
  '#about': ABOUT.path,
  '#projects': ARCHIVE.path,
  '#experience': `${ABOUT.path}#experience`,
  '#skills': `${ABOUT.path}#certifications`,
  '#contact': CONTACT.path,
};
