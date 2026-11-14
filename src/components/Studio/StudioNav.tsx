import {
  BriefcaseIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  Squares2X2Icon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/solid';
import {memo, useCallback, useEffect, useState} from 'react';

import CommandPalette from '../SystemsLab/CommandPalette';
import ThemeToggle from '../ThemeToggle';

const links = [
  {href: '#experience', label: 'Experience', Icon: BriefcaseIcon},
  {href: '#work', label: 'Work', Icon: Squares2X2Icon},
  {href: '#method', label: 'How I work', Icon: WrenchScrewdriverIcon},
  {href: '#contact', label: 'Contact', Icon: ChatBubbleLeftRightIcon},
];

const StudioNav = memo(() => {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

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

  return (
    <>
      <header className="s-nav">
        <div className="s-wrap s-nav-row">
          <a aria-label="Yonas Alem, home" className="s-logo" href="#top">
            <span aria-hidden="true" className="s-logo-mark">
              YA
            </span>
            <span>
              Yonas<span className="s-dot">.</span>
            </span>
          </a>
          <nav aria-label="Primary" className="s-nav-pill">
            {links.map(({href, label, Icon}) => (
              <a href={href} key={href}>
                <Icon aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>
          <div className="s-nav-actions">
            <button
              aria-label="Search the site (⌘K)"
              className="s-icon-btn is-ink"
              onClick={() => setOpen(true)}
              type="button">
              <MagnifyingGlassIcon aria-hidden="true" />
            </button>
            <a
              className="s-pill-btn"
              download="Yonas_Alem_Senior_Software_Engineer_Resume.pdf"
              href="/assets/resume.pdf">
              <DocumentTextIcon aria-hidden="true" />
              Résumé
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <CommandPalette onClose={close} open={open} />
    </>
  );
});

export default StudioNav;
