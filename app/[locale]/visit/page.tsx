import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  TruckIcon,
  UserGroupIcon,
  BookOpenIcon,
  HeartIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

const MAPS_URL =
  "https://maps.google.com/?q=4406+Broadway+Blvd+Garland+TX+75043";
const PHONE = "(972) 000-0000";
const EMAIL = "info@holytrinity.org";

export default async function VisitPage() {
  const t = await getTranslations("visit");

  const expectBlocks = [
    {
      key: "arrive",
      Icon: UserGroupIcon,
      title: t("expect_arrive_title"),
      body: t("expect_arrive_body"),
    },
    {
      key: "service",
      Icon: BookOpenIcon,
      title: t("expect_service_title"),
      body: t("expect_service_body"),
    },
    {
      key: "dress",
      Icon: SparklesIcon,
      title: t("expect_dress_title"),
      body: t("expect_dress_body"),
    },
    {
      key: "children",
      Icon: HeartIcon,
      title: t("expect_children_title"),
      body: t("expect_children_body"),
    },
    {
      key: "communion",
      Icon: BookOpenIcon,
      title: t("expect_communion_title"),
      body: t("expect_communion_body"),
    },
  ] as const;

  return (
    <div className="bg-gray-900 min-h-screen">
      {/* ── Page Header ────────────────────────────────────────────── */}
      <div className="relative min-h-[320px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/building.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#002147]/70 to-[#002147]/85"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {t("title")}
          </h1>
          <p className="text-lg text-gray-200 max-w-xl mx-auto">
            {t("subtitle")}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* ── Service Times + Location ────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Service Times */}
          <section aria-labelledby="service-times-heading">
            <h2
              id="service-times-heading"
              className="text-xl font-bold text-white mb-5 flex items-center gap-2"
            >
              <ClockIcon className="h-5 w-5 text-[#1b75bc]" aria-hidden="true" />
              {t("service_times_heading")}
            </h2>
            <div className="bg-gray-800 rounded-xl divide-y divide-gray-700">
              {/* Sunday Liturgy */}
              <div className="px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-3">
                  {t("sunday_liturgy_label")}
                </p>
                <div className="space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xl font-bold text-white tabular-nums">
                      {t("service_am_time")}
                    </span>
                    <span className="text-sm text-gray-400">
                      {t("service_am_lang")}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-xl font-bold text-white tabular-nums">
                      {t("service_en_time")}
                    </span>
                    <span className="text-sm text-gray-400">
                      {t("service_en_lang")}
                    </span>
                  </div>
                </div>
              </div>
              {/* Sunday School */}
              <div className="px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-1">
                  {t("sunday_school_label")}
                </p>
                <p className="text-sm text-gray-300">{t("sunday_school_detail")}</p>
              </div>
              {/* Office Hours */}
              <div className="px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-1">
                  {t("office_hours_label")}
                </p>
                <p className="text-sm text-gray-300">{t("office_hours_detail")}</p>
              </div>
            </div>
            <div className="mt-4">
              <Link
                href="/events"
                className="text-sm text-[#1b75bc] hover:text-[#6aafdf] transition-colors"
              >
                {t("full_calendar_link")} →
              </Link>
            </div>
          </section>

          {/* Location */}
          <section aria-labelledby="location-heading">
            <h2
              id="location-heading"
              className="text-xl font-bold text-white mb-5 flex items-center gap-2"
            >
              <MapPinIcon className="h-5 w-5 text-[#1b75bc]" aria-hidden="true" />
              {t("location_heading")}
            </h2>
            <div className="bg-gray-800 rounded-xl px-6 py-5 space-y-4">
              <div>
                <p className="font-semibold text-white text-sm leading-snug">
                  {t("address_name")}
                </p>
                <p className="text-gray-400 text-sm mt-1">{t("address_street")}</p>
                <p className="text-gray-400 text-sm">{t("address_city")}</p>
              </div>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <PhoneIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${PHONE.replace(/\D/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {PHONE}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <EnvelopeIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${EMAIL}`}
                    className="hover:text-white transition-colors"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("get_directions")} (opens in new tab)`}
                className="inline-flex items-center gap-2 mt-2 rounded-md bg-[#1b75bc] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1565a8] transition-colors"
              >
                <MapPinIcon className="h-4 w-4" aria-hidden="true" />
                {t("get_directions")}
              </a>
            </div>
          </section>
        </div>

        {/* ── Parking & Arrival ───────────────────────────────────── */}
        <section aria-labelledby="parking-heading">
          <h2
            id="parking-heading"
            className="text-xl font-bold text-white mb-5 flex items-center gap-2"
          >
            <TruckIcon className="h-5 w-5 text-[#1b75bc]" aria-hidden="true" />
            {t("parking_heading")}
          </h2>
          <div className="bg-gray-800 rounded-xl px-6 py-5">
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#1b75bc] shrink-0" />
                {t("parking_detail")}
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#1b75bc] shrink-0" />
                {t("arrival_shoes")}
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#1b75bc] shrink-0" />
                {t("arrival_dress")}
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#1b75bc] shrink-0" />
                {t("arrival_early")}
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#1b75bc] shrink-0" />
                {t("arrival_welcome")}
              </li>
            </ul>
          </div>
        </section>

        {/* ── What to Expect ──────────────────────────────────────── */}
        <section aria-labelledby="expect-heading">
          <h2
            id="expect-heading"
            className="text-xl font-bold text-white mb-5"
          >
            {t("expect_heading")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {expectBlocks.map(({ key, Icon, title, body }) => (
              <div
                key={key}
                className="bg-gray-800 rounded-xl px-5 py-5 border-l-4 border-[#1b75bc]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-5 w-5 text-[#1b75bc] shrink-0" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-white">{title}</h3>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact ─────────────────────────────────────────────── */}
        <section
          aria-labelledby="contact-heading"
          className="rounded-xl bg-[#002147] border border-[#1b75bc]/30 px-6 py-8 text-center"
        >
          <h2
            id="contact-heading"
            className="text-xl font-bold text-white mb-2"
          >
            {t("contact_heading")}
          </h2>
          <p className="text-sm text-gray-400 mb-6">{t("contact_subtext")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/form/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1b75bc] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1565a8] transition-colors"
            >
              {t("contact_cta_priest")}
            </Link>
            <a
              href={`tel:${PHONE.replace(/\D/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-2.5 text-sm font-semibold text-white hover:border-white/60 transition-colors"
            >
              <PhoneIcon className="h-4 w-4" aria-hidden="true" />
              {t("contact_cta_call")}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-2.5 text-sm font-semibold text-white hover:border-white/60 transition-colors"
            >
              <EnvelopeIcon className="h-4 w-4" aria-hidden="true" />
              {t("contact_cta_email")}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
