import googleAi from '../assets/certifications/google-ai.jpeg';
import ibmMl from '../assets/certifications/ibm-ml.jpeg';
import pythonBootcamp from '../assets/certifications/python-bootcamp.jpeg';
import googleAiEssentials from '../assets/certifications/google-ai-essentials.jpeg';
import nptelDbms from '../assets/certifications/nptel-dbms.jpeg';
import { FlipGallery } from '../components/ui/FlipGallery';
import { CERTIFICATIONS_DATA } from '../data/portfolio';

const certificateImages = {
  'Google AI Professional': googleAi,
  'Machine Learning with Python: Build Real-World ML Models': ibmMl,
  '100 Days of Code™: The Complete Python Pro Bootcamp': pythonBootcamp,
  'Google AI Essentials': googleAiEssentials,
  'Introduction to Database Management Systems': nptelDbms,
};

const items = CERTIFICATIONS_DATA.map(certification => ({
  ...certification,
  image: certificateImages[certification.title as keyof typeof certificateImages],
}));

export function CertificationsSection() {
  return (
    <section id="certifications" aria-labelledby="certifications-title"
      className="px-[var(--gutter)] py-[clamp(3rem,8vw,8rem)]">
      <h2 id="certifications-title" className="m-0 text-[clamp(2.2rem,6vw,6rem)] leading-none tracking-[-0.06em]">
        Certifications
      </h2>
      <FlipGallery items={items} />
    </section>
  );
}
