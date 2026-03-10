"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CalendarDaysIcon, ListBulletIcon } from "@heroicons/react/20/solid";
import { SanityEvent } from "@/lib/sanity/types";
import CalendarGrid from "./calendar-grid";
import EventList from "./event-list";
import CategoryFilter, { CategoryOrAll } from "./category-filter";

type View = "calendar" | "list";

export default function EventsClientView({
  events,
  initialCategory = "all",
}: {
  events: SanityEvent[];
  initialCategory?: CategoryOrAll;
}) {
  const t = useTranslations("events");
  const [view, setView] = useState<View>("calendar");
  const [activeCategory, setActiveCategory] = useState<CategoryOrAll>(initialCategory);

  const filtered =
    activeCategory === "all"
      ? events
      : events.filter((e) => e.category === activeCategory);

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />

        <div className="flex rounded-lg overflow-hidden border border-gray-700">
          <button
            onClick={() => setView("calendar")}
            aria-label={t("calendar_view")}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors ${
              view === "calendar"
                ? "bg-indigo-600 text-white"
                : "bg-gray-800 text-gray-400 hover:text-white"
            }`}
          >
            <CalendarDaysIcon className="size-4" />
            <span className="hidden sm:inline">{t("calendar_view")}</span>
          </button>
          <button
            onClick={() => setView("list")}
            aria-label={t("list_view")}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors ${
              view === "list"
                ? "bg-indigo-600 text-white"
                : "bg-gray-800 text-gray-400 hover:text-white"
            }`}
          >
            <ListBulletIcon className="size-4" />
            <span className="hidden sm:inline">{t("list_view")}</span>
          </button>
        </div>
      </div>

      {view === "calendar" ? (
        <CalendarGrid events={filtered} />
      ) : (
        <EventList events={filtered} />
      )}
    </div>
  );
}
