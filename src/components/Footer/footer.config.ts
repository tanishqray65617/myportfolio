import { CONTACT } from '../../data/siteRoutes';

export interface FooterAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterSocialLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  headingLines: [string, string];
  actions: FooterAction[];
  socials: FooterSocialLink[];
  wordmark: string;
  copyright: string;
  credit: string;
  backToTopLabel: string;
}

export const DEFAULT_FOOTER_CONFIG: FooterConfig = {
  headingLines: ["Let's build", 'something together.'],
  actions: [
    {
      label: 'GET IN TOUCH',
      href: CONTACT.path,
      external: false,
    },
  ],
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/tanishqray65617/',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/tanishqray65617',
    },
  ],
  wordmark: 'TANISHQ',
  copyright: '© 2026 Tanishq Ray',
  credit: 'Designed & developed by me.',
  backToTopLabel: 'Back to top',
};
