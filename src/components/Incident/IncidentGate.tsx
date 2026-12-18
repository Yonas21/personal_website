import {CheckCircleIcon, ExclamationTriangleIcon, PlayIcon} from '@heroicons/react/24/solid';
import {memo, PropsWithChildren, useEffect, useRef, useState} from 'react';

import {Incident} from '../../data/incidents';
import {useIncidents} from '../../hooks/useIncidents';
import {explorerScripts} from '../SystemsLab/explorerScripts';

const LINE_MS = 520;
const SETTLE_MS = 450;
/** How long a section sits in the middle of the screen before its fix runs on its own. */
const AUTO_FIX_MS = 1800;

type Props = PropsWithChildren<{incident: Incident; sectionId: string; labelledBy: string; alt?: boolean}>;

/**
 * Wraps a section in an incident. While open, the section is visibly degraded but its content stays in the
 * DOM, readable and indexable: the damage is purely visual. "Run the fix" replays the real fix log, then the
 * section snaps back into place. Nobody has to click: once the section has sat in the middle of the screen for
 * a moment, the fix runs on its own, so no visitor reads a "broken" page by accident. With reduced motion the
 * fix applies at once.
 */
const IncidentGate = memo(({incident, sectionId, labelledBy, alt, children}: Props) => {
  const {phases, start, finish} = useIncidents();
  const phase = phases[incident.id];
  const lines = explorerScripts[incident.script].fixed;
  const [shown, setShown] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // Auto-fix: start the timer when the section crosses the middle band of the viewport, cancel it if the
  // visitor scrolls away first. A band rather than a visibility ratio, because some sections are taller than
  // a phone screen and would never reach a ratio.
  useEffect(() => {
    const el = sectionRef.current;
    if (phase !== 'open' || !el || !('IntersectionObserver' in window)) {
      return;
    }
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => start(incident.id), AUTO_FIX_MS);
        }
      },
      {rootMargin: '-35% 0px -35% 0px'},
    );
    observer.observe(el);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [phase, start, incident.id]);

  useEffect(() => {
    if (phase !== 'fixing') {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(lines.length);
      finish(incident.id);
      return;
    }
    setShown(0);
    const timers = lines.map((_, index) => window.setTimeout(() => setShown(index + 1), (index + 1) * LINE_MS));
    timers.push(window.setTimeout(() => finish(incident.id), lines.length * LINE_MS + SETTLE_MS));
    return () => timers.forEach(timer => window.clearTimeout(timer));
  }, [phase, lines, finish, incident.id]);

  const resolved = phase === 'resolved';

  return (
    <section
      aria-labelledby={labelledBy}
      className={`s-section inc-zone${alt ? ' is-alt' : ''}`}
      data-incident={phase}
      id={sectionId}
      ref={sectionRef}>
      <div className="s-wrap">
        <div className="inc-alert" role="status">
          <div className="inc-alert-row">
            <span className="inc-code">
              {resolved ? <CheckCircleIcon aria-hidden="true" /> : <ExclamationTriangleIcon aria-hidden="true" />}
              {incident.code} · {incident.area}
              <b>{resolved ? 'RESOLVED' : phase === 'fixing' ? 'FIXING' : 'OPEN'}</b>
            </span>
            <span className="inc-alert-text">
              {resolved ? incident.provenance : incident.alert}
              {!resolved && <em> {incident.symptom}</em>}
            </span>
            {phase === 'open' && (
              <button className="inc-fix-btn" onClick={() => start(incident.id)} type="button">
                <PlayIcon aria-hidden="true" />
                Run the fix
              </button>
            )}
          </div>
          {/* Fixed during this visit: keep the log as a receipt. Fixed on an earlier visit: skip it. */}
          {shown > 0 && (
            <ol aria-label={`${incident.code} fix log`} className="inc-log">
              {lines.slice(0, shown).map((line, index) => (
                <li className={line.tone ? `is-${line.tone}` : undefined} key={index}>
                  <time>{line.t}</time>
                  {line.text}
                </li>
              ))}
            </ol>
          )}
        </div>
        <div className="inc-body" data-stamp={`${incident.code} · ${incident.symptom}`}>
          {children}
        </div>
      </div>
    </section>
  );
});

export default IncidentGate;
