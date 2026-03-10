import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { sanityClient } from "@/lib/sanity/client";
import { campaignBySlugQuery, activeFundsQuery, givingSettingsQuery } from "@/lib/sanity/queries";
import { SanityCampaign, SanityFund, GivingSettings, PortableTextBlock } from "@/lib/sanity/types";
import CampaignProgressBar from "@/app/[locale]/components/give/campaign-progress-bar";
import GivingForm from "@/app/[locale]/components/give/giving-form";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { format, parseISO } from "date-fns";

function SimpleBlockContent({ blocks }: { blocks: PortableTextBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        if (block._type !== "block") return null;
        const text = block.children?.map((c) => c.text).join("") ?? "";
        if (!text) return null;
        if (block.style === "h2")
          return <h2 key={i} className="text-xl font-semibold text-white mt-6">{text}</h2>;
        if (block.style === "h3")
          return <h3 key={i} className="text-lg font-semibold text-white mt-4">{text}</h3>;
        return <p key={i} className="text-gray-300 text-base leading-relaxed">{text}</p>;
      })}
    </div>
  );
}

export default async function CampaignDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const t = await getTranslations("give");

  const [campaign, funds, settings]: [SanityCampaign | null, SanityFund[], GivingSettings | null] =
    await Promise.all([
      sanityClient.fetch(campaignBySlugQuery, { slug }),
      sanityClient.fetch(activeFundsQuery),
      sanityClient.fetch(givingSettingsQuery),
    ]);

  if (!campaign) notFound();

  // Pre-select the campaign's linked fund if it's in the active funds list
  const linkedFundId = funds.find((f) => f._id === campaign.fund?._id)?._id ?? funds[0]?._id;

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-sm text-gray-400 mb-8 flex-wrap">
          <Link href="/" className="hover:text-white">Home</Link>
          <ChevronRightIcon className="size-4 shrink-0" />
          <Link href="/give" className="hover:text-white">{t("page_title")}</Link>
          <ChevronRightIcon className="size-4 shrink-0" />
          <Link href="/give/campaigns" className="hover:text-white">{t("campaigns_title")}</Link>
          <ChevronRightIcon className="size-4 shrink-0" />
          <span className="text-gray-200 truncate">{campaign.title.en}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Left: campaign details */}
          <div className="lg:col-span-3 space-y-6">

            {/* Hero image */}
            {campaign.image?.asset.url && (
              <img
                src={campaign.image.asset.url}
                alt={campaign.title.en}
                className="w-full rounded-2xl object-cover max-h-72"
              />
            )}

            {/* Fund tag */}
            {campaign.fund && (
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wide">
                {campaign.fund.title.en}
              </span>
            )}

            {/* Title */}
            <div>
              <h1 className="text-3xl font-bold text-white">{campaign.title.en}</h1>
              {campaign.title.am && (
                <p className="text-lg text-gray-400 mt-1">{campaign.title.am}</p>
              )}
            </div>

            {/* Dates */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <span>
                Started:{" "}
                <span className="text-gray-200">
                  {format(parseISO(campaign.start_date), "MMMM d, yyyy")}
                </span>
              </span>
              {campaign.end_date && (
                <span>
                  Deadline:{" "}
                  <span className="text-gray-200">
                    {format(parseISO(campaign.end_date), "MMMM d, yyyy")}
                  </span>
                </span>
              )}
            </div>

            {/* Progress */}
            <div className="bg-gray-800 rounded-xl p-5">
              <CampaignProgressBar
                current={campaign.current_amount}
                goal={campaign.goal_amount}
                status={campaign.status}
                donorCount={campaign.donor_count}
                endDate={campaign.end_date}
                size="lg"
              />
            </div>

            {/* Description */}
            {campaign.description && campaign.description.length > 0 && (
              <div>
                <SimpleBlockContent blocks={campaign.description} />
              </div>
            )}
          </div>

          {/* Right: giving form */}
          <div className="lg:col-span-2">
            <div className="sticky top-4 bg-gray-800 rounded-2xl p-6 ring-1 ring-gray-700">
              <h2 className="text-lg font-semibold text-white mb-5">
                {t("give_to")}: {campaign.title.en}
              </h2>
              <GivingForm
                funds={funds}
                settings={settings}
                campaign={{
                  _id: campaign._id,
                  title: campaign.title,
                  slug: campaign.slug,
                  suggested_amounts: campaign.suggested_amounts,
                  payment_note: campaign.payment_note,
                }}
                defaultFundId={linkedFundId}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
