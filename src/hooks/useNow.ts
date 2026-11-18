import { useEffect, useState } from 'react';
import { nowInKindergarten } from '../shared/utils/time';

/** Время детского сада, обновляется раз в 30 секунд */
export function useNow() {
  const [now, setNow] = useState(nowInKindergarten);
  useEffect(() => {
    const t = window.setInterval(() => setNow(nowInKindergarten()), 30_000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}
