import { getTranslations } from "next-intl/server";
import Image from "next/image";
import logoImage from "@/assets/logo.png";
import Link from "next/link";

export default async function Branding() {
  const t = await getTranslations("header_main");
  const tLocation = await getTranslations("location");

  return (
    <Link href="/">
      <div className="flex items-center gap-3 sm:gap-5 py-3 sm:py-4">
        <Image
          src={logoImage}
          alt={t("logo_image_alt")}
          className="h-12 w-12 sm:h-16 sm:w-16 object-contain shrink-0"
          priority
        />
        <div>
          <h1 className="text-lg sm:text-2xl font-bold text-[#002147] leading-tight">
            {t("title")}
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#1b75bc] font-semibold">
            {tLocation("city")}, {tLocation("state")}
          </p>
        </div>
      </div>
    </Link>
  );
}
