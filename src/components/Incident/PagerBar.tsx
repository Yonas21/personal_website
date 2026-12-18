import {DocumentTextIcon, MagnifyingGlassIcon, PlayIcon} from '@heroicons/react/24/solid';
import {memo, useCallback, useEffect, useState} from 'react';

import {incidents} from '../../data/incidents';
import {useIncidents} from '../../hooks/useIncidents';
import CommandPalette from '../SystemsLab/CommandPalette';
import ThemeToggle from '../ThemeToggle';

const scrollToExperience = () => document.getElementById('experience')?.scrollIntoView({behavior: 'smooth'});

/**
 * The site's top bar, styled as an on-call pager. It always carries the exits a recruiter needs: the
 * résumé view, the PDF, and search, so nobody has to play along with the incidents to get the facts.
 */
const PagerBar = memo(() => {
  const {phases, openCount, view, setView, startAll} = useIncidents();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const fixAll = useCallback(() => {
    startAll();
    scrollToExperience();
  }, [startAll]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(value => !value);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const healthy = openCount === 0;
  const isResume = view === 'resume';

  return (
    <>
      <header className="s-nav inc-pager" data-healthy={healthy}>
        <div className="s-wrap s-nav-row">
          <a aria-label="Yonas Alem, home" className="s-logo" href="#top" onClick={() => isResume && setView('site')}>
            <span aria-hidden="true" className="s-logo-mark">
              YA
            </span>
            <span>
              Yonas<span className="s-dot">.</span>
            </span>
          </a>

          {!isResume && (
            <div className="inc-pager-status">
              <span aria-hidden="true" className="inc-pager-dots">
                {incidents.map(incident => (
                  <i data-phase={phases[incident.id]} key={incident.id} title={incident.code} />
                ))}
              </span>
              <span aria-live="polite" className="inc-pager-text">
                {healthy ? 'All systems holding up' : `${openCount} open incident${openCount === 1 ? '' : 's'}`}
              </span>
              {!healthy && (
                <button className="inc-pager-fix" onClick={fixAll} type="button">
                  <PlayIcon aria-hidden="true" />
                  <span className="inc-wide">Run all fixes</span>
                  <span aria-hidden="true" className="inc-narrow">
                    Fix all
                  </span>
                </button>
              )}
            </div>
          )}

          <div className="s-nav-actions">
            <button
              aria-pressed={isResume}
              className="s-pill-btn inc-view-toggle"
              onClick={() => setView(isResume ? 'site' : 'resume')}
              type="button">
              {isResume ? 'Back to the site' : 'Résumé view'}
            </button>
            <button
              aria-label="Search the site (⌘K)"
              className="s-icon-btn is-ink"
              onClick={() => setOpen(true)}
              type="button">
              <MagnifyingGlassIcon aria-hidden="true" />
            </button>
            <a
              aria-label="Download résumé PDF"
              className="s-icon-btn"
              download="Yonas_Alem_Senior_Software_Engineer_Resume.pdf"
              href="/assets/resume.pdf">
              <DocumentTextIcon aria-hidden="true" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <CommandPalette onClose={close} open={open} />
    </>
  );
});

export default PagerBar;
