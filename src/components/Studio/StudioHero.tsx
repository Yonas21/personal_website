import {CodeBracketIcon, ServerStackIcon, SparklesIcon} from '@heroicons/react/24/solid';
import {memo, useEffect, useState} from 'react';

const BARS = 36;
const INCIDENT = 27;

// A tiny status page: one bar is down, then it recovers. The site's thesis in one glance.
const StatusBar = memo(() => {
  const [recovered, setRecovered] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setRecovered(true), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div aria-label="Status bars: one incident, then recovered" className="s-status" role="img">
      <div className="s-status-head">
        <span>
          <i className={recovered ? 'is-ok' : 'is-warn'} />
          {recovered ? 'All systems holding up' : 'Incident detected…'}
        </span>
        <span className="s-muted">last 36 deploys</span>
      </div>
      <div aria-hidden="true" className="s-status-bars">
        {Array.from({length: BARS}, (_, index) => (
          <span className={index === INCIDENT && !recovered ? 'is-down' : undefined} key={index} />
        ))}
      </div>
    </div>
  );
});

const StudioHero = memo(() => (
  <section className="s-hero s-wrap" id="top">
    <p className="s-hello">
      <span aria-hidden="true" className="s-wave">
        👋
      </span>
      <span>
        <span lang="am">ሰላም</span>, hello
      </span>
    </p>
    <h1>I’m Yonas</h1>
    <div className="s-role">
      <span aria-hidden="true" className="s-chip-icon tint-peach">
        <CodeBracketIcon />
      </span>
      <span className="s-role-pill tint-lavender">
        <ServerStackIcon aria-hidden="true" />
        Senior Full Stack Engineer
      </span>
      <span aria-hidden="true" className="s-chip-icon tint-sky">
        <SparklesIcon />
      </span>
    </div>
    <p className="s-tagline">
      I fix the things that used to work, and make sure they <strong>stay fixed</strong> 🔧
    </p>
    <a className="s-cta" href="#contact">
      <span aria-hidden="true" className="s-cta-dot" />
      Let’s talk about a role
    </a>
    <p className="s-hero-meta">6 years in production · Addis Ababa, UTC+3 · open to remote roles</p>
    <StatusBar />
  </section>
));

export default StudioHero;
