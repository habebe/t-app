import "./globals.css";
import { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import MainHeader from "@/app/[locale]/components/header/main_header";
import MainFooter from "@/app/[locale]/components/footer/main_footer";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("title"),
    description: t("description"),
    referrer: "origin-when-cross-origin",
    keywords: [
      "Ethiopian Orthodox Church",
      "Ethiopian Orthodox Tewahedo Church",
      "EOTC",
      "Holy Trinity Ethiopian Orthodox Church",
      "Ethiopian church Garland Texas",
      "Ethiopian church Dallas",
      "Ethiopian church DFW",
      "Ethiopian Orthodox Tewahedo Church Garland Texas",
      "Tewahedo church Dallas Fort Worth",
      "EOTC DFW",
      "Orthodox Christian worship",
      "Ethiopian Christian community",
      "Ge'ez liturgy",
      "Divine liturgy",
      "Amharic church service",
      "Ethiopian community Garland TX",
      "Ethiopian diaspora Texas",
      "East African church Dallas",
      "Ethiopian church near me",
      "Mass schedule Garland TX",
      "Orthodox confession schedule",
    ],
    authors: [{ name: "The Church" }],
    other: {
      "content-language": locale,
    },
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "es" | "am" | "ar" | "ti")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <MainHeader />
          <main>{children}</main>
          <MainFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
