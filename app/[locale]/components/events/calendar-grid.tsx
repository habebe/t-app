"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  format,
  addMonths,
  subMonths,
  isSameDay,
  isToday,
  parseISO,
} from "date-fns";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { Link } from "@/i18n/navigation";
import { SanityEvent, EventCategory, FastingLevel } from "@/lib/sanity/types";

const categoryColor: Record<EventCategory, string> = {
  liturgy: "bg-indigo-600",
  holiday: "bg-purple-600",
  fasting: "bg-red-600",
  youth: "bg-green-600",
  education: "bg-blue-600",
  community: "bg-teal-600",
  fundraising: "bg-yellow-500",
  other: "bg-gray-600",
};

const fastingBorderColor: Record<FastingLevel, string> = {
  none: "",
  partial: "border-l-2 border-amber-400",
  full: "border-l-2 border-red-500",
};

const DAY_LABELS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;

export default function CalendarGrid({ events }: { events: SanityEvent[] }) {
  const t = useTranslations("events");
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDayOfWeek = getDay(monthStart);

  function getEventsForDay(day: Date) {
    return events.filter((e) => isSameDay(parseISO(e.start_date), day));
  }

  function getDayFastingLevel(day: Date): FastingLevel {
    const dayEvents = getEventsForDay(day);
    if (dayEvents.some((e) => e.fasting_level === "full")) return "full";
    if (dayEvents.some((e) => e.fasting_level === "partial")) return "partial";
    return "none";
  }

  const totalCells = startDayOfWeek + days.length;
  const trailingCells = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);

  return (
    <div>
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
          aria-label={t("prev_month")}
          className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800"
        >
          <ChevronLeftIcon className="size-5" />
        </button>
        <h2 className="text-lg font-semibold text-white">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <button
          onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
          aria-label={t("next_month")}
          className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800"
        >
          <ChevronRightIcon className="size-5" />
        </button>
      </div>

      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-medium text-gray-400 py-2"
          >
            {t(d)}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-px bg-gray-700 border border-gray-700 rounded-lg overflow-hidden">
        {/* Leading empty cells */}
        {Array.from({ length: startDayOfWeek }).map((_, i) => (
          <div
            key={`empty-start-${i}`}
            className="bg-gray-900 min-h-[80px] sm:min-h-[100px]"
          />
        ))}

        {/* Day cells */}
        {days.map((day) => {
          const dayEvents = getEventsForDay(day);
          const fastingLevel = getDayFastingLevel(day);
          const today = isToday(day);

          return (
            <div
              key={day.toISOString()}
              className={`bg-gray-900 min-h-[80px] sm:min-h-[100px] p-1 sm:p-2 ${fastingBorderColor[fastingLevel]}`}
            >
              <span
                className={`text-xs sm:text-sm font-medium inline-flex items-center justify-center size-6 rounded-full ${
                  today ? "bg-indigo-600 text-white" : "text-gray-300"
                }`}
              >
                {format(day, "d")}
              </span>

              <div className="mt-1 space-y-0.5">
                {dayEvents.slice(0, 3).map((event) => (
                  <Link
                    key={event._id}
                    href={`/events/${event.slug.current}`}
                    className={`block truncate text-xs px-1 py-0.5 rounded text-white ${
                      categoryColor[event.category] ?? "bg-gray-600"
                    }`}
                  >
                    {event.title.en}
                  </Link>
                ))}
                {dayEvents.length > 3 && (
                  <span className="text-xs text-gray-400 px-1">
                    {t("more", { count: dayEvents.length - 3 })}
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* Trailing empty cells */}
        {Array.from({ length: trailingCells }).map((_, i) => (
          <div
            key={`empty-end-${i}`}
            className="bg-gray-900 min-h-[80px] sm:min-h-[100px]"
          />
        ))}
      </div>
    </div>
  );
}
