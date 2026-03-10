"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { format, parseISO } from "date-fns";
import { Link } from "@/i18n/navigation";
import { SanityEvent, EventCategory, FastingLevel } from "@/lib/sanity/types";
import { MapPinIcon, ClockIcon } from "@heroicons/react/20/solid";

const PAGE_SIZE = 25;

const categoryColor: Record<EventCategory, string> = {
  liturgy: "bg-indigo-600/20 text-indigo-300",
  holiday: "bg-purple-600/20 text-purple-300",
  fasting: "bg-red-600/20 text-red-300",
  youth: "bg-green-600/20 text-green-300",
  education: "bg-blue-600/20 text-blue-300",
  community: "bg-teal-600/20 text-teal-300",
  fundraising: "bg-yellow-600/20 text-yellow-300",
  other: "bg-gray-600/20 text-gray-300",
};

const fastingBadgeColor: Record<FastingLevel, string> = {
  none: "",
  partial: "bg-amber-500/20 text-amber-300",
  full: "bg-red-500/20 text-red-300",
};

export default function EventList({ events }: { events: SanityEvent[] }) {
  const t = useTranslations("events");
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(events.length / PAGE_SIZE);
  const pageEvents = events.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  // Group by date
  const grouped: Record<string, SanityEvent[]> = {};
  for (const event of pageEvents) {
    const key = format(parseISO(event.start_date), "yyyy-MM-dd");
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(event);
  }

  if (events.length === 0) {
    return (
      <div className="text-center text-gray-400 py-16">{t("no_events")}</div>
    );
  }

  return (
    <div>
      <div className="space-y-8">
        {Object.entries(grouped).map(([dateKey, dayEvents]) => (
          <div key={dateKey}>
            <h3 className="text-sm font-semibold text-gray-400 border-b border-gray-700 pb-2 mb-4">
              {format(new Date(dateKey + "T12:00:00"), "EEEE, MMMM d, yyyy")}
            </h3>
            <div className="space-y-3">
              {dayEvents.map((event) => (
                <Link
                  key={event._id}
                  href={`/events/${event.slug.current}`}
                  className="block bg-gray-800 rounded-lg p-4 ring-1 ring-transparent hover:ring-indigo-500 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-white truncate">
                        {event.title.en}
                      </p>
                      {event.title.am && (
                        <p className="text-sm text-gray-400 truncate">
                          {event.title.am}
                        </p>
                      )}
                      <div className="mt-1.5 flex flex-wrap items-center gap-3">
                        {event.all_day ? (
                          <span className="text-xs text-gray-400">
                            {t("all_day")}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-xs text-gray-400">
                            <ClockIcon className="size-3.5" />
                            {format(parseISO(event.start_date), "h:mm a")}
                          </span>
                        )}
                        {event.location && (
                          <span className="flex items-center gap-1 text-xs text-gray-400">
                            <MapPinIcon className="size-3.5" />
                            {event.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColor[event.category]}`}
                      >
                        {t(`category_${event.category}` as Parameters<typeof t>[0])}
                      </span>
                      {event.fasting_level && event.fasting_level !== "none" && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${fastingBadgeColor[event.fasting_level]}`}
                        >
                          {t(`fasting_${event.fasting_level}` as Parameters<typeof t>[0])}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 rounded-md disabled:opacity-40 hover:bg-gray-700"
          >
            {t("prev_page")}
          </button>
          <span className="text-sm text-gray-400">
            {t("page", { current: page + 1, total: totalPages })}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 rounded-md disabled:opacity-40 hover:bg-gray-700"
          >
            {t("next_page")}
          </button>
        </div>
      )}
    </div>
  );
}
