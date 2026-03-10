import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { sanityClient } from "@/lib/sanity/client";
import { activeCampaignsQuery } from "@/lib/sanity/queries";
import { SanityCampaign } from "@/lib/sanity/types";
import CampaignCard from "@/app/[locale]/components/give/campaign-card";
import { ChevronRightIcon } from "@heroicons/react/20/solid";

export default async function CampaignsPage() {
  const t = await getTranslations("give");
  const campaigns: SanityCampaign[] = await sanityClient.fetch(activeCampaignsQuery);

  const active = campaigns.filter((c) => c.status === "active");
  const completed = campaigns.filter((c) => c.status === "completed");

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-white">Home</Link>
          <ChevronRightIcon className="size-4 shrink-0" />
          <Link href="/give" className="hover:text-white">{t("page_title")}</Link>
          <ChevronRightIcon className="size-4 shrink-0" />
          <span className="text-gray-200">{t("campaigns_title")}</span>
        </nav>

        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">{t("campaigns_title")}</h1>
            <p className="text-gray-400 mt-1">{t("campaigns_subtitle")}</p>
          </div>
          <Link
            href="/give"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shrink-0"
          >
            {t("give_now")}
          </Link>
        </div>

        {campaigns.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg mb-2">{t("no_campaigns")}</p>
            <Link href="/give" className="text-indigo-400 hover:text-indigo-300 text-sm">
              {t("give_general")} →
            </Link>
          </div>
        ) : (
          <div className="space-y-10">
            {active.length > 0 && (
              <section>
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  {t("active_campaigns")} ({active.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {active.map((c) => (
                    <CampaignCard key={c._id} campaign={c} />
                  ))}
                </div>
              </section>
            )}

            {completed.length > 0 && (
              <section>
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  {t("completed_campaigns")} ({completed.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {completed.map((c) => (
                    <CampaignCard key={c._id} campaign={c} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
