import aerion from '../assets/aerion-logo.png';
import marrow from '../assets/marrow/cover.png';
import orion from '../assets/orion-macbook.png';
import enroute from '../assets/enroute-logo.png';
import urus from '../assets/urus/solar-array.png';
import strangerThings from '../assets/stranger-things-macbook.png';
import { EXPLORE_PROJECTS, PROJECTS_DATA, type ProjectItem } from '../data/portfolio';
import { projectPath } from '../data/siteRoutes';
import './ProjectsSection.css';

const artwork: Record<string, string> = {
  marrow,
  orion,
  enroute,
  urus,
  'stranger-things': strangerThings,
  aerion,
  clearspeak: '/clearspeak/intro-wordmark.png',
};

const names: Record<string, string> = {
  orion: 'Orion',
  urus: 'URUS',
  aerion: 'Aerion',
};

function ProjectTile({ project }: { project: ProjectItem }) {
  const image = artwork[project.id];

  return (
    <article className="work-tile" data-project={project.id}>
      <div className="work-tile__top">
        <span>{project.category}</span>
        {project.id === 'aerion' && <span>Coming soon</span>}
      </div>
      {image && <img className="work-tile__art" src={image} alt="" loading="lazy" />}
      <div className="work-tile__body">
        <h2>
          <a href={projectPath(project.id)}>
            {names[project.id] ?? project.title}
            <span className="work-tile__arrow" aria-hidden="true">↗</span>
          </a>
        </h2>
        <p>{project.summary}</p>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="work-index" aria-labelledby="work-title" tabIndex={-1}>
      <header className="work-index__header">
        <h1 id="work-title">Work archive</h1>
      </header>

      <div className="work-bento">
        {PROJECTS_DATA.map(project => <ProjectTile key={project.id} project={project} />)}
        <blockquote className="work-quote work-quote--new">“I'm always down for something new”</blockquote>
        <blockquote className="work-quote work-quote--mix">“A mix of AI/ML , Full Stack &amp; Agentic AI Automation”</blockquote>
      </div>

      <section className="work-index__explore" aria-labelledby="explore-projects-title">
        <h2 id="explore-projects-title">Explore more by Tanishq</h2>
        <ul className="work-mini-bento" role="list">
          {EXPLORE_PROJECTS.map(({ title, liveUrl }) => (
            <li key={title}>
              {liveUrl ? <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                  <span className="work-mini-bento__name">{title}</span><span className="work-mini-bento__arrow" aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a> : <span className="work-mini-bento__name">{title}</span>}
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
