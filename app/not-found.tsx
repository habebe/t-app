import "@/app/[locale]/globals.css";
import { headers } from "next/headers";
import Link from "next/link";
import {
  HomeIcon,
  MapPinIcon,
  CalendarDaysIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

type Locale = "en" | "am" | "ti" | "ar" | "es";

async function getNotFoundMessages(locale: Locale) {
  switch (locale) {
    case "am": return (await import("@/messages/am.json")).default.not_found;
    case "ti": return (await import("@/messages/ti.json")).default.not_found;
    case "ar": return (await import("@/messages/ar.json")).default.not_found;
    case "es": return (await import("@/messages/es.json")).default.not_found;
    default:   return (await import("@/messages/en.json")).default.not_found;
  }
}

export default async function NotFound() {
  const headersList = await headers();
  const locale = (headersList.get("x-next-intl-locale") ?? "en") as Locale;
  const t = await getNotFoundMessages(locale);

  const prefix = `/${locale}`;

  const links = [
    { Icon: HomeIcon,         label: t.cta_home,    href: prefix },
    { Icon: MapPinIcon,       label: t.cta_visit,   href: `${prefix}/visit` },
    { Icon: CalendarDaysIcon, label: t.cta_events,  href: `${prefix}/events` },
    { Icon: EnvelopeIcon,     label: t.cta_contact, href: `${prefix}/form/contact` },
  ];

  return (
    <html lang={locale}>
      <body className="bg-gray-900">
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="mx-auto max-w-lg text-center">
            <p className="text-8xl sm:text-9xl font-black text-[#1b75bc]/20 select-none leading-none mb-2">
              {t.code}
            </p>

            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-px w-12 bg-[#1b75bc]/40" />
              <span className="text-[#1b75bc] text-xl" aria-hidden="true">✦</span>
              <div className="h-px w-12 bg-[#1b75bc]/40" />
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              {t.title}
            </h1>
            <p className="text-gray-400 leading-relaxed mb-10">{t.body}</p>

            <div className="grid grid-cols-2 gap-3">
              {links.map(({ Icon, label, href }, i) => (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                    i === 0
                      ? "col-span-2 bg-[#1b75bc] text-white hover:bg-[#1565a8]"
                      : "border border-gray-700 text-gray-300 hover:border-[#1b75bc] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
