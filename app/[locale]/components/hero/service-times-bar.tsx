import { getTranslations } from "next-intl/server";
import { ClockIcon, PhoneIcon } from "@heroicons/react/24/outline";

export default async function ServiceTimesBar() {
  const t = await getTranslations("hero");
  const tFooter = await getTranslations("footer");

  return (
    <div className="bg-[#002147] border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-gray-300">
          {/* Sunday Liturgy times */}
          <div className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4 shrink-0 text-[#1b75bc]" aria-hidden="true" />
            <span className="font-semibold text-white">{t("service_times_label")}:</span>
            <span>{t("service_times_am")}</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>{t("service_times_en")}</span>
          </div>

          <span className="hidden sm:block text-white/20" aria-hidden="true">|</span>

          {/* Office hours */}
          <div className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4 shrink-0 text-[#1b75bc]" aria-hidden="true" />
            <span className="font-semibold text-white">{t("office_hours_label")}:</span>
            <span>{t("office_hours_detail")}</span>
          </div>

          <span className="hidden sm:block text-white/20" aria-hidden="true">|</span>

          {/* Phone */}
          <div className="flex items-center gap-2">
            <PhoneIcon className="h-4 w-4 shrink-0 text-[#1b75bc]" aria-hidden="true" />
            <span>{tFooter("phone")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
