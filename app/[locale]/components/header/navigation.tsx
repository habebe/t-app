import { getTranslations } from "next-intl/server";
import ServicesDropdown from "./services_dropdown";
import { Link } from "@/i18n/navigation";

export default async function Navigation() {
  const t = await getTranslations("header_nav");
  const ts = await getTranslations("services_header_nav");
  const ta = await getTranslations("about_nav");

  const aboutItems = [
    { label: ta("who_we_are"), href: "/about" },
    { label: ta("history"), href: "/about/history" },
    { label: ta("liturgy"), href: "/about/liturgy" },
    { label: ta("traditions"), href: "/about/traditions" },
  ];

  const serviceItems = [
    { label: ts("baptism"), href: "/form/baptism" },
    { label: ts("wedding"), href: "/form/wedding" },
    { label: ts("new_member"), href: "/form/member_registration" },
    { label: ts("contact_priest"), href: "/form/contact" },
    { label: ts("bible_studies"), href: "/bible-studies" },
    { label: ts("sermons"), href: "/sermons" },
  ];

  const navItems = [
    { label: t("welcome"), href: "/welcome" },
    { label: t("visit"), href: "/visit" },
    { label: t("events"), href: "/events" },
    { label: t("campaigns"), href: "/give/campaigns" },
    { label: t("give"), href: "/give" },
    { label: t("live"), href: "/live" },
    { label: t("shop"), href: "/shop" },
  ];

  return (
    <nav className="hidden lg:flex items-center" aria-label="Primary navigation">
      <ServicesDropdown label={t("about")} items={aboutItems} />
      <ServicesDropdown label={t("services")} items={serviceItems} />
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href as Parameters<typeof Link>[0]["href"]}
          className="px-4 py-6 text-sm font-semibold uppercase tracking-wide text-[#002147] hover:text-[#1b75bc] transition-colors"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
