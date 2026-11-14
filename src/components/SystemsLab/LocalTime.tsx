import {memo, useEffect, useState} from 'react';

const format = () =>
  new Intl.DateTimeFormat('en-GB', {hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Addis_Ababa'}).format(
    new Date(),
  );

// Live Addis Ababa time so remote teams can see working-hour overlap at a glance.
// Rendered client-side only to avoid a server/client hydration mismatch.
const LocalTime = memo(() => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(format());
    const timer = window.setInterval(() => setTime(format()), 15_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="lab-local-time">
      ADDIS ABABA{time && <strong> {time}</strong>} <span className="lab-muted">EAT / UTC+3</span>
    </span>
  );
});

export default LocalTime;
