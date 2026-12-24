import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { ARCHIVE, PRIMARY_MENU, RESUME, SITE_NAME, WRITING, type SitePage } from '../../data/siteRoutes';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { lockScroll, unlockScroll } from '../../utilities/scrollLock';
import { MenuArtwork } from './MenuArtwork';
import { MenuMusicPlayer } from './MenuMusicPlayer';
import logoPng from '../../../images/logo.png';
import './Navigation.css';

export function Navigation({ page }: { page: SitePage }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const ownsScrollLock = useRef(false);
  const [expanded, setExpanded] = useState(false);
  const [overHero, setOverHero] = useState(page.kind === 'home');
  const reducedMotion = useReducedMotion();
  const activeSection = page.kind === 'project' ? ARCHIVE.path
    : page.kind === 'article' ? WRITING.path : page.path;
  const [previewPath, setPreviewPath] = useState(
    () => PRIMARY_MENU.find(({ path }) => path === activeSection)?.path ?? PRIMARY_MENU[0].path,
  );

  useEffect(() => {
    const hero = page.kind === 'home' ? document.querySelector('.intro') : null;
    const darkProjectHero = document.querySelector('.clearspeak-hero, .aerion-hero, .about-editorial__dark');
    const orionHero = document.querySelector('.orion-hero-track');
    const orionPipeline = document.querySelector('.orion-pipeline-track');
    const openingMotion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 541px)');
    const urusFuture = document.querySelector('.urus-future');
    const footer = document.querySelector('.footer-transition');
    const highlights = page.kind === 'project' ? document.querySelector('.project-highlights') : null;
    const onScroll = () => {
      const bounds = highlights?.getBoundingClientRect();
      const overHighlights = !!bounds && bounds.top <= 28 && bounds.bottom > 28;
      const footerBounds = footer?.getBoundingClientRect();
      const overFooter = !!footerBounds && footerBounds.top <= 28 && footerBounds.bottom > 28;
      const orionBounds = orionHero?.getBoundingClientRect();
      const pipelineBounds = orionPipeline?.getBoundingClientRect();
      const overOrionOpening = openingMotion.matches && !!orionBounds &&
        orionBounds.top <= 28 && -orionBounds.top < (orionBounds.height - window.innerHeight) * .62;
      const overOrionPipeline = !!pipelineBounds && pipelineBounds.top <= 28 && pipelineBounds.bottom > 28;
      const darkProjectBounds = darkProjectHero?.getBoundingClientRect();
      const overDarkProjectHero = !!darkProjectBounds && darkProjectBounds.top <= 28 && darkProjectBounds.bottom > 28;
      const futureBounds = urusFuture?.getBoundingClientRect();
      const overUrusFuture = !!futureBounds && futureBounds.top <= 28 && futureBounds.bottom > 28;
      setOverHero(overUrusFuture || overDarkProjectHero || overOrionOpening || overOrionPipeline || overHighlights || overFooter || (hero?.getBoundingClientRect().bottom ?? 0) > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    openingMotion.addEventListener('change', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      openingMotion.removeEventListener('change', onScroll);
    };
  }, [page.kind]);

  useEffect(() => () => {
    if (ownsScrollLock.current) {
      ownsScrollLock.current = false;
      unlockScroll();
    }
  }, []);

  useGSAP(() => {
    const dialog = dialogRef.current;
    if (!dialog || reducedMotion) return;

    const motion = gsap.timeline({
      paused: true,
      defaults: { ease: 'power3.inOut' },
      onReverseComplete: () => dialog.close(),
    });
    motion
      .fromTo('[data-menu-veil]', { opacity: 0 }, { opacity: 1, duration: 0.88 }, 0)
      .fromTo('[data-menu-sheet]', { xPercent: 103 }, { xPercent: 0, duration: 1.1, stagger: 0.10 }, 0)
      .fromTo('[data-menu-link]', { yPercent: 112 }, { yPercent: 0, duration: 0.72, stagger: 0.064, ease: 'power3.out' }, 0.50)
      .fromTo('[data-menu-detail]', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, ease: 'sine.out' }, 0.69);
    timeline.current = motion;
    if (dialog.open) motion.progress(1).pause();
    return () => { timeline.current = null; };
  }, { scope: dialogRef, dependencies: [reducedMotion], revertOnUpdate: true });

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    lockScroll();
    ownsScrollLock.current = true;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('.site-menu__control--close')?.focus({ preventScroll: true });
    setExpanded(true);
    timeline.current?.timeScale(1).play(0);
  }

  function closeMenu() {
    const motion = timeline.current;
    if (motion && motion.progress() > 0) {
      motion.timeScale(1.1).reverse();
      return;
    }
    dialogRef.current?.close();
  }

  const releaseMenu = useCallback(() => {
    timeline.current?.pause(0);
    setExpanded(false);
    if (ownsScrollLock.current) {
      ownsScrollLock.current = false;
      unlockScroll();
    }
  }, []);

  useEffect(() => {
    const prepareSnapshot = () => {
      if (!dialogRef.current?.open) return;
      dialogRef.current.close();
      releaseMenu();
    };
    window.addEventListener('pageswap', prepareSnapshot);
    return () => window.removeEventListener('pageswap', prepareSnapshot);
  }, [releaseMenu]);

  function followLink(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.currentTarget.href === window.location.href) {
      event.preventDefault();
      closeMenu();
      return;
    }
    // Leave the open menu in place until the destination has loaded.
    if ('onpageswap' in window) return;
    dialogRef.current?.close();
    releaseMenu();
  }

  return (
    <header className={`site-header${overHero ? '' : ' site-header--paper'}`}>
      <a href="/" aria-label={`${SITE_NAME}, home`} aria-current={page.kind === 'home' ? 'page' : undefined} className="site-header__brand">
        <img src={logoPng} alt="Tanishq Ray" className="site-header__logo" />
      </a>
      <button type="button" className="site-menu__control" aria-haspopup="dialog" aria-expanded={expanded} aria-controls="site-menu" onClick={openMenu}>
        Menu <span className="site-menu__icon" aria-hidden="true" />
      </button>

      <dialog
        id="site-menu"
        aria-label="Site menu"
        ref={dialogRef}
        className="site-menu"
        onClose={releaseMenu}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div className="site-menu__veil" data-menu-veil aria-hidden="true" onClick={closeMenu} />
        <div className="site-menu__sheet site-menu__sheet--rear" data-menu-sheet aria-hidden="true" />
        <div className="site-menu__sheet site-menu__sheet--middle" data-menu-sheet aria-hidden="true" />
        <div className="site-menu__sheet site-menu__panel" data-menu-sheet data-lenis-prevent>
          <div className="site-menu__bar">
            <a href="/" aria-label={`${SITE_NAME}, home`} aria-current={page.kind === 'home' ? 'page' : undefined} className="site-header__brand" onClick={followLink}>
              <img src={logoPng} alt="Tanishq Ray" className="site-header__logo" />
            </a>
            <button type="button" className="site-menu__control site-menu__control--close" onClick={closeMenu}>
              Close <span className="site-menu__icon" aria-hidden="true" />
            </button>
          </div>

          <div className="site-menu__body">
            <div className="site-menu__artwork" data-menu-detail aria-hidden="true">
              <MenuArtwork activePath={previewPath} />
            </div>
            <div className="site-menu__links">
              <nav aria-label="Primary navigation">
                <ul className="site-menu__list">
                  {PRIMARY_MENU.map((item, index) => (
                    <li key={item.path}>
                      <a
                        href={item.path}
                        target={item.path === RESUME.path ? '_blank' : undefined}
                        rel={item.path === RESUME.path ? 'noopener noreferrer' : undefined}
                        className={activeSection === item.path ? 'is-current' : undefined}
                        aria-current={page.path === item.path ? 'page' : undefined}
                        onPointerEnter={() => setPreviewPath(item.path)}
                        onFocus={() => setPreviewPath(item.path)}
                        onClick={item.path === RESUME.path ? closeMenu : followLink}
                      >
                        <span className="site-menu__label-mask">
                          <span className="site-menu__label" data-menu-link>
                            <span className="site-menu__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                            <span>{item.label}</span>
                            <span className="site-menu__direction" aria-hidden="true">↗</span>
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <MenuMusicPlayer menuOpen={expanded} />
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
