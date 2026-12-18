import {ArrowUpRightIcon} from '@heroicons/react/24/solid';
import {memo} from 'react';

import {evidenceSources, featuredCases} from '../../data/evidence';
import {incidents} from '../../data/incidents';
import SectionTitle from '../Studio/SectionTitle';
import CaseEvidence, {caseLabels} from '../SystemsLab/CaseEvidence';
import IncidentGate from './IncidentGate';

const proof = [
  {label: 'Upanotch, live side project', href: 'https://upanotch.vercel.app'},
  {label: 'GitHub', href: 'https://github.com/Yonas21'},
  {label: 'CTO recommendation letter', href: evidenceSources.letter},
  {label: '5.0/5 Upwork client review', href: evidenceSources.upwork},
];

// Three postmortems, outcome first. The full symptom / cause / fix write-up opens on demand.
const Postmortems = memo(() => (
  <IncidentGate incident={incidents[1]} labelledBy="work-title" sectionId="work">
    <SectionTitle id="work-title" sub="Real production failures, and what held after the fix." title="Postmortems" />
    <div className="pm-grid">
      {featuredCases.map((item, index) => (
        <article className="pm-doc" id={`case-0${index + 1}`} key={item.title}>
          <div className="pm-visual">
            <CaseEvidence index={index} />
          </div>
          <div className="pm-body">
            <p className="pm-id">
              <span>PM-0{index + 1}</span>
              <span>{caseLabels[index]}</span>
            </p>
            <h3>{item.title}</h3>
            <p className="pm-org">{item.subtitle}</p>
            <p className="pm-held">{item.result}</p>
            <details className="pm-more">
              <summary>Read the postmortem</summary>
              <dl>
                <dt>Symptom</dt>
                <dd>{item.problem}</dd>
                <dt>Cause &amp; fix</dt>
                <dd>{item.description}</dd>
              </dl>
            </details>
          </div>
        </article>
      ))}
    </div>
    <p className="pm-proof">
      <span>Public proof:</span>
      {proof.map(link => (
        <a href={link.href} key={link.label} rel="noreferrer" target="_blank">
          {link.label} <ArrowUpRightIcon aria-hidden="true" />
        </a>
      ))}
    </p>
  </IncidentGate>
));

export default Postmortems;
