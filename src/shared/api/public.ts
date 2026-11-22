import { useEffect, useState } from 'react';

/**
 * Клиент публичного API бэкенда (detsad_b → /public/*).
 * В продакшене — экземпляр бэкенда «Лимпопо» на Vercel (limpopo-ten),
 * он работает с базой «Лимпопо». В dev — прокси vite на локальный detsad_b,
 * где те же данные отдаются на /limpopo/public/* из MONGO_URI_2.
 * Там только безопасные данные: без зарплат, мед. паспортов и документов.
 */
const API_URL = (
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? '/limpopo' : 'https://limpopo-ten.vercel.app')
).replace(/\/$/, '');

export type MealType = 'breakfast' | 'lunch' | 'snack' | 'dinner';
export type Weekday = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface PublicInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  director: string;
  workingHours: { start: string; end: string } | null;
  workingDays: string[];
  coordinates: { latitude: number; longitude: number } | null;
  stats: { staff: number; groups: number; children: number };
}

export interface PublicStaff {
  id: string;
  fullName: string;
  role: string;
  photo: string | null;
  groups: string[];
}

export interface PublicPerson {
  fullName: string;
  photo: string | null;
}

export interface PublicGroup {
  id: string;
  name: string;
  description: string;
  ageRange: string;
  ageGroup: string;
  capacity: number | null;
  childrenCount: number;
  teacher: PublicPerson | null;
  assistant: PublicPerson | null;
}

export interface PublicDish {
  id: string;
  name: string;
  subcategory: string | null;
  yield: number | null;
  calories: number | null;
}

export type Meals = Record<MealType, PublicDish[]>;

export interface PublicDailyMenu {
  date: string;
  meals: Meals | null;
}

export interface PublicWeeklyMenu {
  name: string;
  days: Record<Weekday, Meals>;
}

export interface PublicEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  /** holiday — праздник, dayoff — выходной из-за переноса */
  type: 'holiday' | 'dayoff' | 'event' | 'other';
  /** true — в этот день сад не работает (гос. праздник или перенос) */
  nonWorking?: boolean;
}

// Один запрос на ключ за сессию — страницы переиспользуют ответы
const memo = new Map<string, Promise<unknown>>();

function get<T>(path: string): Promise<T> {
  if (!memo.has(path)) {
    const request = fetch(`${API_URL}/public${path}`, { headers: { Accept: 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<T>;
      })
      .catch((err) => {
        memo.delete(path);
        throw err;
      });
    memo.set(path, request);
  }
  return memo.get(path) as Promise<T>;
}

export const publicApi = {
  info: () => get<PublicInfo>('/info'),
  staff: () => get<PublicStaff[]>('/staff'),
  groups: () => get<PublicGroup[]>('/groups'),
  menu: (date?: string) => get<PublicDailyMenu>(date ? `/menu?date=${date}` : '/menu'),
  weeklyMenu: () => get<PublicWeeklyMenu | null>('/menu/week'),
  events: () => get<PublicEvent[]>('/events'),
};

export interface Loadable<T> {
  data: T | undefined;
  loading: boolean;
  error: boolean;
}

/** Загружает данные публичного API; при ошибке страница показывает запасной контент */
export function usePublic<T>(load: () => Promise<T>, deps: unknown[] = []): Loadable<T> {
  const [state, setState] = useState<Loadable<T>>({ data: undefined, loading: true, error: false });

  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: false }));
    load()
      .then((data) => alive && setState({ data, loading: false, error: false }))
      .catch(() => alive && setState({ data: undefined, loading: false, error: true }));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
