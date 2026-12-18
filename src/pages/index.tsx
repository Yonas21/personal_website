import {memo, RefObject, useRef} from 'react';

import ContactPager from '../components/Incident/ContactPager';
import DeployLog from '../components/Incident/DeployLog';
import IncidentHero from '../components/Incident/IncidentHero';
import PagerBar from '../components/Incident/PagerBar';
import Postmortems from '../components/Incident/Postmortems';
import ResumeView from '../components/Incident/ResumeView';
import Page from '../components/Layout/Page';
import StudioFooter from '../components/Studio/StudioFooter';
import {homePageMeta} from '../data/data';
import {IncidentProvider, useIncidents} from '../hooks/useIncidents';
import {useReveal} from '../hooks/useReveal';

// Incident mode, kept short on purpose: hero, deploy log, postmortems, contact. Each of the last three is
// gated by an open incident until the visitor runs its fix.
const IncidentSite = memo(() => (
  <>
    <main id="main">
      <IncidentHero />
      <DeployLog />
      <Postmortems />
      <ContactPager />
    </main>
    <StudioFooter />
  </>
));

const Views = memo(({root}: {root: RefObject<HTMLDivElement>}) => {
  const {view} = useIncidents();
  useReveal(root, view);
  return view === 'resume' ? <ResumeView /> : <IncidentSite />;
});

const Home = memo(() => {
  const root = useRef<HTMLDivElement>(null);

  return (
    <Page description={homePageMeta.description} title={homePageMeta.title}>
      <IncidentProvider>
        <div className="studio" ref={root}>
          <a className="lab-skip" href="#main">
            Skip to content
          </a>
          <noscript>
            {/* Without JavaScript the fixes can't run, so show every section repaired. */}
            <style>
              {
                '.inc-zone .inc-body{rotate:none!important;translate:none!important}.inc-zone .inc-body>*{filter:none!important;opacity:1!important}.inc-body::before,.inc-body::after{display:none!important}.inc-zone .inc-body *{rotate:none!important;translate:none!important}.inc-fix-btn,.inc-alert{display:none!important}'
              }
            </style>
          </noscript>
          <PagerBar />
          <Views root={root} />
        </div>
      </IncidentProvider>
    </Page>
  );
});

export default Home;
