import {memo} from 'react';

import {supportedCases} from '../../data/evidence';
import CaseEvidence, {caseLabels} from './CaseEvidence';

const CaseStudies = memo(() => (
  <section className="lab-work lab-container lab-section" id="portfolio">
    <div className="lab-section-heading" data-reveal>
      <div>
        <p className="lab-eyebrow">01 / SELECTED INVESTIGATIONS</p>
        <h2>
          Behind the <em>build.</em>
        </h2>
      </div>
      <p>
        The interesting part is rarely the happy path.
        <br />A few problems I’ve worked through in production.
      </p>
    </div>
    <div className="case-grid">
      {supportedCases.map((item, index) => (
        <article className="case-file" data-reveal id={`case-0${index + 1}`} key={item.title}>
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
  </section>
));

export default CaseStudies;
