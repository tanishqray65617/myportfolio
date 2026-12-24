import TiltedCard from '../components/TiltedCard/TiltedCard';
import { MarrowStory } from './MarrowStory';
import { MarrowDistribution } from './MarrowDistribution';
import overview from '../assets/marrow/site-overview.png';
import radiograph from '../assets/marrow/attention-radiograph.png';
import outlines from '../assets/marrow/attention-outlines.png';
import anatomicalRoi from '../assets/marrow/attention-anatomical-roi.png';
import pathologicalFocus from '../assets/marrow/attention-pathological-focus.png';
import { ARCHIVE, researchListingPath } from '../data/siteRoutes';
import './MarrowCaseStudy.css';

const marrowUrl = 'https://marrow-website-tau.vercel.app/';

const attentionStages = [
  { step: 'Input', title: 'Original radiograph', image: radiograph, alt: 'Grayscale X-ray of a forearm and hand', detail: 'The original forearm and hand X-ray is the input used to compare the three activation maps.' },
  { step: 'Stage 1', title: 'Geometric outlines', image: outlines, alt: 'Blue overlay showing the outlines of the bones', detail: 'Early activations trace broad structures such as bone edges and the outline of the hand.' },
  { step: 'Stage 2', title: 'Anatomical region of interest', image: anatomicalRoi, alt: 'Activation around the elbow, wrist, and hand joints', detail: 'This map shows more localized activation around the elbow, wrist, and hand joints.' },
  { step: 'Stage 3', title: 'Pathological focus', image: pathologicalFocus, alt: 'Heatmap with stronger activation near the elbow and hand', detail: 'The later map highlights areas associated with the pathology prediction. Hotter colors show stronger activation.' },
];

export function MarrowCaseStudy() {
  return (
    <article className="marrow-study">
      <MarrowStory subtitle="An Integrated Multi-Label Deep Learning Framework for Anatomical and Pathological Classification of Musculoskeletal Radiographs" />
      <header>
        <nav aria-label="Marrow navigation">
          <a className="page-link" href={ARCHIVE.path}>← Work archive</a>
          <a className="page-link" href={researchListingPath('marrow-research')}>Research notes ↗</a>
        </nav>
        <div className="marrow-overview" id="marrow-overview">
          <div>
            <p className="page-meta">Presented at ADCIS 2026 · Accepted for Springer conference proceedings</p>
            <h2>One image, eleven labels</h2>
            <p>Tanishq Ray and Maithli Singh Tomar</p>
          </div>
          <a className="marrow-browser" href={marrowUrl} aria-label="Visit the Marrow research website">
            <span className="marrow-browser__toolbar" aria-hidden="true">
              <span className="marrow-browser__dots"><i /><i /><i /></span>
              <span className="marrow-browser__chevrons">‹ ›</span>
              <span className="marrow-browser__address">{marrowUrl}</span>
            </span>
            <img src={overview} loading="lazy" width={1871} height={898} alt="Marrow research website overview with an anatomical illustration and a link to the paper" />
          </a>
        </div>
      </header>
      <section aria-labelledby="marrow-pipeline">
        <h2 id="marrow-pipeline">From upload to prediction</h2>
        <p>Marrow pairs a research dashboard with a model that predicts multiple labels from one musculoskeletal radiograph.</p>
        <ol className="marrow-study__pipeline">
          <li><strong>Upload</strong><span>Select a radiograph in the dashboard.</span></li>
          <li><strong>Enhance</strong><span>CLAHE improves local image contrast.</span></li>
          <li><strong>Extract</strong><span>DenseNet121 encodes the image as a feature vector.</span></li>
          <li><strong>Predict</strong><span>A multi-output Random Forest predicts anatomical and pathological labels.</span></li>
        </ol>
        <div className="marrow-attention" aria-labelledby="marrow-attention-title">
          <h3 id="marrow-attention-title">Grad-CAM attention across model layers</h3>
          <p>Click or tap a card to see what each stage shows.</p>
          <div className="marrow-attention__grid">
            {attentionStages.map(({ step, title, image, alt, detail }) => (
              <figure key={step}>
                <figcaption><span>{step}</span><strong>{title}</strong></figcaption>
                <div className="marrow-attention__card">
                  <TiltedCard
                    imageSrc={image}
                    altText={alt}
                    captionText={`${title} · flip for details`}
                    containerWidth="100%"
                    containerHeight="100%"
                    imageWidth="100%"
                    imageHeight="100%"
                    rotateAmplitude={12}
                    scaleOnHover={1.05}
                    glare={0.5}
                    shadow={0.5}
                    radius={4}
                    intro={false}
                    showTooltip={false}
                    backContent={<p className="marrow-attention__detail">{detail}</p>}
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
        <p>Grad-CAM visualizes regions that influenced model attention. The dashboard is a research demonstration.</p>
        <a className="page-link" href={marrowUrl}>Open dashboard ↗</a>
      </section>
      <section aria-labelledby="marrow-evaluation">
        <h2 id="marrow-evaluation">How we evaluated the model</h2>
        <p>The study used 4,083 FracAtlas radiographs across 11 labels, with 409 images held out for testing. The split used subject identifiers to reduce overlap between training and testing. Fracture predictions were evaluated at a threshold of 0.50.</p>
        <MarrowDistribution />
        <table>
          <caption>Fracture predictions on the held-out test set</caption>
          <thead><tr><th scope="col">Actual finding</th><th scope="col">Predicted fracture</th><th scope="col">Predicted negative</th></tr></thead>
          <tbody>
            <tr><th scope="row">Fracture</th><td>64</td><td>16</td></tr>
            <tr><th scope="row">No fracture</th><td>19</td><td>310</td></tr>
          </tbody>
        </table>
        <p>Fracture recall was <strong>80.0%</strong> and specificity was <strong>94.2%</strong>. In the ablation study, recall rose from 65% for baseline DenseNet121 to 73% with CLAHE and 80% for the full hybrid model.</p>
      </section>
    </article>
  );
}
