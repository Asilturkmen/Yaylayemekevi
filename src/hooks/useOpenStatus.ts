import { useEffect, useState } from 'react';
import { site } from '../config/site';
import { getOpenStatus, type OpenStatus } from '../lib/hours';

/**
 * Isletmenin su anki acik/kapali durumu. Dakikada bir yenilenir, boylece
 * sayfa uzun sure acik kalsa da gosterge dogru kalir.
 *
 * Ilk cizimde null: hazir HTML build aninda uretilir, ziyaretcinin saatini bilemez.
 */
export const useOpenStatus = (): OpenStatus | null => {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(site.hours));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
};
