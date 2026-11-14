import {memo} from 'react';

import {colleagueReferences} from '../../data/evidence';

const References = memo(() => (
  <div className="lab-references" data-reveal id="testimonials">
    <p className="lab-eyebrow">WHAT IT’S LIKE TO WORK TOGETHER</p>
    <div>
      {colleagueReferences.map(item => (
        <figure key={item.name}>
          <blockquote>“{item.quote}”</blockquote>
          <figcaption>
            <strong>{item.name}</strong>
            <span>{item.role}</span>
          </figcaption>
          <p className="reference-context">{item.context}</p>
          <a className="lab-text-link" href={item.source} rel="noreferrer" target="_blank">
            {item.label} <span aria-hidden="true">↗</span>
          </a>
        </figure>
      ))}
    </div>
  </div>
));

export default References;
