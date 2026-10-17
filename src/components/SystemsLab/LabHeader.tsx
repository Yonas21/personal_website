import {memo} from 'react';

import ThemeToggle from '../ThemeToggle';

const LabHeader = memo(() => (
  <header className="lab-header">
    <div className="lab-container lab-nav">
      <a aria-label="Yonas Alem, home" className="lab-wordmark" href="#hero">
        YA<span>↗</span>
      </a>
      <span className="lab-header-label">YONAS ALEM / SYSTEMS LAB</span>
      <nav aria-label="Primary">
        <a href="#portfolio">
          Selected work <span>01</span>
        </a>
        <a href="#about">
          The engineer <span>02</span>
        </a>
        <a href="#contact">
          Let’s talk <span>↗</span>
        </a>
      </nav>
      <ThemeToggle />
    </div>
  </header>
));

export default LabHeader;
