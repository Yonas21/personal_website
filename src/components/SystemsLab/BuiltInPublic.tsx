import {memo, useState} from 'react';

import {SideProject, sideProjects, upanotchTopics} from '../../data/projects';

const weights = [
  {level: 'EASY', bars: 1},
  {level: 'MEDIUM', bars: 2},
  {level: 'HARD', bars: 3},
];

// Schematic of how Upanotch grades: the answer key never leaves the server.
const DrillSchematic = memo(() => {
  const [topic, setTopic] = useState(0);
  return (
    <div className="drill-schematic">
      <div className="drill-top lab-mono">
        <span>DRILL / {upanotchTopics[topic].toUpperCase()}</span>
        <span>50 QUESTIONS</span>
      </div>
      <div aria-label="Upanotch topics" className="drill-topics" role="group">
        {upanotchTopics.map((name, index) => (
          <button
            aria-pressed={topic === index}
            key={name}
            onClick={() => setTopic(index)}
            onMouseEnter={() => setTopic(index)}
            type="button">
            {name}
          </button>
        ))}
      </div>
      <div className="drill-weights lab-mono">
        {weights.map(w => (
          <span key={w.level}>
            {w.level} <i aria-hidden="true">{'▮'.repeat(w.bars)}</i>
          </span>
        ))}
        <span className="lab-muted">WEIGHTED SCORE</span>
      </div>
      <div className="drill-flow lab-mono">
        <span>BROWSER</span>
        <span aria-hidden="true" className="drill-wire">
          <em>answer →</em>
          <em>← score + docs link</em>
        </span>
        <span className="drill-server">SERVER · KEY STAYS HERE</span>
      </div>
    </div>
  );
});

const ProjectCard = memo(({project}: {project: SideProject}) => (
  <article className={`project-card${project.featured ? ' is-featured' : ''}`} data-reveal>
    <div className="project-copy">
      <div className="project-head lab-mono">
        <span className={`project-status status-${project.status.toLowerCase()}`}>
          {project.status === 'LIVE' && <i className="lab-status-dot is-live" />}
          {project.status}
        </span>
        <span className="project-stack">{project.stack.slice(0, 2).join(' · ')}</span>
      </div>
      <h3>{project.name}</h3>
      <p className="project-tagline">{project.tagline}</p>
      <ul className="project-points">
        {project.points.map(point => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <dl className="project-facts">
        {project.facts.map(fact => (
          <div key={fact.label}>
            <dt>{fact.value}</dt>
            <dd className="lab-mono">{fact.label}</dd>
          </div>
        ))}
      </dl>
      {project.url ? (
        <a className="lab-text-link" href={project.url} rel="noreferrer" target="_blank">
          {project.urlLabel} <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <p className="case-source">Private client system · walkthrough available on a call</p>
      )}
    </div>
    {project.featured && <DrillSchematic />}
  </article>
));

const BuiltInPublic = memo(() => (
  <section className="lab-built lab-container lab-section" id="projects">
    <div className="lab-section-heading" data-reveal>
      <div>
        <p className="lab-eyebrow">02 / BUILT IN PUBLIC</p>
        <h2>
          Beyond the
          <br />
          <em>day job.</em>
        </h2>
      </div>
      <p>
        A solo side project and two contract builds.
        <br />
        Upanotch is live. Open it and try a drill.
      </p>
    </div>
    <div className="project-grid">
      {sideProjects.map(project => (
        <ProjectCard key={project.name} project={project} />
      ))}
    </div>
  </section>
));

export default BuiltInPublic;
