import AccordionGallery from '../components/AccordionGallery/AccordionGallery';
import { ARCHIVE, researchListingPath } from '../data/siteRoutes';
import './ClearSpeakCaseStudy.css';

const items = [
  {
    image: '/clearspeak/wordmark.png',
    label: 'ClearSpeak wordmark',
    alt: 'ClearSpeak wordmark with a microphone forming the second E',
  },
  {
    image: '/clearspeak/transcription.png',
    label: 'Live transcription',
    alt: 'ClearSpeak prototype showing a live transcript and a simplified English output',
  },
  {
    image: '/clearspeak/simplification.png',
    label: 'Plain-language output',
    alt: 'ClearSpeak simplifies a sentence about meeting an aunt into a shorter sentence with the same meaning',
  },
  {
    image: '/clearspeak/pipeline.png',
    label: 'System architecture',
    alt: 'ClearSpeak architecture from audio capture through speech recognition and text simplification to the dashboard',
  },
  {
    image: '/clearspeak/manuscript.png',
    label: 'Research manuscript',
    alt: 'First page of the ClearSpeak manuscript on real-time speech transcription and automatic text simplification',
  },
];

export function ClearSpeakPromo({ preview = false }: { preview?: boolean }) {
  return (
    <video className={preview ? undefined : 'clearspeak-hero__media'} src="/clearspeak/promo.mp4"
      poster="/clearspeak/promo-poster.jpg" autoPlay muted loop playsInline
      preload="metadata"
      width={1280} height={720} aria-label="ClearSpeak promotional video" />
  );
}

export function ClearSpeakCaseStudy() {
  return (
    <article className="clearspeak-study">
      <section className="clearspeak-hero" aria-label="ClearSpeak promotional video">
        <ClearSpeakPromo />
      </section>

      <section className="clearspeak-intro" aria-labelledby="clearspeak-title">
        <div className="clearspeak-intro__identity">
          <a className="page-link" href={ARCHIVE.path}>← Work archive</a>
          <h1 id="clearspeak-title">
            <img className="clearspeak-hero__wordmark" src="/clearspeak/intro-wordmark.png" alt="ClearSpeak"
              width={1353} height={517} />
          </h1>
        </div>
        <div className="clearspeak-abstract" id="clearspeak-abstract">
          <h2>Research in progress</h2>
          <p>
            The prevailing industry standard for accessible captioning relies on verbatim Automated Speech
            Recognition (ASR). However, for Deaf and Hard-of-Hearing (DHH) individuals utilizing visual-spatial
            grammar systems (e.g., ISL, ASL), reading verbatim, structurally complex spoken language in real
            time induces profound cognitive overload and visual fatigue (asthenopia).
          </p>
          <p>
            This paper presents ClearSpeak, a paradigm-shifting accessible captioning engine that integrates
            real-time Automatic Text Simplification (ATS) within an ultra-low-latency streaming pipeline.
            Grounded in the empirical Alonzo &amp; Lee DHH Dataset, the architecture operationalizes
            context-aware lexical substitution and syntactic restructuring.
          </p>
          <p>
            By leveraging edge-deployed Small Language Models (SLMs) fine-tuned via QLoRA and quantized in
            GGUF formats, alongside Siamese BERT-Network (SBERT) semantic verification layers, ClearSpeak
            achieves an end-to-end Round-Trip Time (RTT) of ∼ 340 ms. This approach successfully lowers
            reading complexity, verified via the LIX readability metric and SARI scores, while maintaining
            a strict semantic preservation score of 0.9412.
          </p>
          <a className="page-link" href={researchListingPath('clearspeak')}>Research notes ↗</a>
        </div>
      </section>

      <section className="clearspeak-gallery" aria-labelledby="clearspeak-gallery-title">
        <h2 id="clearspeak-gallery-title">Project gallery</h2>
        <AccordionGallery items={items} defaultIndex={0} expandRatio={0.52}
          trigger="hover" overlayColor="#0b0b0c" radius={8} />
      </section>
    </article>
  );
}
