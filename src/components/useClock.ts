import { useEffect, useState } from 'react';

const at = (timeZone: string) =>
  new Date().toLocaleString('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

// Pacific and Eastern wall-clock time for the top bar, ticking every second.
// Empty until mounted so the static HTML never bakes in a build-time clock.
export default function useClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const fmt = () => `${at('America/Los_Angeles')} pt · ${at('America/New_York')} et`;
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
