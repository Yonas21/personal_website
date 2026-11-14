import {memo, useEffect, useState} from 'react';

import {LogLine, RunMode} from './explorerScripts';

const STEP_MS = 520;

type Props = {lines: LogLine[]; mode: RunMode; onClose: () => void};

// Prints an incident log line by line; shows everything at once for reduced-motion users.
const ExplorerConsole = memo(({lines, mode, onClose}: Props) => {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setShown(lines.length);
      return;
    }
    setShown(1);
    const timers = lines.slice(1).map((_, i) => window.setTimeout(() => setShown(i + 2), STEP_MS * (i + 1)));
    return () => timers.forEach(window.clearTimeout);
  }, [lines]);

  const done = shown >= lines.length;

  return (
    <div className={`explorer-console is-${mode}`} data-done={done}>
      <div className="console-head lab-mono">
        <span>{mode === 'fixed' ? '● REPLAY / WITH FIX' : '● REPLAY / WITHOUT FIX'}</span>
        <button aria-label="Close replay" onClick={onClose} type="button">
          ×
        </button>
      </div>
      <ol aria-live="polite" className="lab-mono">
        {lines.slice(0, shown).map(line => (
          <li className={line.tone ? `tone-${line.tone}` : undefined} key={`${line.t}-${line.text}`}>
            <span>{line.t}</span>
            {line.text}
          </li>
        ))}
        {!done && <li aria-hidden="true" className="console-cursor" />}
      </ol>
    </div>
  );
});

export default ExplorerConsole;
