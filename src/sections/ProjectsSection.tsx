import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { EXPLORE_PROJECTS, PROJECTS_DATA, type ProjectItem } from '../data/portfolio';
import { projectPath } from '../data/siteRoutes';

import './ProjectsSection.css';

gsap.registerPlugin(ScrollTrigger);

type FilterCategory = 'ALL' | ProjectItem['category'];
const CATEGORIES: FilterCategory[] = ['ALL', 'AI / ML', 'FULL-STACK', 'WEB'];

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS_DATA[0].id);

  const projects = activeCategory === 'ALL'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((project) => project.category === activeCategory);

  useLayoutEffect(() => {
    ScrollTrigger.refresh();
  }, [activeCategory, expandedId]);

  return (
    <section id="projects" ref={sectionRef} className="work-index" aria-labelledby="work-title" tabIndex={-1}>

      <header className="work-index__header">
        <div className="work-index__heading">
          <h1 id="work-title">Work archive</h1>
        </div>

        <div className="work-index__filters" role="group" aria-label="Filter projects">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      <div className="work-index__list">
        {projects.map((project) => {
          const isOpen = expandedId === project.id;
          const panelId = `project-${project.id}`;

          return (
            <article key={project.id} className="work-index__entry">
              <div className="work-index__row">
                <span className="work-index__number" aria-hidden="true">{project.index}</span>
                <h2>
                  {project.id === 'stranger-things' ? (
                    <a className="work-index__name" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.title} ↗<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <a className="work-index__name" href={projectPath(project.id)}>{project.title}</a>
                  )}
                </h2>
                <span className="work-index__category">{project.category}</span>
                <button
                  type="button"
                  className="work-index__sign"
                  aria-label={`Project summary for ${project.title}`}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setExpandedId(isOpen ? null : project.id)}
                >
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </div>

              <div id={panelId} className="work-index__panel" hidden={!isOpen}>
                <div>
                  <p className="work-index__summary">{project.summary}</p>
                  {(project.context || project.period) && <p className="work-index__context">{[project.context, project.period].filter(Boolean).join(' · ')}</p>}
                </div>
                <div className="work-index__details">
                  {project.tech.length > 0 && (
                    <ul className="work-index__tech" aria-label="Technologies">
                      {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  )}
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="work-index__links">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          Live demo <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          GitHub <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <section className="work-index__explore" aria-labelledby="explore-projects-title">
        <h2 id="explore-projects-title">Explore more by Tanishq</h2>
        <ul role="list">
          {EXPLORE_PROJECTS.map(({ title, liveUrl }) => (
            <li key={title}>
              {liveUrl ? (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                  {title} ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : title}
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}



