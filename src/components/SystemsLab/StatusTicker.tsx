import {memo} from 'react';

const items = [
  'Boring deploys',
  'Honest numbers',
  'Idempotent migrations',
  'Reading the logs first',
  'Fixes that hold',
  'Mentoring juniors',
  'Every payment state handled',
  'Writing it down afterwards',
];

// Control-room status feed. The list is rendered twice so the loop is seamless;
// the copy is hidden from screen readers so it is only announced once.
const StatusTicker = memo(() => (
  <div aria-label="Things I care about" className="status-ticker" role="region">
    <span className="ticker-label lab-mono">
      <i className="lab-status-dot is-live" />
      STATUS FEED
    </span>
    <div className="ticker-window">
      <div className="ticker-track lab-mono">
        {[0, 1].map(copy => (
          <ul aria-hidden={copy === 1 ? 'true' : undefined} key={copy}>
            {items.map(item => (
              <li key={item}>
                <span aria-hidden="true">✓</span> {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </div>
));

export default StatusTicker;
