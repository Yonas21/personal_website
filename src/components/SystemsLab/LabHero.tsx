import {memo} from 'react';

import SystemExplorer from './SystemExplorer';

const LabHero = memo(() => (
  <section className="lab-hero lab-container" id="hero">
    <div className="lab-hero-meta lab-mono">
      <span>
        <i className="lab-status-dot" /> AVAILABLE FOR REMOTE ROLES
      </span>
      <span>
        ADDIS ABABA, ET <span className="lab-muted">/ UTC +3</span>
      </span>
    </div>
    <div className="lab-hero-grid">
      <div className="lab-hero-copy">
        <p className="lab-eyebrow">SENIOR FULL STACK ENGINEER</p>
        <h1>
          I build systems
          <br />
          that <em>hold up</em>
          <span aria-hidden="true" className="lab-period">
            ●
          </span>
        </h1>
        <p className="lab-intro">
          I’m Yonas. I build and lead software where reliability matters—from payment integrations to the systems behind
          marketplace analytics.
        </p>
        <p className="lab-hero-domains lab-mono">MARKETPLACE ANALYTICS / GAMING / PAYMENTS</p>
        <div className="lab-actions">
          <a className="lab-button" href="#portfolio">
            Explore my work <span aria-hidden="true">↘</span>
          </a>
          <a className="lab-text-link" download="Yonas_Alem_Resume.pdf" href="/assets/resume.pdf">
            Get my résumé <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <SystemExplorer />
    </div>
    <div className="lab-proof-strip">
      <p className="lab-mono">
        LESS FRICTION.
        <br />
        <span className="lab-muted">MORE IMPACT.</span>
      </p>
      <div>
        <strong>
          35<span>%</span>
        </strong>
        <p>lower infrastructure cost</p>
      </div>
      <div>
        <strong>
          2h <span>→</span> &lt;30m
        </strong>
        <p>report generation time</p>
      </div>
      <div>
        <strong>
          3B<span>+ ETB</span>
        </strong>
        <p>volume on integrated payment rails</p>
      </div>
    </div>
    <div className="lab-hero-bottom lab-mono">
      <span>REAL SYSTEMS. REAL CONSTRAINTS.</span>
      <a href="#portfolio">SCROLL TO INVESTIGATE ↓</a>
    </div>
  </section>
));

export default LabHero;
