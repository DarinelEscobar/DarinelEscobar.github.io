import type { ProjectData } from "@/content/portfolio/types";

type Precision = "compact" | "month" | "day";

const formatters = new Map<string, Intl.DateTimeFormat>();

export function formatDate(value: string, locale: string, precision: Precision) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return "";


  const key = locale + precision;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      timeZone: "UTC",
      year: "numeric",
      month: precision === "compact" ? "short" : "long",
      day: precision === "day" ? "numeric" : undefined,
    });
    formatters.set(key, formatter);
  }

  const label = formatter.format(date);
  return label.charAt(0).toLocaleUpperCase(locale) + label.slice(1);
}

export function formatPeriod(
  { start_date: start, end_date: end }: Pick<ProjectData, "start_date" | "end_date">,
  locale: string,
  precision: Precision = "compact"
): string {
  if (!start || !end || end < start) return "";
  const from = formatDate(start, locale, precision);
  const to = formatDate(end, locale, precision);
  if (!from || !to) return "";
  return from === to ? from : from + " – " + to;
}
