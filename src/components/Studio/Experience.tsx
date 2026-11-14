import {CalendarDaysIcon, MapPinIcon} from '@heroicons/react/24/solid';
import {memo, useMemo, useState} from 'react';

import {experienceCards, experienceFilters} from '../../data/studio';
import Rich from './Rich';
import SectionTitle from './SectionTitle';

const Experience = memo(() => {
  const [filter, setFilter] = useState<(typeof experienceFilters)[number]>('All');
  const cards = useMemo(
    () => (filter === 'All' ? experienceCards : experienceCards.filter(card => card.tags.includes(filter))),
    [filter],
  );

  return (
    <section aria-labelledby="experience-title" className="s-section is-alt" id="experience">
      <div className="s-wrap">
        <SectionTitle
          id="experience-title"
          sub="Where I’ve worked and what held up because of it."
          title="Career Experience"
        />
        <div aria-label="Filter experience" className="s-tabs" data-reveal role="group">
          {experienceFilters.map(name => (
            <button aria-pressed={filter === name} key={name} onClick={() => setFilter(name)} type="button">
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="s-exp-grid">
          {cards.map(card => (
            <article className="s-card s-exp" key={card.company}>
              <div className="s-exp-brand">
                <span
                  aria-hidden="true"
                  className={`s-monogram tint-${card.tint}${card.logo ? ' has-logo' : ''}${
                    card.logoOnDark ? ' on-dark' : ''
                  }`}>
                  {card.logo ? <img alt="" height={44} loading="lazy" src={card.logo} width={44} /> : card.monogram}
                </span>
                <span>{card.company}</span>
              </div>
              <h3>{card.role}</h3>
              <div className="s-exp-meta">
                <span>
                  <MapPinIcon aria-hidden="true" />
                  {card.location}
                </span>
                <span>
                  <CalendarDaysIcon aria-hidden="true" />
                  {card.dates}
                </span>
              </div>
              <p>
                <Rich text={card.summary} />
              </p>
              {card.progression && (
                <p aria-label={`Progression: ${card.progression.join(', then ')}`} className="s-progression">
                  {card.progression.map((step, index) => (
                    <span key={step}>
                      {index > 0 && <i aria-hidden="true">→</i>}
                      {step}
                    </span>
                  ))}
                </p>
              )}
              <ul className="s-stack">
                {card.stack.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="s-center" data-reveal>
          <a
            className="s-ghost-btn"
            download="Yonas_Alem_Senior_Software_Engineer_Resume.pdf"
            href="/assets/resume.pdf">
            Full résumé, PDF
          </a>
        </div>
      </div>
    </section>
  );
});

export default Experience;
