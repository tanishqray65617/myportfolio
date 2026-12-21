import { PROJECTS_DATA, RESEARCH_DATA } from './portfolio.ts';

export const SITE_NAV = [
  { path: '/about/', label: 'About' },
  { path: '/work-archive/', label: 'Work archive' },
  { path: '/blogs/', label: 'Writing' },
  { path: '/speaking/', label: 'Community' },
  { path: '/contact/', label: 'Contact' },
] as const;

export const [ABOUT, ARCHIVE, WRITING, COMMUNITY, CONTACT] = SITE_NAV;

export const projectPath = (id: string) => `/work/${id}/`;
const researchPath = (id: string) => `/blog/${id}/`;
export const articlePath = (id: string) => {
  if (id === 'marrow-research') return projectPath('marrow');
  if (id === 'clearspeak') return projectPath('clearspeak');
  return researchPath(id);
};

export const SITE_PAGES = [
  { path: '/', title: 'Tanishq Ray — AI & Data Science', kind: 'home' },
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
  return page.kind === 'home' ? page.title : `${page.title} — Tanishq Ray`;
}

export const LEGACY_HOME_LINKS: Readonly<Record<string, string>> = {
  '#about': ABOUT.path,
  '#projects': ARCHIVE.path,
  '#experience': `${ABOUT.path}#experience`,
  '#research': WRITING.path,
  '#skills': `${ABOUT.path}#skills`,
  '#contact': CONTACT.path,
};
