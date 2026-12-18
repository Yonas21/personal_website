import {ArrowUpRightIcon, PlayIcon} from '@heroicons/react/24/solid';
import Image from 'next/image';
import {memo, useCallback} from 'react';

import {evidenceSources} from '../../data/evidence';
import {PERSON_EMAIL} from '../../data/site';
import {useIncidents} from '../../hooks/useIncidents';
import profileImage from '../../images/profilepic.jpg';
import LocalTime from '../SystemsLab/LocalTime';

// The hero is the one part of the page that is never broken: name, role, proof and contact are always intact.
const IncidentHero = memo(() => {
  const {openCount, startAll, setView} = useIncidents();
  const fixAll = useCallback(() => {
    startAll();
    document.getElementById('experience')?.scrollIntoView({behavior: 'smooth'});
  }, [startAll]);

  return (
    <section aria-labelledby="hero-title" className="inc-hero s-wrap" id="top">
      <div className="inc-hero-copy">
        <p className="inc-oncall">
          <i aria-hidden="true" />
          ON CALL · <LocalTime />
        </p>
        <p className="inc-hello">
          <span lang="am">ሰላም</span>, I’m
        </p>
        <h1 id="hero-title">Yonas Alem</h1>
        <p className="inc-role">Senior Full Stack Engineer</p>
        <p className="inc-tagline">
          I fix the things that used to work, and make sure they <strong>stay fixed</strong>.
        </p>
        <p className="inc-bait">
          {openCount > 0 ? (
            <>
              This page has{' '}
              <strong>
                {openCount} open incident{openCount === 1 ? '' : 's'}
              </strong>
              . I left them for you. Each one is a real production failure I fixed. Run the fix to replay how it went.
            </>
          ) : (
            <>Every incident on this page is resolved. The fix logs below are the receipts.</>
          )}
        </p>
        <div className="inc-hero-actions">
          {openCount > 0 && (
            <button className="s-cta" onClick={fixAll} type="button">
              <PlayIcon aria-hidden="true" />
              Run the fixes
            </button>
          )}
          <button className="s-ghost-btn" onClick={() => setView('resume')} type="button">
            Skip to the résumé view
          </button>
          <a className="s-link" href={`mailto:${PERSON_EMAIL}?subject=${encodeURIComponent('Senior full-stack role')}`}>
            Email me <ArrowUpRightIcon aria-hidden="true" />
          </a>
        </div>
        <p className="inc-hero-meta">6 years in production · Addis Ababa, UTC+3 · open to remote roles</p>
      </div>

      <figure className="inc-hero-side">
        <div className="inc-photo">
          <Image
            alt="Yonas Alem"
            placeholder="blur"
            priority
            sizes="(max-width: 860px) 60vw, 340px"
            src={profileImage}
          />
          <span className="inc-photo-tag">uptime: 6 yrs</span>
        </div>
        <blockquote>
          “His leadership and technical expertise were crucial in managing the project’s full lifecycle.”
        </blockquote>
        <figcaption>
          <strong>Samuel Mussie</strong>, CTO, Mereb Technologies ·{' '}
          <a href={evidenceSources.letter} rel="noreferrer" target="_blank">
            Read the letter
          </a>
        </figcaption>
      </figure>
    </section>
  );
});

export default IncidentHero;
