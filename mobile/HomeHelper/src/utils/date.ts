import {
  addDays,
  differenceInCalendarDays,
  format,
  isToday,
  parseISO,
  startOfMonth,
} from 'date-fns';

export const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/** Anything that can reasonably represent a date coming from your API, a Date picker, or JS Date.now(). */
export type DateInput = Date | string | number | null | undefined;

export function toDate(value: DateInput): Date {
  if (!value) {
    return new Date();
  }
  if (value instanceof Date) {
    return value;
  }
  if (typeof value === 'number') {
    return new Date(value);
  }
  return parseISO(value);
}

export function toIso(value: DateInput): string {
  return toDate(value).toISOString();
}

export function formatDay(value: DateInput): string {
  return format(toDate(value), 'd MMM yyyy');
}

export function formatShortDay(value: DateInput): string {
  return format(toDate(value), 'd MMM');
}

export interface Period {
  year: number;
  month: number;
}

export function currentPeriod(): Period {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

export function monthLabel(month: number, year: number): string {
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

export function daysUntil(value: DateInput): number {
  return differenceInCalendarDays(toDate(value), new Date());
}

export interface DueDescriptor {
  key: string;
  params: Record<string, number>;
}

/** Returns a key + params for i18n, so the phrasing stays translatable. */
export function dueDescriptor(value: DateInput): DueDescriptor {
  const days = daysUntil(value);
  if (days < 0) {
    return { key: 'reminders.overdue', params: { days: Math.abs(days) } };
  }
  if (days === 0) {
    return { key: 'reminders.dueToday', params: {} };
  }
  if (days === 1) {
    return { key: 'reminders.dueTomorrow', params: {} };
  }
  return { key: 'reminders.dueIn', params: { days } };
}

export function yearOptions(span: number = 5): number[] {
  const thisYear = new Date().getFullYear();
  return Array.from({ length: span }, (_, i) => thisYear - i);
}

export { addDays, isToday, startOfMonth, format };