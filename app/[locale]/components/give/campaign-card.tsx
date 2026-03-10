import { Link } from "@/i18n/navigation";
import { SanityCampaign } from "@/lib/sanity/types";
import CampaignProgressBar from "./campaign-progress-bar";

export default function CampaignCard({ campaign }: { campaign: SanityCampaign }) {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden ring-1 ring-gray-700 flex flex-col">
      {campaign.image?.asset.url && (
        <img
          src={campaign.image.asset.url}
          alt={campaign.title.en}
          className="w-full h-44 object-cover"
        />
      )}

      <div className="p-5 flex flex-col flex-1">
        {campaign.fund && (
          <span className="text-xs font-medium text-indigo-400 uppercase tracking-wide mb-1">
            {campaign.fund.title.en}
          </span>
        )}

        <h3 className="text-lg font-semibold text-white mb-1 line-clamp-2">
          {campaign.title.en}
        </h3>
        {campaign.title.am && (
          <p className="text-sm text-gray-400 mb-3">{campaign.title.am}</p>
        )}

        <div className="mt-auto pt-4">
          <CampaignProgressBar
            current={campaign.current_amount}
            goal={campaign.goal_amount}
            status={campaign.status}
            donorCount={campaign.donor_count}
            endDate={campaign.end_date}
            size="sm"
          />

          <Link
            href={`/give/campaigns/${campaign.slug.current}`}
            className="mt-4 block w-full text-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            Give to This Campaign
          </Link>
        </div>
      </div>
    </div>
  );
}
