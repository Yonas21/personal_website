import {EnvelopeIcon} from '@heroicons/react/24/solid';
import Image from 'next/image';
import {memo, useCallback, useState} from 'react';

import {PERSON_EMAIL} from '../../data/site';
import profileImage from '../../images/profilepic.jpg';
import GithubIcon from '../Icon/GithubIcon';
import LinkedInIcon from '../Icon/LinkedInIcon';

const socials = [
  {label: 'GitHub', href: 'https://github.com/Yonas21', Icon: GithubIcon},
  {label: 'LinkedIn', href: 'https://www.linkedin.com/in/yonasalem21/', Icon: LinkedInIcon},
];

const StudioFooter = memo(() => {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(() => {
    void navigator.clipboard?.writeText(PERSON_EMAIL).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  }, []);

  return (
    <footer className="s-footer-zone">
      <div className="s-wrap">
        <div className="s-footer" data-reveal>
          <div className="s-footer-avatar">
            <Image alt="Yonas Alem" placeholder="blur" sizes="120px" src={profileImage} />
          </div>
          <h2>Broken jobs. Slow queries. All welcome.</h2>
          <p>Send me the symptom. We’ll find the why together.</p>
          <div className="s-footer-actions">
            <a className="s-cta is-light" href={`mailto:${PERSON_EMAIL}?subject=${encodeURIComponent('Hello Yonas')}`}>
              Let’s talk
            </a>
            <button className="s-ghost-btn is-dark" onClick={copy} type="button">
              <EnvelopeIcon aria-hidden="true" />
              <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</span>
            </button>
          </div>
          <ul className="s-socials">
            {socials.map(({label, href, Icon}) => (
              <li key={label}>
                <a aria-label={label} href={href} rel="noreferrer" target="_blank">
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="s-footer-meta">
            <span>Built by hand in Addis Ababa.</span>
            <span>© {new Date().getFullYear()} Yonas Alem</span>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default StudioFooter;
