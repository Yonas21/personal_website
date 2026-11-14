import {memo, useCallback, useState} from 'react';

import {PERSON_EMAIL} from '../../data/site';

// One-click copy, for people who don't use a mail client in the browser.
const CopyEmail = memo(() => {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(() => {
    void navigator.clipboard?.writeText(PERSON_EMAIL).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  }, []);

  return (
    <button className="copy-email lab-mono" onClick={copy} type="button">
      <span aria-live="polite">{copied ? 'COPIED ✓' : 'COPY EMAIL'}</span>
    </button>
  );
});

export default CopyEmail;
