"use client";

import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { Link } from "@/i18n/navigation";

type Item = { label: string; href: string };

export default function ServicesDropdown({
  label,
  items,
}: {
  label: string;
  items: Item[];
}) {
  return (
    <Popover className="relative">
      <PopoverButton className="flex items-center gap-1 px-4 py-6 text-sm font-semibold uppercase tracking-wide text-[#002147] hover:text-[#1b75bc] transition-colors outline-none focus-visible:text-[#1b75bc]">
        {label}
        <ChevronDownIcon className="h-3 w-3" />
      </PopoverButton>
      <PopoverPanel className="absolute left-0 top-full z-50 min-w-48 border-t-2 border-[#1b75bc] bg-white shadow-lg">
        {({ close }) => (
          <>
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href as Parameters<typeof Link>[0]["href"]}
                onClick={() => close()}
                className="block px-5 py-3 text-sm text-[#002147] hover:bg-[#1b75bc] hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </>
        )}
      </PopoverPanel>
    </Popover>
  );
}
