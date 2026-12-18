import {memo} from 'react';

import {incidents} from '../../data/incidents';
import {experienceCards} from '../../data/studio';
import Rich from '../Studio/Rich';
import SectionTitle from '../Studio/SectionTitle';
import IncidentGate from './IncidentGate';

/**
 * Experience as a compact deploy log: one line of impact per role. Full-time roles run on `main`; contracts
 * run on a parallel lane, so overlapping dates are shown in the open. The résumé view has the full detail.
 */
const DeployLog = memo(() => (
  <IncidentGate alt incident={incidents[0]} labelledBy="experience-title" sectionId="experience">
    <SectionTitle
      id="experience-title"
      sub="Every role is a release. Full-time on main, contracts on their own lane."
      title="Deploy log"
    />
    <ol className="dl-list">
      {experienceCards.map(card => (
        <li className={`dl-row lane-${card.lane}`} key={card.company}>
          <span aria-hidden="true" className="dl-node" />
          <div className="dl-tag">
            <code>release/{card.tag}</code>
            <span>{card.dates}</span>
          </div>
          <article className="dl-card">
            <header className="dl-head">
              <span
                aria-hidden="true"
                className={`s-monogram tint-${card.tint}${card.logo ? ' has-logo' : ''}${
                  card.logoOnDark ? ' on-dark' : ''
                }`}>
                {card.logo ? <img alt="" height={32} loading="lazy" src={card.logo} width={32} /> : card.monogram}
              </span>
              <h3>
                {card.company} <span>· {card.role}</span>
              </h3>
              {card.laneNote && <span className="dl-lane-note">{card.laneNote}</span>}
            </header>
            <p className="dl-summary">
              <Rich text={card.impact} />
            </p>
            <p className="dl-stack">{card.stack.join(' · ')}</p>
          </article>
        </li>
      ))}
    </ol>
  </IncidentGate>
));

export default DeployLog;
