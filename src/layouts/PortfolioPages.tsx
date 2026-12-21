import { UrusMarketplace } from '../sections/UrusMarketplace';
import { UrusHero } from '../sections/UrusHero';
import { AerionHero } from '../sections/AerionHero';
import { ClearSpeakCaseStudy } from '../sections/ClearSpeakCaseStudy';
import { OrionCaseStudy } from '../sections/OrionHero';
import strangerThingsMacbook from '../assets/stranger-things-macbook.png';
import './StrangerThingsHero.css';
import { MarrowCaseStudy } from '../sections/MarrowCaseStudy';
import { ProjectHighlights } from '../components/ui/ProjectHighlights';
import { EnRouteCaseStudy, EnRouteHero } from '../sections/EnRouteCaseStudy';
import { SelectedWork } from '../sections/SelectedWork';
import type { ReactNode } from 'react';
import { Hero } from '../components/Preloader/Hero';
import { RESEARCH_DATA, type ProjectItem, type ResearchItem } from '../data/portfolio';
import { ARCHIVE, COMMUNITY, CONTACT, WRITING, articlePath, projectPath, type SitePage } from '../data/siteRoutes';
import { AboutSection } from '../sections/AboutSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { HomeStatement } from '../sections/HomeStatement';
import { InterestsContactSection } from '../sections/InterestsContactSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ResearchIndex } from '../sections/ResearchIndex';
import { ResearchSection } from '../sections/ResearchSection';
import { SkillsAchievementsSection } from '../sections/SkillsAchievementsSection';
import './PortfolioPages.css';

function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="page-header">
      {children}
      <h1>{title}</h1>
    </header>
  );
}

function DetailBody({ summary, tags, liveUrl, githubUrl }: {
  summary: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}) {
  return (
    <div className="page-content detail-body">
      <p>{summary}</p>
      <div>
        {tags.length > 0 && <ul className="detail-tags" aria-label="Technologies">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>}
        {(liveUrl || githubUrl) && <div className="detail-links">
          {liveUrl && <a className="page-link" href={liveUrl} target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">↗</span></a>}
          {githubUrl && <a className="page-link" href={githubUrl} target="_blank" rel="noopener noreferrer">Source code <span aria-hidden="true">↗</span></a>}
        </div>}
      </div>
    </div>
  );
}

function ProjectPage({ project }: { project: ProjectItem }) {
  if (project.id === 'marrow') return <MarrowCaseStudy />;
  if (project.id === 'clearspeak') return <ClearSpeakCaseStudy />;
  if (project.id === 'orion') return <OrionCaseStudy />;
  if (project.id === 'aerion') return <AerionHero />;
  if (project.id === 'stranger-things') {
    return (
      <section className="stranger-things-hero" aria-labelledby="stranger-things-title">
        <div className="stranger-things-hero__copy">
          <h1 id="stranger-things-title">{project.title}</h1>
          <p>No individual work page needed - feel it live!</p>
          <a className="page-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Visit the site ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <a className="stranger-things-hero__preview" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Visit Stranger Things: The Game (opens in a new tab)">
          <img src={strangerThingsMacbook} alt="Stranger Things: The Game website on a MacBook" fetchPriority="high" />
        </a>
      </section>
    );
  }
  const note = RESEARCH_DATA.find((item) => item.projectId === project.id);

  return (
    <article className="work-detail">
      {project.id === 'enroute' ? <EnRouteHero /> : project.id === 'urus' ? <UrusHero /> : <PageHeader title={project.title}>
        <a className="page-link" href={ARCHIVE.path}>← Work archive</a>
        <p className="page-meta">{[project.context, project.period, project.category].filter(Boolean).join(' · ')}</p>
      </PageHeader>}
      {project.id === 'enroute' && <EnRouteCaseStudy />}
      {project.id === 'urus' ? <UrusMarketplace /> : <ProjectHighlights project={project} />}
      {note && <div className="page-content"><a className="page-link" href={articlePath(note.id)}>Read the research note ↗</a></div>}
    </article>
  );
}

function ArticlePage({ item }: { item: ResearchItem }) {
  const otherNotes = RESEARCH_DATA.filter((note) => note.id !== item.id);

  return (
    <article>
      <PageHeader title={item.title}>
        <a className="page-link" href={WRITING.path}>← All writing</a>
        <p className="page-meta">{item.domain} · {item.status}</p>
      </PageHeader>
      <DetailBody summary={item.summary} tags={item.architecture} liveUrl={item.liveUrl} githubUrl={item.githubUrl} />
      {item.projectId && <div className="page-content"><a className="page-link" href={projectPath(item.projectId)}>View project ↗</a></div>}
      {otherNotes.length > 0 && <nav className="page-content page-neighbors" aria-label="More research notes">
        {otherNotes.map((note) => (
          <a key={note.id} href={articlePath(note.id)}>
            <span className="page-meta">Read next →</span>
            <span>{note.title}</span>
          </a>
        ))}
      </nav>}
    </article>
  );
}

export function PortfolioPage({ page, replayKey }: { page: SitePage; replayKey: number }) {
  switch (page.kind) {
    case 'home':
      return (
        <>
          <Hero replayKey={replayKey} />
          <HomeStatement />
          <SelectedWork />
          <ResearchIndex />
        </>
      );
    case 'about':
      return (
        <>
          <PageHeader title={page.title} />
          <AboutSection />
          <ExperienceSection />
          <SkillsAchievementsSection />
          <div className="page-content detail-links">
            <a className="page-link" href={COMMUNITY.path}>Community work ↗</a>
            <a className="page-link" href={ARCHIVE.path}>Work archive ↗</a>
          </div>
        </>
      );
    case 'archive':
      return <ProjectsSection />;
    case 'project':
      return <ProjectPage project={page.item} />;
    case 'writing':
      return <><PageHeader title={page.title} /><ResearchSection /></>;
    case 'article':
      if (page.item.id === 'marrow-research') return <MarrowCaseStudy />;
      if (page.item.id === 'clearspeak') return <ClearSpeakCaseStudy />;
      return <ArticlePage item={page.item} />;
    case 'community':
      return (
        <>
          <PageHeader title={page.title} />
          <InterestsContactSection page="community" />
          <div className="page-content"><a className="page-link" href={CONTACT.path}>Get in touch ↗</a></div>
        </>
      );
    case 'contact':
      return <><PageHeader title={page.title} /><InterestsContactSection page="contact" /></>;
    case 'not-found':
      return (
        <>
          <PageHeader title={page.title}><p className="page-meta">404</p></PageHeader>
          <div className="page-content detail-links">
            <a className="page-link" href="/">Back home ←</a>
            <a className="page-link" href={ARCHIVE.path}>Work archive ↗</a>
          </div>
        </>
      );
  }
}

