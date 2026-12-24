import gdgTeam from '../assets/community/gdg-team.jpg';
import gdgAudience from '../assets/community/gdg-audience.jpg';
import jazbaWorkshop from '../assets/community/jazba-workshop.png';
import { INTERESTS_DATA } from '../data/portfolio';
import { CONTACT } from '../data/siteRoutes';
import './CommunityBento.css';

const [jazba, gdg] = INTERESTS_DATA;

export function CommunityBento() {
  return (
    <section className="community-bento" id="community" aria-label="Community and outreach">
      <article className="community-bento__tile community-bento__gdg">
        <p className="community-bento__eyebrow">NMIMS Indore · 2026–27</p>
        <h2>GDG on Campus Organiser</h2>
        <p>{gdg.detail}</p>
      </article>
      <div className="community-bento__photos community-bento__photos--gdg" aria-label="GDG on Campus photos">
        <img src={gdgTeam} width={1280} height={960} alt="GDG on Campus team posing together after an event" loading="lazy" />
        <img src={gdgAudience} width={1280} height={960} alt="Students seated in a lecture hall during a GDG event" loading="lazy" />
      </div>

      <article className="community-bento__tile community-bento__jazba">
        <p className="community-bento__eyebrow">Social work · Ujjain</p>
        <h2>Jazba Social Foundation</h2>
        <p>{jazba.detail}</p>
      </article>
      <div className="community-bento__photos community-bento__photos--jazba" aria-label="Jazba outreach photo">
        <img src={jazbaWorkshop} width={588} height={517} alt="A volunteer leading a Jazba Social Foundation workshop for seated students" loading="lazy" />
      </div>

      <div className="community-bento__contact">
        <a className="page-link" href={CONTACT.path}>Get in touch ↗</a>
      </div>
    </section>
  );
}
