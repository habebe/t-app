import LanguageSelector from "./language_selector";
import { getTranslations } from "next-intl/server";

export default async function TopBar() {
  const t = await getTranslations("header_quick_links");

  const links = [
    { key: "schedule_and_calendar", href: "/events" },
    { key: "fasting_calendar", href: "/events?category=fasting" },
    { key: "give", href: "/give" },
    { key: "live_stream", href: "/live" },
  ] as const;

  return (
    <div className="bg-[#002147]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs text-gray-300">
        {/* Quick links — hidden on mobile, visible sm+ */}
        <div className="hidden sm:flex items-center gap-4">
          {links.map((link, i) => (
            <div key={link.key} className="flex items-center gap-4">
              {i > 0 && (
                <span className="text-gray-600" aria-hidden="true">|</span>
              )}
              <a href={link.href} className="py-2 hover:text-white transition-colors">
                {t(link.key)}
              </a>
            </div>
          ))}
        </div>

        {/* On mobile push language selector to the right */}
        <div className="sm:hidden" />

        <LanguageSelector />
      </div>
    </div>
  );
}
