import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { sanityClient } from "@/lib/sanity/client";
import { featuredCampaignQuery } from "@/lib/sanity/queries";
import { SanityCampaign } from "@/lib/sanity/types";
import CampaignProgressBar from "./campaign-progress-bar";
import { HeartIcon } from "@heroicons/react/20/solid";

export default async function CampaignWidget() {
  const t = await getTranslations("give");
  const campaign: Pick<
    SanityCampaign,
    "_id" | "title" | "slug" | "goal_amount" | "current_amount" | "donor_count" | "end_date" | "status" | "image"
  > | null = await sanityClient.fetch(featuredCampaignQuery);

  if (!campaign) {
    // Fallback: general giving CTA
    return (
      <div className="bg-gray-800 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <HeartIcon className="size-5 text-rose-400" />
          <h2 className="text-lg font-semibold text-white">{t("widget_title")}</h2>
        </div>
        <p className="text-sm text-gray-400 mb-4">{t("widget_tagline")}</p>
        <Link
          href="/give"
          className="block w-full text-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
        >
          {t("widget_cta")}
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden">
      {campaign.image?.asset.url && (
        <img
          src={campaign.image.asset.url}
          alt={campaign.title.en}
          className="w-full h-36 object-cover"
        />
      )}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <HeartIcon className="size-4 text-rose-400 shrink-0" />
          <span className="text-xs font-semibold text-rose-400 uppercase tracking-wide">
            {t("featured_campaign")}
          </span>
        </div>

        <h2 className="text-base font-semibold text-white mb-4 line-clamp-2">
          {campaign.title.en}
        </h2>

        <CampaignProgressBar
          current={campaign.current_amount}
          goal={campaign.goal_amount}
          status={campaign.status}
          donorCount={campaign.donor_count}
          endDate={campaign.end_date}
          size="sm"
        />

        <div className="mt-4 flex gap-2">
          <Link
            href={`/give/campaigns/${campaign.slug.current}`}
            className="flex-1 text-center rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            {t("give_now")}
          </Link>
          <Link
            href="/give/campaigns"
            className="px-3 py-2 rounded-lg bg-gray-700 text-sm font-medium text-gray-300 hover:bg-gray-600 transition-colors"
          >
            {t("all_campaigns")}
          </Link>
        </div>
      </div>
    </div>
  );
}
