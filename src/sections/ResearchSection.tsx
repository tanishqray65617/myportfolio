import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { EASE_EDITORIAL } from '../animations/easings';
import { RESEARCH_DATA } from '../data/portfolio';
import { articlePath, WRITING } from '../data/siteRoutes';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ResearchSection({ featured = false }: { featured?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!featured || reducedMotion || !sectionRef.current) return;
      const cards = sectionRef.current.querySelectorAll<HTMLElement>('[data-research-item]');
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [featured, reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      id="research"
      ref={sectionRef}
      aria-label="Research showcase"
      className="border-t border-[var(--color-paper-rule)] bg-[var(--color-linen)] px-[var(--gutter)] py-[clamp(5rem,12vh,9rem)] text-[var(--color-paper-ink)]"
    >
      {featured && <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
        <h2
          className="m-0 mt-3 font-[var(--font-grotesk)] font-normal tracking-[-0.03em] text-[var(--color-paper-ink)]"
          style={{ fontSize: 'clamp(1.75rem, 3.4vw, 3rem)' }}
        >
          Research notes
        </h2>
        <a className="page-link" href={WRITING.path}>All writing <span aria-hidden="true">↗</span></a>
      </div>}

      <div className="grid grid-cols-1 gap-px border border-[var(--color-paper-rule)] bg-[var(--color-paper-rule)] lg:grid-cols-2">
        {RESEARCH_DATA.map((item) => (
          <article
            key={item.id}
            id={item.id}
            data-research-item
            className="flex flex-col justify-between bg-[var(--color-ink)] p-6 sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-[var(--font-mono)] text-xs text-[var(--color-ink-muted)]">
                  {item.index}
                </span>
                <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                  {item.status}
                </span>
              </div>

              {featured ? (
                <h3 className="mt-6 text-2xl font-medium leading-tight">
                  <a className="hover:underline" href={articlePath(item.id)}>{item.title}</a>
                </h3>
              ) : (
                <h2 className="mt-6 text-2xl font-medium leading-tight">
                  <a className="hover:underline" href={articlePath(item.id)}>{item.title}</a>
                </h2>
              )}

              <p className="m-0 mt-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                {item.domain}
              </p>

              <p className="m-0 mt-5 font-[var(--font-grotesk)] text-[var(--text-body)] leading-[1.65] text-[var(--color-ink-muted)]">
                {item.summary}
              </p>
            </div>

            <div className="mt-8 border-t border-[var(--color-paper-rule)] pt-5">
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                {item.architecture.map((arch) => (
                  <span
                    key={arch}
                    className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]"
                  >
                    {arch}
                  </span>
                ))}
              </div>

              {(item.liveUrl || item.githubUrl) && (
                <div className="mt-5 flex flex-wrap gap-5">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-paper-ink)] underline underline-offset-4 hover:text-[var(--color-paper-ink)]"
                    >
                      Platform ↗
                    </a>
                  )}
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)] underline underline-offset-4 hover:text-[var(--color-paper-ink)]"
                    >
                      Repository ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
