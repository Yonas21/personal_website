import {createContext, memo, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState} from 'react';

import {REPLAY_EVENT} from '../components/SystemsLab/paletteCommands';
import {IncidentId, incidentIds} from '../data/incidents';

export type Phase = 'open' | 'fixing' | 'resolved';
export type View = 'site' | 'resume';

type IncidentState = {
  phases: Record<IncidentId, Phase>;
  openCount: number;
  view: View;
  start: (id: IncidentId) => void;
  finish: (id: IncidentId) => void;
  startAll: () => void;
  setView: (view: View) => void;
};

const STORAGE_KEY = 'ya:resolved';
const allOpen = () => Object.fromEntries(incidentIds.map(id => [id, 'open'])) as Record<IncidentId, Phase>;

const IncidentContext = createContext<IncidentState | null>(null);

/**
 * Tracks which of the page's incidents are open, being fixed, or resolved, plus the résumé view toggle.
 * Resolved incidents persist for the browser session so a returning visitor isn't made to fix them again.
 * The view lives in the URL (?view=resume) so the plain résumé can be linked to directly.
 */
export const IncidentProvider = memo(({children}: PropsWithChildren) => {
  const [phases, setPhases] = useState<Record<IncidentId, Phase>>(allOpen);
  const [view, setViewState] = useState<View>('site');

  useEffect(() => {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    const resolved = stored ? (JSON.parse(stored) as IncidentId[]) : [];
    if (resolved.length) {
      setPhases(current => {
        const next = {...current};
        resolved.filter(id => id in next).forEach(id => (next[id] = 'resolved'));
        return next;
      });
    }
    if (new URLSearchParams(window.location.search).get('view') === 'resume') {
      setViewState('resume');
    }
  }, []);

  useEffect(() => {
    const resolved = incidentIds.filter(id => phases[id] === 'resolved');
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(resolved));
  }, [phases]);

  const start = useCallback(
    (id: IncidentId) => setPhases(current => (current[id] === 'open' ? {...current, [id]: 'fixing'} : current)),
    [],
  );
  const finish = useCallback((id: IncidentId) => setPhases(current => ({...current, [id]: 'resolved'})), []);
  const startAll = useCallback(() => {
    setPhases(current => {
      const next = {...current};
      incidentIds.filter(id => next[id] === 'open').forEach(id => (next[id] = 'fixing'));
      return next;
    });
  }, []);

  const setView = useCallback((next: View) => {
    setViewState(next);
    const url = new URL(window.location.href);
    if (next === 'resume') {
      url.searchParams.set('view', 'resume');
    } else {
      url.searchParams.delete('view');
    }
    window.history.replaceState(null, '', url);
    window.scrollTo({top: 0});
  }, []);

  // The command palette's "run all fixes" entry.
  useEffect(() => {
    window.addEventListener(REPLAY_EVENT, startAll);
    return () => window.removeEventListener(REPLAY_EVENT, startAll);
  }, [startAll]);

  const value = useMemo(
    () => ({
      phases,
      openCount: incidentIds.filter(id => phases[id] !== 'resolved').length,
      view,
      start,
      finish,
      startAll,
      setView,
    }),
    [phases, view, start, finish, startAll, setView],
  );

  return <IncidentContext.Provider value={value}>{children}</IncidentContext.Provider>;
});

export const useIncidents = (): IncidentState => {
  const context = useContext(IncidentContext);
  if (!context) {
    throw new Error('useIncidents must be used inside IncidentProvider');
  }
  return context;
};
