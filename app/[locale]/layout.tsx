import "../globals.css";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Navbar } from "../components/sections/layout/navbar";
import { MobileStickyCta } from "../components/sections/layout/mobileStickyCta";
import { CookieBanner } from "../components/cookieBanner";
import { Analytics } from "../components/analytics";
import { SITE_URL } from "../constants/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(SITE_URL),
    title: t("home.title"),
    description: t("home.description"),
    keywords: t.raw("keywords") as string[],
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: {
        "es-MX": `${SITE_URL}/es`,
        "en-US": `${SITE_URL}/en`,
      },
    },
    openGraph: {
      title: t("home.title"),
      description: t("home.description"),
      url: `${SITE_URL}/${locale}`,
      siteName: "DNM",
      type: "website",
      locale: locale === "es" ? "es_MX" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("home.title"),
      description: t("home.description"),
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable} style={{ colorScheme: "dark" }}>
      <body
        className={`${inter.className} antialiased bg-black relative overflow-x-clip font-sans`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          {children}
          <MobileStickyCta />
          <CookieBanner />
          <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
