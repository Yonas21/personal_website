import {memo, useCallback, useEffect, useState} from 'react';

import ThemeToggle from '../ThemeToggle';
import CommandPalette from './CommandPalette';

const LabHeader = memo(() => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen(open => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // The palette sits beside the header: the header's backdrop-filter would trap a fixed overlay inside it.
  return (
    <>
      <header className="lab-header">
        <div className="lab-container lab-nav">
          <a aria-label="Yonas Alem, home" className="lab-wordmark" href="#hero">
            YA<span>↗</span>
          </a>
          <span className="lab-header-label">YONAS ALEM / SYSTEMS LAB</span>
          <nav aria-label="Primary">
            <a className="nav-optional" href="#portfolio">
              Work <span>01</span>
            </a>
            <a className="nav-optional" href="#projects">
              Built <span>02</span>
            </a>
            <a className="nav-optional" href="#about">
              Engineer <span>03</span>
            </a>
            <a className="nav-cta" href="#contact">
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
          </nav>
          <button
            aria-haspopup="dialog"
            aria-label="Open command palette"
            className="palette-trigger lab-mono"
            onClick={() => setPaletteOpen(true)}
            type="button">
            <span className="trigger-desktop">⌘K</span>
            <span className="trigger-mobile">MENU</span>
          </button>
          <ThemeToggle />
        </div>
      </header>
      <CommandPalette onClose={closePalette} open={paletteOpen} />
    </>
  );
});

export default LabHeader;
