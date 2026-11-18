import React, { createContext, useContext, useMemo } from 'react';
import { publicApi, usePublic } from '../shared/api/public';
import { fallbackInfo } from '../content/site';

export interface SiteInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  director: string;
  workingHours: { start: string; end: string };
  /** null — точных координат нет, карта ищет по адресу */
  coordinates: { latitude: number; longitude: number } | null;
  stats: { staff: number; groups: number; children: number } | null;
  loaded: boolean;
}

const initial: SiteInfo = { ...fallbackInfo, stats: null, loaded: false };

const SiteInfoContext = createContext<SiteInfo>(initial);

export const useSiteInfo = () => useContext(SiteInfoContext);

/** Сведения о детском саде из публичного API с запасными значениями */
export function SiteInfoProvider({ children }: { children: React.ReactNode }) {
  const { data, loading } = usePublic(publicApi.info);

  const value = useMemo<SiteInfo>(
    () =>
      data
        ? {
            // Название и часы для родителей берём из контента сайта: в базе
            // название в другом написании, а часы — рабочее время сотрудников
            name: fallbackInfo.name,
            address: data.address || fallbackInfo.address,
            phone: data.phone || fallbackInfo.phone,
            email: data.email || fallbackInfo.email,
            director: data.director || fallbackInfo.director,
            workingHours: fallbackInfo.workingHours,
            coordinates: data.coordinates || fallbackInfo.coordinates,
            stats: data.stats,
            loaded: true,
          }
        : { ...initial, loaded: !loading },
    [data, loading],
  );

  return <SiteInfoContext.Provider value={value}>{children}</SiteInfoContext.Provider>;
}

/** «+7 777 123 45 67» → «+77771234567» для tel: и WhatsApp */
export const phoneHref = (phone: string) => phone.replace(/[^\d+]/g, '');
