import {RefObject, useEffect} from 'react';

/**
 * Fades `[data-reveal]` descendants in as they scroll into view.
 * Content stays fully visible without JS: hiding only starts once `reveal-ready` is set here.
 * Pass `key` when the content under `root` is swapped out, so the new elements get observed too.
 */
export const useReveal = (root: RefObject<HTMLElement>, key?: string): void => {
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const targets = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }),
      {rootMargin: '0px 0px -8% 0px', threshold: 0.08},
    );

    // Anything already on screen shows immediately, so nothing above the fold flickers.
    targets.forEach(target => {
      if (target.getBoundingClientRect().top < window.innerHeight) {
        target.classList.add('is-in');
      } else {
        observer.observe(target);
      }
    });
    el.classList.add('reveal-ready');

    return () => observer.disconnect();
  }, [root, key]);
};
