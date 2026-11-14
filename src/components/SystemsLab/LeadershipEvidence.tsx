import {memo} from 'react';

import {evidenceSources} from '../../data/evidence';

const LeadershipEvidence = memo(() => (
  <section aria-labelledby="ownership-title" className="leadership-evidence lab-container" id="leadership">
    <div className="leadership-story" data-reveal>
      <p className="lab-eyebrow">TRUSTED WITH THE WHOLE PROBLEM</p>
      <h2 id="ownership-title">
        From writing the code
        <br />
        to <em>leading the delivery.</em>
      </h2>
      <p>
        At Mereb, I progressed from Full Stack Developer to Senior and then Lead Full Stack Developer. I led a
        software-integrity project from requirements to delivery, coordinating the client and engineering team.
      </p>
      <div aria-label="Career progression at Mereb" className="leadership-progression lab-mono">
        <span>DEVELOPER</span>
        <span aria-hidden="true">→</span>
        <span>SENIOR</span>
        <span aria-hidden="true">→</span>
        <strong>LEAD</strong>
      </div>
      <a className="lab-text-link" href="#case-05">
        Inside the integrity project <span aria-hidden="true">↘</span>
      </a>
    </div>
    <figure className="leadership-letter" data-reveal>
      <div className="lab-mono">
        <span>REFERENCE / MEREB TECHNOLOGIES</span>
        <span>31 OCT 2025</span>
      </div>
      <blockquote>
        “His leadership and technical expertise were crucial in managing the project’s full lifecycle”
      </blockquote>
      <figcaption>
        <strong>Samuel Mussie</strong>
        <span>CTO, Mereb Technologies</span>
      </figcaption>
      <p>The letter also describes mentorship of junior engineers and clear technical communication with clients.</p>
      <a href={evidenceSources.letter} rel="noreferrer" target="_blank">
        Read the original recommendation <span aria-hidden="true">↗</span>
      </a>
    </figure>
  </section>
));

export default LeadershipEvidence;
