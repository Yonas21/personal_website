import {memo} from 'react';

import {toolGroups} from '../../data/studio';

// Tool groups orbit the heading on wide screens and stack on small ones.
const Tools = memo(() => (
  <section aria-labelledby="tools-title" className="s-section is-alt" id="tools">
    <div className="s-wrap s-tools">
      <header className="s-tools-center" data-reveal>
        <h2 id="tools-title">Tools &amp; Capabilities</h2>
        <p>What I reach for to build, debug, and keep systems running.</p>
      </header>
      {toolGroups.map((group, index) => (
        <div className={`s-tool-group pos-${index}`} data-reveal key={group.name}>
          <span className={`s-tool-label tint-${group.tint}`}>{group.name}</span>
          <ul>
            {group.tools.map(tool => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
));

export default Tools;
