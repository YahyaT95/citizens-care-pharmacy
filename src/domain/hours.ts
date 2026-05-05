import type { DayOfWeek, Hours, TimeString } from "./types";

const DAY_ORDER: DayOfWeek[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const DAY_LABELS: Record<DayOfWeek, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

// Returns the JS day-of-week index (0=Sun) as our DayOfWeek key.
function toDayOfWeek(date: Date): DayOfWeek {
  const jsDay = date.getDay(); // 0=Sun, 1=Mon, ...
  const order: DayOfWeek[] = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  return order[jsDay];
}

function toMinutes(time: TimeString): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function isOpenNow(hours: Hours, at: Date): boolean {
  const day = toDayOfWeek(at);
  const entry = hours.regular[day];
  if (!entry || entry === "closed") return false;

  const nowMinutes = at.getHours() * 60 + at.getMinutes();
  return nowMinutes >= toMinutes(entry.open) && nowMinutes < toMinutes(entry.close);
}

export function formatTime(time: TimeString): string {
  const [hStr, mStr] = time.split(":");
  const h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  const period = h < 12 ? "AM" : "PM";
  const displayHour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  const displayMin = m === 0 ? "00" : String(m).padStart(2, "0");
  return `${displayHour}:${displayMin} ${period}`;
}

export interface FormattedDay {
  day: string;
  hours: string;
}

export function formatHours(hours: Hours): FormattedDay[] {
  return DAY_ORDER.map((day) => {
    const entry = hours.regular[day];
    if (!entry || entry === "closed") {
      return { day: DAY_LABELS[day], hours: "Closed" };
    }
    return {
      day: DAY_LABELS[day],
      hours: `${formatTime(entry.open)} – ${formatTime(entry.close)}`,
    };
  });
}

export function getTodayHours(hours: Hours, at: Date): string {
  const day = toDayOfWeek(at);
  const entry = hours.regular[day];
  if (!entry || entry === "closed") return "Closed today";
  return `${formatTime(entry.open)} – ${formatTime(entry.close)}`;
}
