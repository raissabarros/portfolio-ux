import { timelineEntries, type TimelineEntry, type TimelineKind } from "@/data/timeline";

export type TimelineFilter = "all" | TimelineKind;

/**
 * `YYYY-MM` strings are anchored to UTC so a viewer's timezone can never shift
 * an entry into the neighbouring month.
 */
function parseMonth(value: string): Date {
  const [year, month] = value.split("-").map(Number);
  return new Date(Date.UTC(year, (month ?? 1) - 1, 1));
}

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatMonthYear(value: string): string {
  return monthYear.format(parseMonth(value));
}

export function getYear(value: string): number {
  return parseMonth(value).getUTCFullYear();
}

/** Whole months elapsed between two `YYYY-MM` points, end-exclusive. */
function monthsBetween(start: string, end: string | null): number {
  const from = parseMonth(start);
  const to = end ? parseMonth(end) : new Date();
  return (
    (to.getUTCFullYear() - from.getUTCFullYear()) * 12 +
    (to.getUTCMonth() - from.getUTCMonth())
  );
}

/** "2 yr 5 mo" / "8 mo" / "3 yr". Inclusive of the starting month. */
export function formatDuration(start: string, end: string | null): string {
  const total = Math.max(1, monthsBetween(start, end) + 1);
  const years = Math.floor(total / 12);
  const months = total % 12;

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} yr`);
  if (months > 0) parts.push(`${months} mo`);
  return parts.join(" ");
}

/**
 * Experiences read as a range; certifications are a single moment, so they get
 * an "Issued" label instead of a misleading open-ended range.
 */
export function formatPeriod(entry: TimelineEntry): string {
  if (entry.kind === "certification") {
    return `Issued ${formatMonthYear(entry.start)}`;
  }
  const end = entry.end ? formatMonthYear(entry.end) : "Present";
  return `${formatMonthYear(entry.start)} — ${end}`;
}

export function isOngoing(entry: TimelineEntry): boolean {
  return entry.kind === "experience" && entry.end === null;
}

/** Newest first, which is how a reader scans a CV. */
export function getTimelineEntries(filter: TimelineFilter = "all"): TimelineEntry[] {
  return timelineEntries
    .filter((entry) => filter === "all" || entry.kind === filter)
    .sort((a, b) => parseMonth(b.start).getTime() - parseMonth(a.start).getTime());
}

export function countByKind(kind: TimelineKind): number {
  return timelineEntries.filter((entry) => entry.kind === kind).length;
}

/** Total years of professional experience, spanning the earliest role to today. */
export function totalExperienceYears(): number {
  const experiences = timelineEntries.filter((entry) => entry.kind === "experience");
  if (experiences.length === 0) return 0;

  const earliest = experiences.reduce(
    (min, entry) => (parseMonth(entry.start) < parseMonth(min.start) ? entry : min),
    experiences[0],
  );
  return Math.floor((monthsBetween(earliest.start, null) + 1) / 12);
}

/** Initials for the monogram badge, so no logo assets are required. */
export function monogram(org: string): string {
  return org
    .replace(/\b(via|and|the|of|for)\b/gi, " ")
    .split(/[\s—-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}
