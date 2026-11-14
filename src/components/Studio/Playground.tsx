import {memo} from 'react';

import SystemExplorer from '../SystemsLab/SystemExplorer';
import SectionTitle from './SectionTitle';

// The one playful, hands-on moment: replay a real incident with and without the fix.
const Playground = memo(() => (
  <section aria-labelledby="play-title" className="s-section is-alt" id="playground">
    <div className="s-wrap">
      <SectionTitle
        id="play-title"
        sub="Pick a system, run it without the fix, then with it. Illustrative replays of real cases."
        title="Break it. Then fix it."
      />
      <div className="s-play" data-reveal>
        <SystemExplorer />
      </div>
    </div>
  </section>
));

export default Playground;
