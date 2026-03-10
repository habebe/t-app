import { getTranslations } from "next-intl/server";
import { sanityClient } from "@/lib/sanity/client";
import { allEventsQuery } from "@/lib/sanity/queries";
import { SanityEvent } from "@/lib/sanity/types";
import EventsClientView from "@/app/[locale]/components/events/events-client-view";

import { CategoryOrAll } from "@/app/[locale]/components/events/category-filter";

const VALID_CATEGORIES: CategoryOrAll[] = [
  "all", "liturgy", "holiday", "fasting", "youth",
  "education", "community", "fundraising", "other",
];

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const t = await getTranslations("events");
  const events: SanityEvent[] = await sanityClient.fetch(allEventsQuery);
  const { category } = await searchParams;
  const initialCategory: CategoryOrAll =
    category && VALID_CATEGORIES.includes(category as CategoryOrAll)
      ? (category as CategoryOrAll)
      : "all";

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold text-white mb-8">{t("title")}</h1>
        <EventsClientView events={events} initialCategory={initialCategory} />
      </div>
    </div>
  );
}
