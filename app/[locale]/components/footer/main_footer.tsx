import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

// ── Social icon SVGs (brand icons not in heroicons) ────────────────────────

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

// ── Nav link groups ────────────────────────────────────────────────────────

type NavGroup = {
  headingKey: string;
  links: { labelKey: string; href: string }[];
};

export default async function MainFooter() {
  const t = await getTranslations("footer");
  const locale = await getLocale();
  const isRtl = locale === "ar";
  const currentYear = new Date().getFullYear();

  const navGroups: NavGroup[] = [
    {
      headingKey: "col_worship",
      links: [
        { labelKey: "liturgy_schedule", href: "/schedule" },
        { labelKey: "fasting_calendar", href: "/fasting" },
        { labelKey: "confession_times", href: "/schedule#confession" },
        { labelKey: "events", href: "/events" },
      ],
    },
    {
      headingKey: "col_services",
      links: [
        { labelKey: "baptism", href: "/form/baptism" },
        { labelKey: "wedding", href: "/form/wedding" },
        { labelKey: "new_member", href: "/form/member_registration" },
        { labelKey: "contact_priest", href: "/form/contact" },
      ],
    },
    {
      headingKey: "col_about",
      links: [
        { labelKey: "about_church", href: "/about" },
        { labelKey: "parish_history", href: "/about#history" },
        { labelKey: "clergy", href: "/about#clergy" },
        { labelKey: "give", href: "/give" },
      ],
    },
  ];

  const socialLinks = [
    { labelKey: "follow_facebook" as const, href: "#", Icon: FacebookIcon },
    { labelKey: "follow_youtube" as const, href: "#", Icon: YouTubeIcon },
    { labelKey: "follow_instagram" as const, href: "#", Icon: InstagramIcon },
    { labelKey: "follow_telegram" as const, href: "#", Icon: TelegramIcon },
  ];

  return (
    <footer
      aria-label="Site footer"
      dir={isRtl ? "rtl" : "ltr"}
      className="bg-[#002147] text-gray-300"
    >
      {/* ── Main grid ── */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* ── Column 1: Branding & Contact ── */}
          <div className="space-y-5">
            <div>
              <Link href="/" className="text-lg font-bold text-white hover:text-gray-200 transition-colors">
                Holy Trinity EOTC
              </Link>
              <p className="mt-1 text-sm text-gray-400">{t("tagline")}</p>
            </div>

            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-indigo-400" aria-hidden="true" />
                <span>{t("address_line1")}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="size-4 shrink-0 text-indigo-400" aria-hidden="true" />
                <a href={`tel:${t("phone").replace(/\D/g, "")}`} className="hover:text-white transition-colors">
                  {t("phone")}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <EnvelopeIcon className="size-4 shrink-0 text-indigo-400" aria-hidden="true" />
                <a href={`mailto:${t("email")}`} className="hover:text-white transition-colors">
                  {t("email")}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 size-4 shrink-0 text-indigo-400" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">{t("office_hours_label")}</p>
                  <p>{t("office_hours_detail")}</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 size-4 shrink-0 text-indigo-400" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">{t("service_times_label")}</p>
                  <p>{t("service_times_detail")}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* ── Column 2: Quick Links ── */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-1 sm:col-span-2 lg:grid-cols-3">
            {navGroups.map((group) => (
              <nav key={group.headingKey} aria-label={t(group.headingKey as Parameters<typeof t>[0])}>
                <p className="text-sm font-semibold uppercase tracking-widest text-white">
                  {t(group.headingKey as Parameters<typeof t>[0])}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.labelKey}>
                      <Link
                        href={link.href as Parameters<typeof Link>[0]["href"]}
                        className="text-sm hover:text-white transition-colors"
                      >
                        {t(link.labelKey as Parameters<typeof t>[0])}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* ── Column 3: Connect ── */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-white">
                {t("col_connect")}
              </p>

              {/* Social icons */}
              <div className="mt-4 flex gap-4">
                {socialLinks.map(({ labelKey, href, Icon }) => (
                  <a
                    key={labelKey}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-9 items-center justify-center rounded-full bg-white/10 text-gray-300 hover:bg-indigo-500 hover:text-white transition-colors"
                  >
                    <span className="sr-only">{t(labelKey)}</span>
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Give CTA */}
            <div className="rounded-lg border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">{t("give")}</p>
              <p className="mt-1 text-xs text-gray-400">{t("give_tagline")}</p>
              <Link
                href="/give"
                className="mt-4 inline-block rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                {t("give")} →
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom strip ── */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 text-xs text-gray-500 sm:flex-row lg:px-8">
          <p>© {currentYear} {t("copyright")}</p>
          <Link href="/privacy" className="hover:text-gray-300 transition-colors">
            {t("privacy_policy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
