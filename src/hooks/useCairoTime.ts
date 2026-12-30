import { useEffect, useState } from 'react';

interface CairoTimeState {
  timeString: string;
  offsetLabel: string;
  tzShort: string;
}

function computeCairoTime(): CairoTimeState {
  const now = new Date();
  const timeString = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  // Determine exact hour difference between Cairo and visitor's local timezone
  const cairoLocal = new Date(
    now.toLocaleString('en-US', { timeZone: 'Africa/Cairo' })
  );
  const viewerLocal = new Date(now.toLocaleString('en-US'));
  const diffHours = Math.round(
    (cairoLocal.getTime() - viewerLocal.getTime()) / (1000 * 60 * 60)
  );

  let offsetLabel = 'Same timezone';
  if (diffHours > 0) {
    offsetLabel = `${diffHours}h ahead of you`;
  } else if (diffHours < 0) {
    offsetLabel = `${Math.abs(diffHours)}h behind you`;
  }

  return {
    timeString,
    offsetLabel,
    tzShort: 'EET',
  };
}

export function useCairoTime(): CairoTimeState {
  const [state, setState] = useState<CairoTimeState>(() => computeCairoTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setState(computeCairoTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return state;
}
