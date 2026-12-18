import {CheckCircleIcon, ExclamationTriangleIcon, PlayIcon} from '@heroicons/react/24/solid';
import {memo, PropsWithChildren, useEffect, useState} from 'react';

import {Incident} from '../../data/incidents';
import {useIncidents} from '../../hooks/useIncidents';
import {explorerScripts} from '../SystemsLab/explorerScripts';

const LINE_MS = 520;
const SETTLE_MS = 450;

type Props = PropsWithChildren<{incident: Incident; sectionId: string; labelledBy: string; alt?: boolean}>;

/**
 * Wraps a section in an incident. While open, the section is visibly degraded but its content stays in the
 * DOM, readable and indexable: the damage is purely visual. "Run the fix" replays the real fix log, then the
 * section snaps back into place. With reduced motion the fix applies at once.
 */
const IncidentGate = memo(({incident, sectionId, labelledBy, alt, children}: Props) => {
  const {phases, start, finish} = useIncidents();
  const phase = phases[incident.id];
  const lines = explorerScripts[incident.script].fixed;
  const [shown, setShown] = useState(0);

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
      id={sectionId}>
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
