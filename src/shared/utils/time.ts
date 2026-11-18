import { dailyRoutine, RoutineItem } from '../../content/site';

const TIMEZONE = 'Asia/Almaty';

/** Текущее время детского сада (Алматы) в минутах от полуночи и день недели (0 = вс) */
export const nowInKindergarten = () => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value || '0';
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { minutes: Number(get('hour')) * 60 + Number(get('minute')), weekday };
};

/** Сегодняшняя дата в Алматы: YYYY-MM-DD */
export const todayInKindergarten = () => new Date().toLocaleDateString('sv-SE', { timeZone: TIMEZONE });

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export interface RoutineNow {
  item: RoutineItem | null;
  index: number;
  /** 0..1 — сколько прошло от текущего пункта */
  progress: number;
  status: 'before' | 'during' | 'after' | 'weekend' | 'holiday';
}

export const routineNow = (minutes: number, weekday: number, holiday = false): RoutineNow => {
  if (holiday) return { item: null, index: -1, progress: 0, status: 'holiday' };
  if (weekday === 0 || weekday === 6) return { item: null, index: -1, progress: 0, status: 'weekend' };
  const first = toMinutes(dailyRoutine[0].start);
  const last = toMinutes(dailyRoutine[dailyRoutine.length - 1].end);
  if (minutes < first) return { item: null, index: -1, progress: 0, status: 'before' };
  if (minutes >= last) return { item: null, index: dailyRoutine.length, progress: 1, status: 'after' };
  const index = dailyRoutine.findIndex((r) => minutes >= toMinutes(r.start) && minutes < toMinutes(r.end));
  const item = dailyRoutine[index];
  const progress = (minutes - toMinutes(item.start)) / (toMinutes(item.end) - toMinutes(item.start));
  return { item, index, progress, status: 'during' };
};

/** ISO-время → календарная дата в Алматы (YYYY-MM-DD) */
export const dateKeyInKindergarten = (iso: string) => new Date(iso).toLocaleDateString('sv-SE', { timeZone: TIMEZONE });

/** Сколько дней от сегодня до даты YYYY-MM-DD */
export const daysUntil = (dateKey: string) =>
  Math.round((Date.parse(`${dateKey}T00:00:00Z`) - Date.parse(`${todayInKindergarten()}T00:00:00Z`)) / 86_400_000);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TIMEZONE });
