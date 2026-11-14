import {memo} from 'react';

import {PERSON_EMAIL} from '../../data/site';

const mailto = (subject: string) => `mailto:${PERSON_EMAIL}?subject=${encodeURIComponent(subject)}`;

const options = [
  {
    tag: 'PRIMARY',
    title: 'A full-time remote role',
    body: 'Senior full-stack, product-minded teams. From Addis Ababa (UTC+3) I overlap the whole European workday and the US East morning.',
    cta: 'Talk about a role',
    subject: 'Senior full-stack role',
    primary: true,
  },
  {
    tag: 'CONTRACT',
    title: 'A production problem',
    body: 'A job that went quiet, a query that takes minutes, numbers that don’t reconcile. Bring me the symptom; I’ll find the why.',
    cta: 'Describe the problem',
    subject: 'Production problem',
  },
  {
    tag: '30 MIN',
    title: 'A system walkthrough',
    body: 'Most of my work lives in private repos. Happy to walk your team through the architecture and trade-offs on a call.',
    cta: 'Book a walkthrough',
    subject: 'Architecture walkthrough call',
  },
];

// Each card opens an email with the subject already filled in, so the first message has context.
const WaysToWork = memo(() => (
  <div className="ways-grid" data-reveal>
    {options.map(option => (
      <a className={`way-card${option.primary ? ' is-primary' : ''}`} href={mailto(option.subject)} key={option.title}>
        <span className="way-tag lab-mono">{option.tag}</span>
        <h3>{option.title}</h3>
        <p>{option.body}</p>
        <span className="way-cta">
          {option.cta} <span aria-hidden="true">↗</span>
        </span>
      </a>
    ))}
  </div>
));

export default WaysToWork;
