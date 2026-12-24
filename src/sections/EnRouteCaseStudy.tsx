import launch from '../assets/enroute-launch.png';
import { PhoneCarousel } from '../components/ui/phone-mockups-1';
import { ARCHIVE } from '../data/siteRoutes';
import map from '../assets/enroute-map.png';
import roles from '../assets/enroute-roles.png';
import './EnRouteCaseStudy.css';

const screens = [
  { src: map, label: 'Live map', alt: 'Live bus location, current stop, next stop, estimated arrival and speed' },
  { src: roles, label: 'Role selection', alt: 'Student Live Map and Driver Beacon Kiosk options' },
  { src: launch, label: 'Launch screen', alt: 'EnRoute campus transport launch screen' },
];

export function EnRouteHero() {
  return (
    <header className="enroute-hero">
      <div>
        <a className="page-link" href={ARCHIVE.path}>← Work archive</a>
        <h1>EnRoute</h1>
        <p>Live campus bus tracking for NMIMS Indore.</p>
        <a className="page-link enroute-hero__download"
          href="/enroute/EnRoute-Campus-Tracker-debug.apk" download>
          Download APK ↓
        </a>
        <p className="enroute-hero__download-meta">Android debug build · 8.4 MB</p>
      </div>
      <PhoneCarousel images={screens} />
    </header>
  );
}

export function EnRouteCaseStudy() {
  return (
    <div className="enroute-case">
      <section className="enroute-case__intro">
        <h2>Campus transport, in real time</h2>
        <p>Students can check when to board, see when a bus will reach their stop, and switch to another bus on the live map if they miss their usual ride.</p>
        <p>Designed and developed by Tanishq Ray and <a href="https://www.linkedin.com/in/maithli-singh-tomar-3b7276320/">Maithli Singh Tomar</a>. At announcement, testing included GPS hardware compatibility with campus buses.</p>
      </section>
    </div>
  );
}
