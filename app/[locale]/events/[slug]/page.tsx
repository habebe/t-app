import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { format, parseISO } from "date-fns";
import { sanityClient } from "@/lib/sanity/client";
import { eventBySlugQuery } from "@/lib/sanity/queries";
import {
  SanityEvent,
  PortableTextBlock,
  FastingLevel,
  EventCategory,
} from "@/lib/sanity/types";
import { Link } from "@/i18n/navigation";
import {
  MapPinIcon,
  ClockIcon,
  ChevronRightIcon,
} from "@heroicons/react/20/solid";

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

function SimpleBlockContent({ blocks }: { blocks: PortableTextBlock[] }) {
  return (
    <div className="space-y-4 text-gray-300 leading-relaxed">
      {blocks.map((block, i) => {
        if (block._type !== "block") return null;
        const text = block.children?.map((c) => c.text).join("") ?? "";
        if (!text) return null;
        if (block.style === "h2") {
          return (
            <h2 key={i} className="text-xl font-semibold text-white mt-6">
              {text}
            </h2>
          );
        }
        if (block.style === "h3") {
          return (
            <h3 key={i} className="text-lg font-semibold text-white mt-4">
              {text}
            </h3>
          );
        }
        return (
          <p key={i} className="text-base text-gray-300">
            {text}
          </p>
        );
      })}
    </div>
  );
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const t = await getTranslations("events");

  const event: SanityEvent | null = await sanityClient.fetch(
    eventBySlugQuery,
    { slug }
  );

  if (!event) notFound();

  const startDate = parseISO(event.start_date);
  const endDate = event.end_date ? parseISO(event.end_date) : null;

  const googleCalendarUrl = (() => {
    const title = encodeURIComponent(event.title.en);
    const start = event.start_date.replace(/[-:.]/g, "").slice(0, 15) + "Z";
    const end = event.end_date
      ? event.end_date.replace(/[-:.]/g, "").slice(0, 15) + "Z"
      : start;
    const loc = encodeURIComponent(
      event.location ?? "Holy Trinity Church, Garland TX"
    );
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&location=${loc}`;
  })();

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-sm text-gray-400 mb-6 flex-wrap">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRightIcon className="size-4 shrink-0" />
          <Link href="/events" className="hover:text-white">
            {t("title")}
          </Link>
          <ChevronRightIcon className="size-4 shrink-0" />
          <span className="text-gray-200 truncate">{event.title.en}</span>
        </nav>

        {/* Hero image */}
        {event.image?.asset.url && (
          <img
            src={event.image.asset.url}
            alt={event.title.en}
            className="w-full rounded-xl object-cover max-h-64 mb-8"
          />
        )}

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-medium ${categoryColor[event.category]}`}
          >
            {t(`category_${event.category}` as Parameters<typeof t>[0])}
          </span>
          {event.fasting_level && event.fasting_level !== "none" && (
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-medium ${fastingBadgeColor[event.fasting_level]}`}
            >
              {t(`fasting_${event.fasting_level}` as Parameters<typeof t>[0])}
            </span>
          )}
          {event.featured && (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-300">
              Featured
            </span>
          )}
          {event.recurring && (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-700 text-gray-300">
              Recurring
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-2">{event.title.en}</h1>
        {event.title.am && (
          <p className="text-lg text-gray-400 mb-4">{event.title.am}</p>
        )}

        {/* Date & location */}
        <div className="flex flex-col sm:flex-row gap-3 text-gray-300 mb-8">
          <div className="flex items-center gap-2">
            <ClockIcon className="size-5 text-indigo-400 shrink-0" />
            <span>
              {event.all_day ? (
                <>
                  {format(startDate, "MMMM d, yyyy")} — {t("all_day")}
                </>
              ) : (
                <>
                  {format(startDate, "MMMM d, yyyy · h:mm a")}
                  {endDate && ` – ${format(endDate, "h:mm a")}`}
                </>
              )}
            </span>
          </div>
          {event.location && (
            <div className="flex items-center gap-2">
              <MapPinIcon className="size-5 text-indigo-400 shrink-0" />
              <span>{event.location}</span>
            </div>
          )}
        </div>

        {/* Description */}
        {event.description?.en && event.description.en.length > 0 && (
          <div className="mb-10 border-t border-gray-800 pt-6">
            <SimpleBlockContent blocks={event.description.en} />
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3 border-t border-gray-800 pt-6">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-md bg-indigo-600 text-sm font-medium text-white hover:bg-indigo-500"
          >
            Add to Google Calendar
          </a>
          <Link
            href="/events"
            className="px-4 py-2 rounded-md bg-gray-800 text-sm font-medium text-gray-300 hover:bg-gray-700"
          >
            {t("back")}
          </Link>
        </div>
      </div>
    </div>
  );
}
