import { getTranslations } from "next-intl/server";
import { format, parseISO } from "date-fns";
import { Link } from "@/i18n/navigation";
import { sanityClient } from "@/lib/sanity/client";
import { upcomingEventsQuery } from "@/lib/sanity/queries";
import { SanityEvent, EventCategory } from "@/lib/sanity/types";
import { CalendarDaysIcon } from "@heroicons/react/20/solid";

const categoryDot: Record<EventCategory, string> = {
  liturgy: "bg-indigo-500",
  holiday: "bg-purple-500",
  fasting: "bg-red-500",
  youth: "bg-green-500",
  education: "bg-blue-500",
  community: "bg-teal-500",
  fundraising: "bg-yellow-500",
  other: "bg-gray-500",
};

export default async function UpcomingWidget() {
  const t = await getTranslations("events");
  const now = new Date().toISOString();
  const events: SanityEvent[] = await sanityClient.fetch(upcomingEventsQuery, {
    now,
  });

  return (
    <div className="bg-gray-800 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <CalendarDaysIcon className="size-5 text-indigo-400" />
        <h2 className="text-lg font-semibold text-white">{t("upcoming")}</h2>
      </div>

      {events.length === 0 ? (
        <p className="text-gray-400 text-sm">{t("no_events")}</p>
      ) : (
        <ul className="space-y-3">
          {events.map((event) => {
            const start = parseISO(event.start_date);
            return (
              <li key={event._id}>
                <Link
                  href={`/events/${event.slug.current}`}
                  className="flex items-start gap-3 group"
                >
                  <span
                    className={`mt-1.5 size-2 rounded-full shrink-0 ${categoryDot[event.category]}`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white group-hover:text-indigo-400 truncate">
                      {event.title.en}
                    </p>
                    <p className="text-xs text-gray-400">
                      {event.all_day
                        ? format(start, "MMM d")
                        : format(start, "MMM d · h:mm a")}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-4 pt-4 border-t border-gray-700">
        <Link
          href="/events"
          className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
        >
          {t("view_all")} →
        </Link>
      </div>
    </div>
  );
}
