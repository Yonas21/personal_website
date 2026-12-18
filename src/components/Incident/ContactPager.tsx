import {ArrowUpRightIcon, EnvelopeIcon} from '@heroicons/react/24/solid';
import {memo, useCallback, useState} from 'react';

import {incidents} from '../../data/incidents';
import {PERSON_EMAIL} from '../../data/site';
import {engagements} from '../../data/studio';
import SectionTitle from '../Studio/SectionTitle';
import IncidentGate from './IncidentGate';

const mailto = (subject: string) => `mailto:${PERSON_EMAIL}?subject=${encodeURIComponent(subject)}`;

// The page's last section and its only ask. Gated by INC-003: the contact channel is the last thing fixed.
const ContactPager = memo(() => {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(() => {
    void navigator.clipboard?.writeText(PERSON_EMAIL).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  }, []);

  return (
    <IncidentGate alt incident={incidents[2]} labelledBy="contact-title" sectionId="contact">
      <SectionTitle
        id="contact-title"
        sub="Pick one and the subject line is filled in for you."
        title="Page me"
      />
      <div className="cp-grid">
        {engagements.map(item => (
          <a className="cp-card" href={mailto(item.subject)} key={item.title}>
            <span className="cp-pill">{item.pill}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <ArrowUpRightIcon aria-hidden="true" className="cp-arrow" />
          </a>
        ))}
      </div>
      <div className="cp-direct">
        <a className="s-cta" href={mailto('Senior full-stack role')}>
          <EnvelopeIcon aria-hidden="true" />
          {PERSON_EMAIL}
        </a>
        <button className="s-ghost-btn" onClick={copy} type="button">
          <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</span>
        </button>
        <a className="s-link" href="https://www.linkedin.com/in/yonasalem21/" rel="noreferrer" target="_blank">
          LinkedIn <ArrowUpRightIcon aria-hidden="true" />
        </a>
      </div>
    </IncidentGate>
  );
});

export default ContactPager;
