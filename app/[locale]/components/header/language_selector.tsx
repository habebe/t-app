"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { GlobeAltIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "am", label: "አማርኛ" },
  { code: "ti", label: "ትግርኛ" },
  { code: "ar", label: "العربية" },
  { code: "es", label: "Español" },
];

export default function LanguageSelector() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const current = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

  function switchLocale(code: string) {
    router.replace(pathname, { locale: code });
  }

  return (
    <Menu as="div" className="relative">
      <MenuButton className="flex items-center gap-1.5 text-sm text-white hover:text-[#1b75bc] transition-colors py-1">
        <GlobeAltIcon className="h-4 w-4" />
        <span>{current.label}</span>
        <ChevronDownIcon className="h-3 w-3" />
      </MenuButton>

      <MenuItems className="absolute right-0 mt-1 w-36 origin-top-right rounded bg-white shadow-lg ring-1 ring-black/5 focus:outline-none z-50">
        {LANGUAGES.map((lang) => (
          <MenuItem
            key={lang.code}
            as="button"
            onClick={() => switchLocale(lang.code)}
            className={`w-full px-4 py-2 text-left text-sm text-gray-700 data-[focus]:bg-[#1b75bc] data-[focus]:text-white ${
              locale === lang.code ? "font-semibold text-[#002147]" : ""
            }`}
          >
            {lang.label}
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
