import {memo} from 'react';

import LocalTime from './LocalTime';
import SystemExplorer from './SystemExplorer';

// Full-bleed "control room" band. Always dark, in both themes, so the explorer reads as an instrument panel.
const LabHero = memo(() => (
  <div className="lab-hero-band">
    <span aria-hidden="true" className="hero-scan" />
    <section className="lab-hero lab-container" id="hero">
      <div className="lab-hero-meta lab-mono">
        <span>
          <i className="lab-status-dot is-live" /> ONLINE · AVAILABLE FOR REMOTE ROLES
        </span>
        <LocalTime />
      </div>
      <div className="lab-hero-grid">
        <div className="lab-hero-copy">
          <p className="lab-hero-name">
            <span className="hero-hello">
              <span aria-hidden="true" className="hero-wave">
                👋
              </span>
              <span lang="am">ሰላም</span>, I’m <strong>Yonas Alem</strong>
            </span>
            <span className="lab-mono">SENIOR FULL STACK ENGINEER · 6 YEARS IN PRODUCTION</span>
          </p>
          <h1>
            I build systems
            <br />
            that <em>hold up</em>
            <span aria-hidden="true" className="lab-period">
              ●
            </span>
          </h1>
          <p className="lab-intro">
            I’m usually the one called in when something that used to work stops working. I stay until the fix is
            durable, not just the ticket closed.
          </p>
          <p className="lab-hero-now lab-mono">
            <span>NOW</span> Keeping Amazon sellers’ numbers honest at TPK Synergy.
          </p>
          <div className="lab-actions">
            <a className="lab-button" href="#contact">
              Let’s talk about a role <span aria-hidden="true">↗</span>
            </a>
            <a
              className="lab-text-link"
              download="Yonas_Alem_Senior_Software_Engineer_Resume.pdf"
              href="/assets/resume.pdf">
              Résumé, PDF <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <SystemExplorer />
      </div>
      <div className="lab-proof-strip">
        <div>
          <strong>
            35<span>%</span>
          </strong>
          <p>lower infrastructure cost (~$100K/yr)</p>
        </div>
        <div>
          <strong>
            2h <span>→</span> &lt;30m
          </strong>
          <p>report time on ~1M records</p>
        </div>
        <div>
          <strong>
            3B<span>+ ETB</span>
          </strong>
          <p>volume on payment rails I integrated</p>
        </div>
        <div>
          <strong>
            17<span> jobs</span>
          </strong>
          <p>kept alive through every deploy</p>
        </div>
      </div>
      <div className="lab-hero-bottom lab-mono">
        <span>REAL SYSTEMS. REAL CONSTRAINTS.</span>
        <span className="hero-kbd-hint">
          PRESS <kbd>⌘K</kbd> TO JUMP ANYWHERE
        </span>
        <a href="#portfolio">SCROLL TO INVESTIGATE ↓</a>
      </div>
    </section>
  </div>
));

export default LabHero;
