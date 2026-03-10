import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  BookOpenIcon,
  ClockIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

export default async function AboutPage() {
  const t = await getTranslations("about");
  const tn = await getTranslations("about_nav");

  const subPages = [
    {
      key: "history",
      href: "/about/history" as const,
      label: tn("history"),
      description:
        "From the apostolic age to the present — the story of the Ethiopian Orthodox Tewahedo Church.",
      Icon: BookOpenIcon,
    },
    {
      key: "liturgy",
      href: "/about/liturgy" as const,
      label: tn("liturgy"),
      description:
        "Understand the structure and meaning of the Divine Liturgy celebrated every Sunday.",
      Icon: ClockIcon,
    },
    {
      key: "traditions",
      href: "/about/traditions" as const,
      label: tn("traditions"),
      description:
        "Shoes, white garments, incense, sacred chant — ancient customs rooted in Scripture.",
      Icon: SparklesIcon,
    },
  ] as const;

  return (
    <div className="bg-gray-900 min-h-screen">
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="bg-[#002147] border-b border-[#1b75bc]/20">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-3">
            Ethiopian Orthodox Tewahedo Church
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            {t("who_we_are_title")}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* ── Introduction ────────────────────────────────────────── */}
        <section>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t("who_we_are_body")}
          </p>
        </section>

        {/* ── Explore Section ─────────────────────────────────────── */}
        <section>
          <h2 className="text-xl font-bold text-white mb-6">
            Learn More About Our Church
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {subPages.map(({ key, href, label, description, Icon }) => (
              <Link
                key={key}
                href={href}
                className="group bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-[#1b75bc] transition-colors"
              >
                <Icon
                  className="h-6 w-6 text-[#1b75bc] mb-3"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-white mb-2 group-hover:text-[#6aafdf] transition-colors">
                  {label}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
