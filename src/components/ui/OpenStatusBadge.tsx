"use client";

import { useEffect, useState } from "react";
import { isOpenNow, getTodayHours } from "@/domain/hours";
import type { Hours } from "@/domain/types";

interface Props {
  hours: Hours;
  showTodayHours?: boolean;
}

export default function OpenStatusBadge({ hours, showTodayHours = false }: Props) {
  const [open, setOpen] = useState<boolean | null>(null);
  const [todayText, setTodayText] = useState("");

  useEffect(() => {
    const now = new Date();
    setOpen(isOpenNow(hours, now));
    setTodayText(getTodayHours(hours, now));

    const id = setInterval(() => {
      const n = new Date();
      setOpen(isOpenNow(hours, n));
      setTodayText(getTodayHours(hours, n));
    }, 60_000);
    return () => clearInterval(id);
  }, [hours]);

  if (open === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 border text-sm font-semibold ${
        open
          ? "bg-green-50 border-green-200 text-green-700"
          : "bg-red-50 border-red-200 text-red-700"
      }`}
      aria-live="polite"
    >
      <span
        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
          open ? "bg-green-500 animate-pulse" : "bg-red-500"
        }`}
        aria-hidden="true"
      />
      <span>
        {open ? "We're Open Now" : "Currently Closed"}
        {showTodayHours && todayText && (
          <span className="opacity-70"> · Today: {todayText}</span>
        )}
      </span>
    </span>
  );
}
