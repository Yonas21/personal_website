import {memo} from 'react';

import {strapline} from '../../data/studio';

// Looping strip of values. Rendered twice for a seamless loop; the copy is hidden from screen readers.
const WordStrip = memo(() => (
  <div aria-label="Things I care about" className="s-strip" role="region">
    <div className="s-strip-track">
      {[0, 1].map(copy => (
        <ul aria-hidden={copy === 1 ? 'true' : undefined} key={copy}>
          {strapline.map(word => (
            <li key={word}>
              {word}
              <span aria-hidden="true">✦</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
));

export default WordStrip;
