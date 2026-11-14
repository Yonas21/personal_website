import {memo, useCallback, useEffect, useState} from 'react';

import ExplorerConsole from './ExplorerConsole';
import {explorerScripts, RunMode} from './explorerScripts';
import {REPLAY_EVENT} from './paletteCommands';

const systems = [
  {
    name: 'Reliability',
    code: 'SYS.01',
    nodes: ['SCHEDULER', 'REDIS QUEUE', 'WORKERS'],
    metric: '17',
    unit: 'cron processes',
    title: 'A deploy shouldn’t stop the work.',
    detail: 'Explicit shutdown handling keeps recurring Amazon sync jobs from being stranded after a deploy.',
    target: '#case-01',
  },
  {
    name: 'Performance',
    code: 'SYS.02',
    nodes: ['1M RECORDS', 'INDEX + CACHE', 'REPORT'],
    metric: '<30',
    unit: 'minutes, down from 120',
    title: 'The same data. A shorter wait.',
    detail: 'Indexing, caching, and redesigned data access brought two-hour reports below thirty minutes.',
    target: '#case-02',
  },
  {
    name: 'Payments',
    code: 'SYS.03',
    nodes: ['REQUEST', 'PROVIDERS', 'VERIFICATION'],
    metric: '3B+',
    unit: 'ETB in product transaction volume',
    title: 'Every state matters.',
    detail:
      'Client-side payment workflows cover callbacks, failures, retries, and verification across external providers.',
    target: '#case-03',
  },
] as const;

const SystemExplorer = memo(() => {
  const [selected, setSelected] = useState(0);
  const [run, setRun] = useState<{id: number; mode: RunMode} | null>(null);
  const [tried, setTried] = useState(false);
  const system = systems[selected];
  const script = explorerScripts[selected];
  const select = useCallback((index: number) => {
    setSelected(index);
    setRun(null);
  }, []);
  const start = useCallback((mode: RunMode) => {
    setTried(true);
    setRun(prev => ({id: (prev?.id ?? 0) + 1, mode}));
  }, []);
  const stop = useCallback(() => setRun(null), []);

  // The command palette can start a replay from anywhere on the page.
  useEffect(() => {
    const onReplay = (event: Event) => {
      const {system, mode} = (event as CustomEvent<{system: number; mode: RunMode}>).detail;
      setSelected(system);
      setTried(true);
      setRun(prev => ({id: (prev?.id ?? 0) + 1, mode}));
    };
    window.addEventListener(REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_EVENT, onReplay);
  }, []);

  return (
    <div aria-label="Interactive system explorer" className="system-explorer">
      <div className="explorer-top lab-mono">
        <span>
          <i /> SYSTEM EXPLORER
        </span>
        <span>FIG. 0{selected + 1}</span>
      </div>
      <div aria-label="Choose a system" className="explorer-controls" role="group">
        {systems.map((item, index) => (
          <button
            aria-controls="system-detail"
            aria-label={item.name}
            aria-pressed={selected === index}
            key={item.code}
            onClick={() => select(index)}
            type="button">
            <span>0{index + 1}</span>
            {item.name}
          </button>
        ))}
      </div>
      <div className="system-diagram" data-state={run?.mode ?? 'idle'}>
        <span className="diagram-axis lab-mono">INPUT → PROCESS → OUTCOME</span>
        <svg aria-hidden="true" className="diagram-circuit" viewBox="0 0 500 270">
          <defs>
            <pattern height="22" id="lab-grid" patternUnits="userSpaceOnUse" width="22">
              <circle cx="1" cy="1" fill="currentColor" r="0.8" />
            </pattern>
          </defs>
          <rect fill="url(#lab-grid)" height="270" opacity="0.25" width="500" />
          <circle className="circuit-ring" cx="250" cy="135" r="94" />
          <circle className="circuit-ring" cx="250" cy="135" r="70" />
          <path className="circuit-wire" d="M55 80H145L200 135H300L355 190H445M55 190H145L200 135M300 135L355 80H445" />
          <path className="circuit-wire circuit-accent" d="M55 80H145L200 135H300L355 190H445" />
          <circle className="circuit-terminal" cx="55" cy="80" r="5" />
          <circle className="circuit-terminal" cx="445" cy="190" r="5" />
          <circle className="circuit-core" cx="250" cy="135" r="38" />
          <text fill="#f2eee5" fontFamily="monospace" fontSize="23" textAnchor="middle" x="250" y="143">
            YA
          </text>
          <path className="circuit-cross" d="M245 25H255M250 20V30M245 245H255M250 240V250" />
        </svg>
        <div className="diagram-node node-input lab-mono">{system.nodes[0]}</div>
        <div className="diagram-node node-process lab-mono">{system.nodes[1]}</div>
        <div className="diagram-node node-output lab-mono">{system.nodes[2]}</div>
        {run && (
          <ExplorerConsole key={`${selected}-${run.id}`} lines={script[run.mode]} mode={run.mode} onClose={stop} />
        )}
      </div>
      <div aria-label="Replay this system" className={`explorer-run${tried ? '' : ' is-hint'}`} role="group">
        <span className="lab-mono">{tried ? 'REPLAY ▸' : 'TRY IT: BREAK IT, THEN FIX IT ▸'}</span>
        <button aria-pressed={run?.mode === 'broken'} onClick={() => start('broken')} type="button">
          {script.brokenLabel}
        </button>
        <button aria-pressed={run?.mode === 'fixed'} onClick={() => start('fixed')} type="button">
          {script.fixedLabel}
        </button>
      </div>
      <div aria-live="polite" className="explorer-detail" id="system-detail">
        <div className="explorer-metric">
          <strong>{system.metric}</strong>
          <span className="lab-mono">{system.unit}</span>
        </div>
        <h2>{system.title}</h2>
        <p>{system.detail}</p>
        <a href={system.target}>
          Open the case file <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="explorer-bottom lab-mono">
        <span>INTERACTIVE SCHEMATIC</span>
        <span>ILLUSTRATIVE REPLAY / NOT LIVE DATA</span>
      </div>
    </div>
  );
});

export default SystemExplorer;
