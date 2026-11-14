import {memo} from 'react';

import ContactForm from '../Sections/Contact/ContactForm';
import CopyEmail from './CopyEmail';
import WaysToWork from './WaysToWork';

const LabContact = memo(() => (
  <section className="lab-contact lab-container lab-section" id="contact">
    <p className="lab-eyebrow">04 / NEXT CHAPTER</p>
    <h2 className="ways-title" data-reveal>
      Three ways to <em>work together.</em>
    </h2>
    <WaysToWork />
    <div className="contact-grid" data-reveal>
      <div>
        <h2>
          Got a good
          <br />
          <em>problem?</em>
          <span aria-hidden="true" className="contact-arrow">
            ↗
          </span>
        </h2>
        <p>
          Good problems, half-formed ideas, “this is probably nothing”.
          <br />
          All welcome. Tell me what you’re building.
        </p>
        <div className="contact-email-row">
          <a className="contact-email" href="mailto:yonalem21@gmail.com">
            yonalem21@gmail.com <span aria-hidden="true">↗</span>
          </a>
          <CopyEmail />
        </div>
        <div className="contact-links">
          <a href="https://www.linkedin.com/in/yonasalem21/" rel="noreferrer" target="_blank">
            LinkedIn ↗
          </a>
          <a download="Yonas_Alem_Senior_Software_Engineer_Resume.pdf" href="/assets/resume.pdf">
            Résumé ↓
          </a>
          <a href="tel:+251936972697">Phone ↗</a>
        </div>
        <p className="lab-mono contact-location">
          <i className="lab-status-dot" /> ADDIS ABABA · EAT (UTC+3)
        </p>
      </div>
      <div className="contact-form-panel">
        <p className="lab-mono">
          START A CONVERSATION <span>↙</span>
        </p>
        <ContactForm />
      </div>
    </div>
  </section>
));

export default LabContact;
