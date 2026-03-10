import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  CalendarDaysIcon,
  VideoCameraIcon,
  HeartIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

export default async function QuickActionTiles() {
  const t = await getTranslations("hero");

  const tiles = [
    {
      key: "schedule",
      Icon: CalendarDaysIcon,
      title: t("tile_schedule_title"),
      sub: t("tile_schedule_sub"),
      href: "/events",
    },
    {
      key: "live",
      Icon: VideoCameraIcon,
      title: t("tile_live_title"),
      sub: t("tile_live_sub"),
      href: "/live",
    },
    {
      key: "give",
      Icon: HeartIcon,
      title: t("tile_give_title"),
      sub: t("tile_give_sub"),
      href: "/give",
    },
    {
      key: "visit",
      Icon: MapPinIcon,
      title: t("tile_visit_title"),
      sub: t("tile_visit_sub"),
      href: "/visit",
    },
  ] as const;

  return (
    <div className="bg-gray-50 border-b border-gray-200">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {tiles.map(({ key, Icon, title, sub, href }) => (
            <Link
              key={key}
              href={href as Parameters<typeof Link>[0]["href"]}
              className="group bg-white rounded-lg p-5 border-l-4 border-[#1b75bc] shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <Icon
                className="h-6 w-6 text-[#1b75bc] mb-3 group-hover:scale-110 transition-transform duration-200"
                aria-hidden="true"
              />
              <p className="text-sm font-bold text-[#002147] leading-snug">{title}</p>
              <p className="mt-1 text-xs text-gray-500 leading-snug">{sub}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
