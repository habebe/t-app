"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Bars3Icon, XMarkIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { Link } from "@/i18n/navigation";

export default function MobileNav() {
  const t = useTranslations("header_nav");
  const ta = useTranslations("about_nav");
  const ts = useTranslations("services_header_nav");
  const tLinks = useTranslations("header_quick_links");

  const [open, setOpen] = useState(false);

  const aboutItems = [
    { label: ta("who_we_are"), href: "/about" },
    { label: ta("history"), href: "/about/history" },
    { label: ta("liturgy"), href: "/about/liturgy" },
    { label: ta("traditions"), href: "/about/traditions" },
  ];

  const serviceItems = [
    { label: ts("baptism"), href: "/form/baptism" },
    { label: ts("wedding"), href: "/form/wedding" },
    { label: ts("new_member"), href: "/form/member_registration" },
    { label: ts("contact_priest"), href: "/form/contact" },
    { label: ts("bible_studies"), href: "/bible-studies" },
    { label: ts("sermons"), href: "/sermons" },
  ];

  const navItems = [
    { label: t("welcome"), href: "/welcome" },
    { label: t("visit"), href: "/visit" },
    { label: t("events"), href: "/events" },
    { label: t("campaigns"), href: "/give/campaigns" },
    { label: t("give"), href: "/give" },
    { label: t("live"), href: "/live" },
    { label: t("shop"), href: "/shop" },
  ];

  const quickLinks = [
    { label: tLinks("schedule_and_calendar"), href: "/events" },
    { label: tLinks("fasting_calendar"), href: "/events?category=fasting" },
    { label: tLinks("give"), href: "/give" },
    { label: tLinks("live_stream"), href: "/live" },
  ];

  return (
    <div className="lg:hidden">
      {/* Hamburger button */}
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 items-center justify-center rounded-md text-[#002147] hover:bg-gray-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b75bc]"
      >
        {open ? (
          <XMarkIcon className="size-6" aria-hidden="true" />
        ) : (
          <Bars3Icon className="size-6" aria-hidden="true" />
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          id="mobile-nav-panel"
          className="absolute inset-x-0 top-full z-40 border-t border-gray-200 bg-white shadow-lg"
        >
          <nav aria-label="Mobile navigation">
            {/* About — expanded flat */}
            <div className="border-b border-gray-100">
              <p className="px-5 pt-4 pb-2 text-xs font-semibold uppercase tracking-widest text-[#1b75bc]">
                {t("about")}
              </p>
              {aboutItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Parameters<typeof Link>[0]["href"]}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-7 py-3 text-sm text-[#002147] hover:bg-[#1b75bc] hover:text-white transition-colors"
                >
                  <ChevronRightIcon className="size-3.5 shrink-0 text-[#1b75bc]" aria-hidden="true" />
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Services — expanded flat */}
            <div className="border-b border-gray-100">
              <p className="px-5 pt-4 pb-2 text-xs font-semibold uppercase tracking-widest text-[#1b75bc]">
                {t("services")}
              </p>
              {serviceItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Parameters<typeof Link>[0]["href"]}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-7 py-3 text-sm text-[#002147] hover:bg-[#1b75bc] hover:text-white transition-colors"
                >
                  <ChevronRightIcon className="size-3.5 shrink-0 text-[#1b75bc]" aria-hidden="true" />
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Primary nav items */}
            <div className="border-b border-gray-100">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Parameters<typeof Link>[0]["href"]}
                  onClick={() => setOpen(false)}
                  className="block px-5 py-3.5 text-sm font-semibold uppercase tracking-wide text-[#002147] hover:bg-[#1b75bc] hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Quick links */}
            <div className="px-5 py-4">
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Parameters<typeof Link>[0]["href"]}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-sm text-gray-500 hover:text-[#1b75bc] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
