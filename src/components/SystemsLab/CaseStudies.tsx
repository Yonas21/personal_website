import {memo} from 'react';

import {supportedCases} from '../../data/evidence';
import CaseEvidence, {caseLabels} from './CaseEvidence';

// A few strong examples up front; the rest stay one glance away as a compact log.
const FEATURED = 3;
const featured = supportedCases.slice(0, FEATURED);
const more = supportedCases.slice(FEATURED);

const CaseStudies = memo(() => (
  <section className="lab-work lab-container lab-section" id="portfolio">
    <div className="lab-section-heading" data-reveal>
      <div>
        <p className="lab-eyebrow">01 / SELECTED INVESTIGATIONS</p>
        <h2>
          Three problems,
          <br />
          <em>solved properly.</em>
        </h2>
      </div>
      <p>
        The interesting part is rarely the happy path.
        <br />
        Each one broke in production. Each fix held.
      </p>
    </div>
    <div className="case-grid">
      {featured.map((item, index) => (
        <article
          className={`case-file${index === 0 ? ' is-lead' : ''}`}
          data-reveal
          id={`case-0${index + 1}`}
          key={item.title}>
          <div className="case-top lab-mono">
            <span>CASE / 0{index + 1}</span>
            <span>{caseLabels[index]}</span>
            <span className="case-stamp">RESOLVED</span>
          </div>
          <CaseEvidence index={index} />
          <div className="case-body">
            <p className="lab-eyebrow">{item.subtitle}</p>
            <h3>{item.title}</h3>
            <p>{item.problem}</p>
            <div className="case-outcome">
              <span className="lab-mono">OUTCOME</span>
              <p>{item.result}</p>
            </div>
            <details className="case-details">
              <summary>
                Read the engineering notes <span aria-hidden="true">+</span>
              </summary>
              <div>
                <p>{item.description}</p>
                <ul className="lab-tags">
                  {item.technologies?.map(tech => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </details>
            {item.url ? (
              <a className="case-source" href={item.url} rel="noreferrer" target="_blank">
                {item.urlLabel} ↗
              </a>
            ) : (
              <p className="case-source">Private production system · architecture walkthrough available</p>
            )}
          </div>
        </article>
      ))}
    </div>
    <div className="case-more" data-reveal>
      <p className="lab-eyebrow">MORE CASE FILES</p>
      <ol>
        {more.map((item, offset) => {
          const index = FEATURED + offset;
          return (
            <li id={`case-0${index + 1}`} key={item.title}>
              <span className="case-more-index lab-mono">
                0{index + 1}
                <br />
                <span>{caseLabels[index]}</span>
              </span>
              <div>
                <h3>{item.title}</h3>
                <p className="case-more-sub">{item.subtitle}</p>
              </div>
              <p className="case-more-outcome">{item.result}</p>
              {item.url ? (
                <a className="lab-text-link" href={item.url} rel="noreferrer" target="_blank">
                  {item.urlLabel} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="case-more-private lab-mono">PRIVATE · WALKTHROUGH ON A CALL</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  </section>
));

export default CaseStudies;
