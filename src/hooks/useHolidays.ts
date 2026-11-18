import { useMemo } from 'react';
import { publicApi, PublicEvent, usePublic } from '../shared/api/public';
import { dateKeyInKindergarten, todayInKindergarten } from '../shared/utils/time';

export interface HolidayInfo {
  /** Сегодня сад не работает из-за праздника/переноса */
  today: (PublicEvent & { dateKey: string }) | null;
  /** Ближайший праздник (не перенос), начиная с сегодняшнего дня */
  next: (PublicEvent & { dateKey: string }) | null;
}

/** Праздники из производственного календаря (приходят в /public/events) */
export function useHolidays(): HolidayInfo {
  const { data } = usePublic(publicApi.events);

  return useMemo(() => {
    const today = todayInKindergarten();
    const withKeys = (data || []).map((e) => ({ ...e, dateKey: dateKeyInKindergarten(e.date) }));
    const todayOff = withKeys.find((e) => e.dateKey === today && e.nonWorking) || null;
    const next =
      withKeys
        .filter((e) => e.type === 'holiday' && e.dateKey >= today)
        .sort((a, b) => a.dateKey.localeCompare(b.dateKey))[0] || null;
    return { today: todayOff, next };
  }, [data]);
}
