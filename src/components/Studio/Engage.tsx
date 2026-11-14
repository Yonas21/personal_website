import {ArrowUpRightIcon, BriefcaseIcon, PresentationChartLineIcon, WrenchIcon} from '@heroicons/react/24/solid';
import {memo} from 'react';

import {PERSON_EMAIL} from '../../data/site';
import {engagements} from '../../data/studio';
import SectionTitle from './SectionTitle';

const icons = [BriefcaseIcon, WrenchIcon, PresentationChartLineIcon];
const mailto = (subject: string) => `mailto:${PERSON_EMAIL}?subject=${encodeURIComponent(subject)}`;

// Each card opens an email with the subject filled in, so the first message has context.
const Engage = memo(() => (
  <section aria-labelledby="engage-title" className="s-section is-alt" id="contact">
    <div className="s-wrap">
      <SectionTitle
        id="engage-title"
        sub="Different needs, one engineer who stays until it holds."
        title="Ways to Work Together"
      />
      <div className="s-engage">
        {engagements.map((item, index) => {
          const Icon = icons[index];
          return (
            <article className="s-card s-engage-card" data-reveal key={item.title}>
              <span aria-hidden="true" className={`s-chip-icon is-lg tint-${item.tint}`}>
                <Icon />
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <div className="s-engage-foot">
                <span className="s-engage-pill">{item.pill}</span>
                <a aria-label={`Email about: ${item.title}`} className="s-icon-btn is-ink" href={mailto(item.subject)}>
                  <ArrowUpRightIcon aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
));

export default Engage;
