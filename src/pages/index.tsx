import {memo, useRef} from 'react';

import Page from '../components/Layout/Page';
import Academics from '../components/Studio/Academics';
import Engage from '../components/Studio/Engage';
import Experience from '../components/Studio/Experience';
import KindWords from '../components/Studio/KindWords';
import Method from '../components/Studio/Method';
import Playground from '../components/Studio/Playground';
import StudioFooter from '../components/Studio/StudioFooter';
import StudioHero from '../components/Studio/StudioHero';
import StudioNav from '../components/Studio/StudioNav';
import Tools from '../components/Studio/Tools';
import WordStrip from '../components/Studio/WordStrip';
import Work from '../components/Studio/Work';
import {homePageMeta} from '../data/data';
import {useReveal} from '../hooks/useReveal';

const Home = memo(() => {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <Page description={homePageMeta.description} title={homePageMeta.title}>
      <div className="studio" ref={root}>
        <a className="lab-skip" href="#main">
          Skip to content
        </a>
        <StudioNav />
        <main id="main">
          <StudioHero />
          <Experience />
          <Work />
          <Playground />
          <Method />
          <Tools />
          <Academics />
          <Engage />
          <KindWords />
          <WordStrip />
        </main>
        <StudioFooter />
      </div>
    </Page>
  );
});

export default Home;
