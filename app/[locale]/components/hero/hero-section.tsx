import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function HeroSection() {
  const t = await getTranslations("hero");

  return (
    <section className="relative min-h-[600px] sm:min-h-[700px] lg:min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/worship_28.jpg"
        alt=""
        fill
        priority
        className="object-cover object-center"
        aria-hidden="true"
      />

      {/* Dark overlay — ensures WCAG AA contrast regardless of image brightness */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#002147]/75 via-[#002147]/55 to-[#002147]/80"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-4">
          {t("eyebrow")}
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
          {t("headline")}
        </h1>
        <p className="text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed">
          {t("subtitle")}
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
          <Link
            href="/welcome"
            className="inline-flex items-center justify-center rounded-md bg-[#1b75bc] px-8 py-3 text-sm font-semibold text-white hover:bg-[#1565a8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t("cta_welcome")}
          </Link>
          <Link
            href="/visit"
            className="inline-flex items-center justify-center rounded-md border border-white px-8 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t("cta_visit")}
          </Link>
          <Link
            href="/live"
            className="inline-flex items-center justify-center rounded-md border border-white/40 px-8 py-3 text-sm font-semibold text-white/70 hover:text-white hover:border-white/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t("cta_live")}
          </Link>
        </div>
      </div>
    </section>
  );
}
