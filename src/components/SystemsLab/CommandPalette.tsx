import {KeyboardEvent, memo, useCallback, useEffect, useMemo, useRef, useState} from 'react';

import {useIncidents} from '../../hooks/useIncidents';
import {useTheme} from '../../hooks/useTheme';
import {filterCommands, PaletteCommand, REPLAY_EVENT} from './paletteCommands';

type Props = {open: boolean; onClose: () => void};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const scrollToTarget = (target: string) => {
  const el = document.querySelector<HTMLElement>(target);
  if (!el) {
    return;
  }
  el.scrollIntoView({behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start'});
  window.history.replaceState(null, '', target);
  el.classList.remove('is-flash');
  // Re-trigger the highlight animation on repeat visits.
  void el.offsetWidth;
  el.classList.add('is-flash');
  window.setTimeout(() => el.classList.remove('is-flash'), 1600);
};

const CommandPalette = memo(({open, onClose}: Props) => {
  const {toggleTheme} = useTheme();
  const {setView} = useIncidents();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const results = useMemo(() => filterCommands(query), [query]);

  useEffect(() => {
    if (!open) {
      return;
    }
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setActive(0);
    setCopied(null);
    document.documentElement.classList.add('palette-open');
    window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      document.documentElement.classList.remove('palette-open');
      returnFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block: 'nearest'});
  }, [active]);

  const run = useCallback(
    (cmd: PaletteCommand) => {
      const {action} = cmd;
      if (action.kind === 'copy') {
        void navigator.clipboard?.writeText(action.text).then(() => {
          setCopied(cmd.id);
          window.setTimeout(onClose, 900);
        });
        return;
      }
      onClose();
      if (action.kind === 'go') {
        scrollToTarget(action.target);
      } else if (action.kind === 'resume-view') {
        setView('resume');
      } else if (action.kind === 'theme') {
        toggleTheme();
      } else if (action.kind === 'replay') {
        scrollToTarget('#experience');
        window.dispatchEvent(new CustomEvent(REPLAY_EVENT));
      } else if (action.kind === 'link') {
        const a = document.createElement('a');
        a.href = action.href;
        if (action.download) {
          a.download = action.download;
        } else {
          a.target = '_blank';
          a.rel = 'noreferrer';
        }
        a.click();
      }
    },
    [onClose, setView, toggleTheme],
  );

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActive(i => (results.length ? (i + 1) % results.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActive(i => (results.length ? (i - 1 + results.length) % results.length : 0));
      } else if (event.key === 'Enter' && results[active]) {
        event.preventDefault();
        run(results[active]);
      } else if (event.key === 'Tab') {
        // The input is the only focus stop; keep focus inside the dialog.
        event.preventDefault();
      }
    },
    [active, onClose, results, run],
  );

  if (!open) {
    return null;
  }

  let lastGroup = '';
  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div
        aria-label="Command palette"
        aria-modal="true"
        className="palette"
        onKeyDown={onKeyDown}
        onMouseDown={e => e.stopPropagation()}
        role="dialog">
        <div className="palette-input">
          <span aria-hidden="true" className="lab-mono">
            ›
          </span>
          <input
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
            aria-autocomplete="list"
            aria-controls="palette-list"
            aria-expanded="true"
            onChange={e => setQuery(e.target.value)}
            placeholder="Search or run a command…"
            ref={inputRef}
            role="combobox"
            spellCheck={false}
            value={query}
          />
          <kbd className="lab-mono">ESC</kbd>
        </div>
        <ul className="palette-list" id="palette-list" ref={listRef} role="listbox">
          {results.map((cmd, index) => {
            const heading = cmd.group !== lastGroup ? cmd.group : null;
            lastGroup = cmd.group;
            return (
              <li key={cmd.id} role="presentation">
                {heading && (
                  <span aria-hidden="true" className="palette-group lab-mono">
                    {heading}
                  </span>
                )}
                <div
                  aria-selected={index === active}
                  className="palette-item"
                  id={`cmd-${cmd.id}`}
                  onClick={() => run(cmd)}
                  onMouseMove={() => setActive(index)}
                  role="option">
                  <span>{copied === cmd.id ? 'Copied to clipboard ✓' : cmd.label}</span>
                  {cmd.hint && <span className="palette-hint lab-mono">{cmd.hint}</span>}
                </div>
              </li>
            );
          })}
          {!results.length && <li className="palette-empty lab-mono">NO MATCHES. TRY “CASE”, “EMAIL” OR “PDF”.</li>}
        </ul>
        <div className="palette-foot lab-mono">
          <span>↑↓ MOVE</span>
          <span>↵ RUN</span>
          <span>⌘K TOGGLE</span>
        </div>
      </div>
    </div>
  );
});

export default CommandPalette;
