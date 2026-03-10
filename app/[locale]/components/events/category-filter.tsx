"use client";

import { useTranslations } from "next-intl";
import { EventCategory } from "@/lib/sanity/types";

export type CategoryOrAll = EventCategory | "all";

const CATEGORIES: EventCategory[] = [
  "liturgy",
  "holiday",
  "fasting",
  "youth",
  "education",
  "community",
  "fundraising",
  "other",
];

export default function CategoryFilter({
  active,
  onChange,
}: {
  active: CategoryOrAll;
  onChange: (cat: CategoryOrAll) => void;
}) {
  const t = useTranslations("events");

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange("all")}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
          active === "all"
            ? "bg-indigo-600 text-white"
            : "bg-gray-800 text-gray-300 hover:bg-gray-700"
        }`}
      >
        {t("all")}
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            active === cat
              ? "bg-indigo-600 text-white"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
        >
          {t(`category_${cat}` as Parameters<typeof t>[0])}
        </button>
      ))}
    </div>
  );
}
