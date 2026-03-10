import { getTranslations } from "next-intl/server";
import { SignalSlashIcon } from "@heroicons/react/24/outline";

export default async function LivePage() {
  const t = await getTranslations("live");

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center">
      <div className="mx-auto max-w-lg px-6 py-20 text-center">
        <div className="flex justify-center mb-6">
          <SignalSlashIcon className="h-16 w-16 text-gray-600" aria-hidden="true" />
        </div>

        <h1 className="text-3xl font-bold text-white mb-4">{t("title")}</h1>

        <p className="text-lg text-gray-400 mb-8">{t("offline_message")}</p>

        <div className="rounded-lg bg-gray-800 border border-gray-700 px-6 py-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#6aafdf] mb-1">
            {t("next_stream_label")}
          </p>
          <p className="text-base text-gray-200">{t("next_stream_time")}</p>
        </div>

        <p className="mt-8 text-sm text-gray-500">{t("subscribe_hint")}</p>
      </div>
    </div>
  );
}
