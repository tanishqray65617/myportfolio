import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ARCHIVE } from '../data/siteRoutes';
import dashboard from '../assets/orion-macbook.png';
import './OrionHero.css';

gsap.registerPlugin(ScrollTrigger);

const stages = [
  ['Trigger', '15-min cron / refresh', '↻'],
  ['Live SERP Search', 'Serper.dev · rankings & PAA', '⌕'],
  ['Aviation News & RSS', 'DGCA · competitor feeds', '≡'],
  ['Deduplicate & Score', 'SEO/AEO score · 0–99', '◇'],
  ['Live Datastore', 'JSON & SQLite', '▤'],
  ['WebSocket Push', '/ws/live-stream', '⇄'],
  ['Analytics Dashboard', 'Gaps & KPIs', '▥'],
  ['Human Approval Gate', 'Verify & approve topic', '✓'],
  ['AI Blog Generator', 'OpenRouter · drafts & FAQs', '✦'],
  ['Gemini Prompt Agent', 'Rate-limited visual prompt', '✧'],
  ['Puter.js Image Gen', '16:9 · browser-side generation', '▧'],
  ['Content Studio & Publish', 'Preview & stage · 6 platforms', '⇥'],
];

export function OrionCaseStudy() {
  const root = useRef<HTMLElement>(null);
  const heroTrack = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const workflow = useRef<HTMLElement>(null);
  const demo = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = demo.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void video.play().catch(() => {
        // Keep the poster visible if the browser blocks autoplay.
      });
    }, { threshold: .5 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);


  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference) and (min-height: 541px)', () => {
      const frame = hero.current;
      const art = image.current;
      const text = copy.current;
      if (!frame || !art || !text) return;

      // The dashboard occupies the central 67% of the image, above the keyboard.
      const zoom = () => Math.max(frame.clientWidth / (.66 * art.offsetWidth || 1),
        frame.clientHeight / (.67 * art.offsetHeight || 1)) * 1.04;
      const centerX = () => frame.clientWidth / 2 - art.offsetLeft - art.offsetWidth / 2;
      const centerY = () => frame.clientHeight / 2 - art.offsetTop - art.offsetHeight * .405;
      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: heroTrack.current, start: 'top top', end: 'bottom bottom',
          scrub: .7, invalidateOnRefresh: true,
        },
      });
      reveal
        .fromTo(art, {
          scale: zoom, x: centerX, y: centerY,
          transformOrigin: '50% 40.5%',
        }, { scale: 1, x: 0, y: 0, duration: 1.35, ease: 'power2.inOut' }, .12)
        .fromTo('.orion-hero__shade', { opacity: .72 }, { opacity: 0, duration: 1.08, ease: 'sine.inOut' }, .29)
        .fromTo('.orion-hero__wash', { opacity: 0 }, { opacity: 1, duration: .65, ease: 'sine.inOut' }, .78)
        .fromTo(text, {
          x: () => frame.clientWidth / 2 - text.offsetLeft - text.offsetWidth / 2,
          y: () => frame.clientHeight / 2 - text.offsetTop - text.offsetHeight / 2,
          color: '#f4efe4',
        }, { x: 0, y: 0, color: '#171717', duration: .78, ease: 'sine.inOut' }, .68)
        .to({}, { duration: .3 });
    });
    return () => media.revert();
  }, { scope: root });

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.orion-reveal').forEach(section => {
        gsap.from(section, {
          opacity: 0, y: 36, duration: .9, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 88%', once: true },
        });
      });
    });
    return () => media.revert();
  }, { scope: root });

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference) and (min-height: 541px)', () => {
      const section = workflow.current;
      if (!section) return;

      const run = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: .55 },
      });
      section.querySelectorAll<HTMLElement>('.orion-node').forEach((node, index) => {
        const arrival = index + (index >= 8 ? 1.6 : 0);
        const completion = arrival + (index === 7 ? 2.05 : .45);
        run.set(node, { '--active': 1 }, arrival);
        run.set(node, { '--active': 0, '--complete': 1 }, completion);
        const wire = node.querySelector('.orion-wire');
        if (wire) {
          run.to(wire, {
            '--flow': '100%',
            '--turn-progress': 100,
            duration: index === 5 ? .55 : .5,
            ease: index === 5 ? 'sine.inOut' : 'none',
          }, completion);
        }
      });
      run.to({}, { duration: .7 });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <article className="orion-study" ref={root}>
      <div className="orion-hero-track" ref={heroTrack}>
      <section className="orion-hero" ref={hero} aria-labelledby="orion-title">
        <div className="orion-hero__wash" aria-hidden="true" />
        <div className="orion-hero__copy" ref={copy}>
          <a className="page-link" href={ARCHIVE.path}>← Work archive</a>
          <h1 id="orion-title">Orion</h1>
          <p className="orion-hero__subtitle">AEO, SEO &amp; Content Generation Workflow Dashboard</p>
          <p className="orion-hero__intro">Built for ASR Aviation.</p>
          <a className="page-link" href="#orion-workflow">Explore the workflow ↓</a>
        </div>
        <div className="orion-hero__shade" aria-hidden="true" />
        <img ref={image} className="orion-hero__image" src={dashboard} width={1720} height={1057}
          alt="ASR Aviation search intelligence dashboard shown on a MacBook" fetchPriority="high" />
      </section>
      </div>
      <section className="orion-chapter orion-reveal orion-overview" aria-labelledby="orion-problem">
        <h2 id="orion-problem" className="sr-only">One workspace for search and editorial</h2>
        <p className="orion-overview__statement">
          <span>One workspace for search and editorial.</span>{' '}
          Competitor monitoring, search audits, drafting, and social formatting lived in separate tools.
          Orion connects them so an opportunity can move from discovery to editorial review{' '}
          <span>and campaign staging.</span>
        </p>
      </section>
      <section ref={workflow} className="orion-pipeline-track" id="orion-workflow" aria-labelledby="orion-workflow-title">
        <div className="orion-chapter orion-pipeline">
          <h2 id="orion-workflow-title">From search gap to campaign</h2>
          <ol role="list" aria-label="Orion workflow stages" className="orion-graph">
            {stages.map(([title, description, glyph], index) => (
              <li className="orion-node" key={title}>
                <span className="orion-node__icon" aria-hidden="true">{glyph}<span className="orion-node__check">✓</span></span>
                <div><strong>{title}</strong><span>{description}</span></div>
                {index < stages.length - 1 && (
                  <span className={index === 5 ? 'orion-wire orion-wire--turn' : 'orion-wire'} aria-hidden="true">
                    {index === 5 && (
                      <svg viewBox="0 0 32 64" preserveAspectRatio="none">
                        <path d="M2 0 C2 16 29 10 29 32 S2 48 2 64" />
                        <path className="orion-wire__fill" pathLength="100" d="M2 0 C2 16 29 10 29 32 S2 48 2 64" />
                      </svg>
                    )}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="orion-chapter orion-reveal" aria-labelledby="orion-architecture">
        <h2 id="orion-architecture">What powers Orion</h2>
        <dl className="orion-architecture">
          <div><dt>Live ingestion</dt><dd>FastAPI and APScheduler ingest search results, feeds, and sitemaps. WebSockets push updates to the React dashboard.</dd></div>
          <div><dt>Editorial controls</dt><dd>Verification and approval are required before generation. Draft revisions and channel previews support review before publishing.</dd></div>
          <div><dt>Generation and storage</dt><dd>OpenRouter supports draft generation. A rate-limited Gemini agent prepares image prompts for Puter.js. SQLite stores drafts and Supabase handles channel outputs and media.</dd></div>
        </dl>
      </section>
      <section className="orion-chapter orion-demo" aria-labelledby="orion-demo-title">
        <h2 id="orion-demo-title">Orion in action</h2>
        <div className="orion-demo__gallery">
          <video ref={demo} muted loop playsInline preload="metadata" poster="/orion/demo-01.jpg"
            aria-label="Orion dashboard walkthrough" src="/orion/demo.mp4" />
          <div className="orion-demo__stills">
            <img src="/orion/demo-01.jpg" alt="Orion workspace, early in the dashboard walkthrough" width={960} height={540} loading="lazy" />
            <img src="/orion/demo-02.jpg" alt="Orion workspace midway through the dashboard walkthrough" width={960} height={540} loading="lazy" />
            <img src="/orion/demo-03.jpg" alt="Orion workspace near the end of the dashboard walkthrough" width={960} height={540} loading="lazy" />
          </div>
        </div>
      </section>
    </article>
  );
}
