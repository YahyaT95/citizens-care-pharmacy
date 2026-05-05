import { describe, it, expect } from "vitest";
import { isOpenNow, formatHours, formatTime } from "@/domain/hours";
import type { Hours } from "@/domain/types";

const weekdayHours: Hours = {
  regular: {
    monday:    { open: "09:00", close: "18:00" },
    tuesday:   { open: "09:00", close: "18:00" },
    wednesday: { open: "09:00", close: "18:00" },
    thursday:  { open: "09:00", close: "18:00" },
    friday:    { open: "09:00", close: "18:00" },
    saturday:  { open: "10:00", close: "15:00" },
    sunday:    "closed",
  },
};

function makeDate(day: string, time: string): Date {
  return new Date(`2026-04-${day}T${time}:00`);
}

// 2026-04-20 is a Monday, 2026-04-25 is a Saturday, 2026-04-26 is a Sunday

describe("isOpenNow", () => {
  it("returns true during open hours on a weekday", () => {
    const monday14h = makeDate("20", "14:00");
    expect(isOpenNow(weekdayHours, monday14h)).toBe(true);
  });

  it("returns false before opening on a weekday", () => {
    const monday8h = makeDate("20", "08:30");
    expect(isOpenNow(weekdayHours, monday8h)).toBe(false);
  });

  it("returns false after closing on a weekday", () => {
    const monday19h = makeDate("20", "19:00");
    expect(isOpenNow(weekdayHours, monday19h)).toBe(false);
  });

  it("returns false exactly at closing time", () => {
    const mondayClose = makeDate("20", "18:00");
    expect(isOpenNow(weekdayHours, mondayClose)).toBe(false);
  });

  it("returns true exactly at opening time", () => {
    const mondayOpen = makeDate("20", "09:00");
    expect(isOpenNow(weekdayHours, mondayOpen)).toBe(true);
  });

  it("returns true on Saturday within hours", () => {
    const saturday12h = makeDate("25", "12:00");
    expect(isOpenNow(weekdayHours, saturday12h)).toBe(true);
  });

  it("returns false on Sunday (closed)", () => {
    const sunday12h = makeDate("26", "12:00");
    expect(isOpenNow(weekdayHours, sunday12h)).toBe(false);
  });

  it("returns false on a day not listed in regular hours", () => {
    const noSundayHours: Hours = { regular: { monday: { open: "09:00", close: "17:00" } } };
    const sunday = makeDate("26", "12:00");
    expect(isOpenNow(noSundayHours, sunday)).toBe(false);
  });
});

describe("formatTime", () => {
  it('formats "09:00" as "9:00 AM"', () => {
    expect(formatTime("09:00")).toBe("9:00 AM");
  });

  it('formats "18:00" as "6:00 PM"', () => {
    expect(formatTime("18:00")).toBe("6:00 PM");
  });

  it('formats "12:00" as "12:00 PM"', () => {
    expect(formatTime("12:00")).toBe("12:00 PM");
  });

  it('formats "00:00" as "12:00 AM"', () => {
    expect(formatTime("00:00")).toBe("12:00 AM");
  });
});

describe("formatHours", () => {
  it("returns an array of day-label + hours-string pairs", () => {
    const formatted = formatHours(weekdayHours);
    const monday = formatted.find((r) => r.day === "Monday");
    expect(monday).toBeDefined();
    expect(monday?.hours).toBe("9:00 AM – 6:00 PM");
  });

  it('marks closed days as "Closed"', () => {
    const formatted = formatHours(weekdayHours);
    const sunday = formatted.find((r) => r.day === "Sunday");
    expect(sunday?.hours).toBe("Closed");
  });

  it("returns entries in Monday-first order", () => {
    const formatted = formatHours(weekdayHours);
    expect(formatted[0].day).toBe("Monday");
    expect(formatted[6].day).toBe("Sunday");
  });
});
