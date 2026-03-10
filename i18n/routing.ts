import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es", "am", "ar", "ti"],
  defaultLocale: "en",
});
