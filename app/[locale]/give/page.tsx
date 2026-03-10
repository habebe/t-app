import { getTranslations } from "next-intl/server";
import { sanityClient } from "@/lib/sanity/client";
import { activeFundsQuery, givingSettingsQuery } from "@/lib/sanity/queries";
import { SanityFund, GivingSettings } from "@/lib/sanity/types";
import GivingForm from "@/app/[locale]/components/give/giving-form";
import PaymentInstructions from "@/app/[locale]/components/give/payment-instructions";

export default async function GivePage() {
  const t = await getTranslations("give");

  const [funds, settings]: [SanityFund[], GivingSettings | null] = await Promise.all([
    sanityClient.fetch(activeFundsQuery),
    sanityClient.fetch(givingSettingsQuery),
  ]);

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="mx-auto max-w-xl px-4 sm:px-6 py-10">

        {/* Header — centered above the form */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">{t("page_title")}</h1>
          <p className="text-lg text-gray-400">{t("page_subtitle")}</p>
          {settings?.giving_note && (
            <p className="mt-4 text-sm text-gray-400 italic border-l-2 border-indigo-500 pl-4 text-left">
              {settings.giving_note}
            </p>
          )}
        </div>

        {/* Giving form */}
        <div className="bg-gray-800 rounded-2xl p-6 sm:p-8 ring-1 ring-gray-700 mb-6">
          <GivingForm
            funds={funds}
            settings={settings}
            defaultFundId={funds[0]?._id}
          />
        </div>

        {/* Payment instructions — full width below the form */}
        <PaymentInstructions settings={settings} />
      </div>
    </div>
  );
}
