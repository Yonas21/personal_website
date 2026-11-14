import {AcademicCapIcon, CheckBadgeIcon} from '@heroicons/react/24/solid';
import {memo} from 'react';

import SectionTitle from './SectionTitle';

const items = [
  {
    Icon: AcademicCapIcon,
    tint: 'lavender',
    name: 'Addis Ababa University',
    detail: 'BSc in Software Engineering',
    note: 'Capstone: distributed system for real-time data processing',
  },
  {
    Icon: CheckBadgeIcon,
    tint: 'peach',
    name: 'Amazon Web Services',
    detail: 'AWS Certified Cloud Practitioner',
    note: 'Certification',
  },
];

const Academics = memo(() => (
  <section aria-labelledby="learning-title" className="s-section" id="learning">
    <div className="s-wrap">
      <SectionTitle id="learning-title" sub="The foundations under the production work." title="Learning Journey" />
      <div className="s-learn" data-reveal>
        {items.map(({Icon, tint, name, detail, note}) => (
          <div className="s-learn-item" key={name}>
            <span aria-hidden="true" className={`s-chip-icon is-lg tint-${tint}`}>
              <Icon />
            </span>
            <h3>{name}</h3>
            <p>{detail}</p>
            <p className="s-muted">{note}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
));

export default Academics;
