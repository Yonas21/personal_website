import {ArrowUpRightIcon} from '@heroicons/react/24/solid';
import {memo} from 'react';

import {supportedCases} from '../../data/evidence';
import {sideProjects} from '../../data/projects';
import CaseEvidence from '../SystemsLab/CaseEvidence';
import SectionTitle from './SectionTitle';

const Work = memo(() => (
  <section aria-labelledby="work-title" className="s-section" id="work">
    <div className="s-wrap">
      <SectionTitle id="work-title" sub="Real production problems, and what changed after." title="Selected Work" />
      <div className="s-work-grid">
        {supportedCases.map((item, index) => (
          <article className="s-work" data-reveal id={`case-0${index + 1}`} key={item.title}>
            <div className="s-work-visual">
              <CaseEvidence index={index} />
            </div>
            <div className="s-work-body">
              <p className="s-eyebrow">{item.subtitle}</p>
              <h3>{item.title}</h3>
              <p>{item.problem}</p>
              <p className="s-outcome">
                <strong>Outcome:</strong> {item.result}
              </p>
              {item.url ? (
                <a className="s-link" href={item.url} rel="noreferrer" target="_blank">
                  {item.urlLabel} <ArrowUpRightIcon aria-hidden="true" />
                </a>
              ) : (
                <p className="s-muted s-small">Private production system · walkthrough on a call</p>
              )}
            </div>
          </article>
        ))}
      </div>

      <h3 className="s-subhead" data-reveal id="side-projects">
        Side project &amp; contract builds
      </h3>
      <div className="s-side-grid">
        {sideProjects
          .filter(project => project.url)
          .map(project => (
            <article
              className={`s-card s-side${project.featured ? ' is-featured' : ''}`}
              data-reveal
              key={project.name}>
              <span className={`s-badge${project.status === 'LIVE' ? ' is-live' : ''}`}>{project.status}</span>
              <h3>{project.name}</h3>
              <p className="s-side-tag">{project.tagline}</p>
              <p>{project.points[0]}</p>
              <ul className="s-stack">
                {project.facts.map(fact => (
                  <li key={fact.label}>
                    <strong>{fact.value}</strong> {fact.label}
                  </li>
                ))}
              </ul>
              <a className="s-cta is-small" href={project.url} rel="noreferrer" target="_blank">
                {project.urlLabel} <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </article>
          ))}
      </div>
    </div>
  </section>
));

export default Work;
