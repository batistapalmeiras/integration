// Libs
import { toDateKey } from "bp-kit";

export const SAO_PAULO = { timeZone: "America/Sao_Paulo" } as const;

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
}

export function formatTimestampDate(timestamp: string): string {
  return new Date(timestamp).toLocaleDateString("pt-BR", SAO_PAULO);
}

export function formatTimestamp(timestamp: string): string {
  const moment = new Date(timestamp);
  const date = moment.toLocaleDateString("pt-BR", SAO_PAULO);
  const time = moment.toLocaleTimeString("pt-BR", {
    ...SAO_PAULO,
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${date} ${time}`;
}

export function timestampDateKey(timestamp: string): string {
  return new Date(timestamp).toLocaleDateString("en-CA", SAO_PAULO);
}

export function todayKey(): string {
  return timestampDateKey(new Date().toISOString());
}

export function currentHour(): number {
  const hour = new Intl.DateTimeFormat("en-GB", { ...SAO_PAULO, hour: "numeric", hourCycle: "h23" }).format(new Date());
  return Number(hour);
}

export function monthsBefore(dateKey: string, months: number): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  const target = new Date(Date.UTC(year, month - 1 - months, 1));
  const lastDay = new Date(
    Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0),
  ).getUTCDate();
  target.setUTCDate(Math.min(day, lastDay));
  return target.toISOString().slice(0, 10);
}

export function weekdayLabel(dateKey: string): string {
  const weekday = new Date(`${dateKey}T12:00:00`).toLocaleDateString("pt-BR", {
    weekday: "long",
  });
  return (
    weekday.charAt(0).toUpperCase() + weekday.slice(1).replace("-feira", "")
  );
}

const DAYS_IN_WEEK = 7;

export function weekDateKeys(dateKey: string): string[] {
  const [year, month, day] = dateKey.split("-").map(Number);
  const sunday = Date.UTC(
    year,
    month - 1,
    day - new Date(`${dateKey}T12:00:00`).getDay(),
  );
  return Array.from({ length: DAYS_IN_WEEK }, (_, index) =>
    new Date(sunday + index * 86_400_000).toISOString().slice(0, 10),
  );
}

export function monthName(month: number): string {
  const name = new Date(2000, month - 1, 1).toLocaleDateString("pt-BR", {
    month: "long",
  });
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function shortMonthName(month: number): string {
  return new Date(2000, month - 1, 1)
    .toLocaleDateString("pt-BR", { month: "short" })
    .replace(".", "");
}

export const isFutureDate = (date: Date): boolean =>
  toDateKey(date) > todayKey();
