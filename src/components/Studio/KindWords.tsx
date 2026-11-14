import {ArrowUpRightIcon} from '@heroicons/react/24/solid';
import {memo} from 'react';

import {colleagueReferences, evidenceSources} from '../../data/evidence';
import SectionTitle from './SectionTitle';

const KindWords = memo(() => (
  <section aria-labelledby="words-title" className="s-section" id="testimonials">
    <div className="s-wrap">
      <SectionTitle
        id="words-title"
        sub="From a CTO, teammates, and a client. Every quote links to its source."
        title="Kind Words"
      />
      <div className="s-words">
        <figure className="s-card s-letter" data-reveal>
          <span className="s-badge">Recommendation letter · 31 Oct 2025</span>
          <blockquote>
            “His leadership and technical expertise were crucial in managing the project’s full lifecycle.”
          </blockquote>
          <figcaption>
            <strong>Samuel Mussie</strong> · CTO, Mereb Technologies
          </figcaption>
          <a className="s-link" href={evidenceSources.letter} rel="noreferrer" target="_blank">
            Read the letter <ArrowUpRightIcon aria-hidden="true" />
          </a>
        </figure>
        {colleagueReferences.map(item => (
          <figure className="s-card s-quote" data-reveal key={item.name}>
            <blockquote>“{item.quote}”</blockquote>
            <figcaption>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </figcaption>
            <a className="s-link" href={item.source} rel="noreferrer" target="_blank">
              {item.label} <ArrowUpRightIcon aria-hidden="true" />
            </a>
          </figure>
        ))}
      </div>
    </div>
  </section>
));

export default KindWords;
