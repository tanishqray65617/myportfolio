import { useState } from 'react';
import { INTERESTS_DATA } from '../data/portfolio';

export function InterestsContactSection({ page }: { page: 'community' | 'contact' }) {
  const [copied, setCopied] = useState(false);
  const linkedinUrl = 'https://www.linkedin.com/in/tanishqray65617/';
  const githubUrl = 'https://github.com/tanishqray65617';

  const handleCopyHandle = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(linkedinUrl).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id={page}
      aria-label={page === 'community' ? 'Personal interests and community' : 'Contact information'}
      className="border-t border-[var(--color-paper-rule)] bg-[var(--color-ink)] px-[var(--gutter)] py-[clamp(5rem,12vh,9rem)] text-[var(--color-paper-ink)]"
    >
      <div className="max-w-3xl">
        {/* Personal Interests */}
        {page === 'community' ? <div>
          <h2
            className="m-0 mt-3 font-[var(--font-grotesk)] font-normal tracking-[-0.03em] text-[var(--color-paper-ink)]"
            style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.35rem)' }}
          >
            Personal Interests &amp; Community
          </h2>

          <div className="mt-8 flex flex-col gap-6 border-t border-[var(--color-paper-rule)] pt-6">
            {INTERESTS_DATA.map((item) => (
              <div key={item.title}>
                <h3 className="m-0 font-[var(--font-grotesk)] text-base font-medium text-[var(--color-paper-ink)]">
                  {item.title}
                </h3>
                <p className="m-0 mt-1.5 font-[var(--font-grotesk)] text-sm leading-[1.6] text-[var(--color-ink-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div> : <div>
          <div>
            <p className="m-0 mt-4 font-[var(--font-grotesk)] text-xl leading-[1.4] tracking-[-0.02em] text-[var(--color-ink-muted)] sm:text-2xl">
              Open to AI/ML engineering roles, research collaborations, and
              product-driven internships.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4">
            <div className="flex flex-wrap gap-3">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--color-paper-rule)] px-4 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-paper-ink)] transition-colors duration-200 hover:bg-[var(--color-paper-ink)] hover:text-[var(--color-ink)]"
              >
                LinkedIn ↗
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--color-paper-rule)] px-4 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-paper-ink)] transition-colors duration-200 hover:bg-[var(--color-paper-ink)] hover:text-[var(--color-ink)]"
              >
                GitHub ↗
              </a>
              <button
                type="button"
                onClick={handleCopyHandle}
                className="cursor-pointer border border-[var(--color-paper-rule)] bg-transparent px-4 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)] transition-colors duration-200 hover:border-[var(--color-paper-rule)] hover:text-[var(--color-paper-ink)]"
              >
                {copied ? 'Copied Profile URL ✓' : 'Copy LinkedIn URL'}
              </button>
            </div>
            <span className="font-[var(--font-mono)] text-[11px] text-[var(--color-ink-muted)]">
              Greater Indore Area, India
            </span>
          </div>
        </div>}
      </div>
    </section>
  );
}
