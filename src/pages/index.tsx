import {memo, useRef} from 'react';

import Page from '../components/Layout/Page';
import BuiltInPublic from '../components/SystemsLab/BuiltInPublic';
import CaseStudies from '../components/SystemsLab/CaseStudies';
import FieldNotes from '../components/SystemsLab/FieldNotes';
import LabContact from '../components/SystemsLab/LabContact';
import LabHeader from '../components/SystemsLab/LabHeader';
import LabHero from '../components/SystemsLab/LabHero';
import LeadershipEvidence from '../components/SystemsLab/LeadershipEvidence';
import {homePageMeta} from '../data/data';
import {useReveal} from '../hooks/useReveal';

const Home = memo(() => {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <Page description={homePageMeta.description} title={homePageMeta.title}>
      <div className="systems-lab" ref={root}>
        <a className="lab-skip" href="#main">
          Skip to content
        </a>
        <LabHeader />
        <main id="main">
          <LabHero />
          <LeadershipEvidence />
          <CaseStudies />
          <BuiltInPublic />
          <FieldNotes />
          <LabContact />
        </main>
        <footer className="lab-footer lab-container">
          <a aria-label="Back to top" className="lab-wordmark" href="#hero">
            YA<span>↗</span>
          </a>
          <p>Independent thinking. Production experience.</p>
          <span>© {new Date().getFullYear()} Yonas Alem</span>
        </footer>
      </div>
    </Page>
  );
});

export default Home;
