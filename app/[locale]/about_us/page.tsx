import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/app/components/sections/layout/footer";
import { AboutUsHero } from "@/app/components/sections/about_us/aboutUsHero";
import { OurClientsBanner } from "@/app/components/sections/about_us/ourClientsBanner";
import { OurLeadership } from "@/app/components/sections/about_us/ourLeadership";
import { OurPhilosophy } from "@/app/components/sections/about_us/ourPhilosophy";
import { WhoAreWe } from "@/app/components/sections/about_us/whoAreWe";
import { Method } from "@/app/components/sections/home/method";
import { SectionSeparator } from "@/app/components/sectionSeparator";
import { SITE_URL } from "@/app/constants/constants";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.about_us" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${SITE_URL}/${locale}/about_us`,
      languages: {
        "es-MX": `${SITE_URL}/es/about_us`,
        "en-US": `${SITE_URL}/en/about_us`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${SITE_URL}/${locale}/about_us`,
      type: "website",
      locale: locale === "es" ? "es_MX" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function AboutUsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="justify-center items-center bg-black dark:bg-black overflow-x-hidden font-sans">
      {/* 01 · Hero */}
      <AboutUsHero />

      <SectionSeparator />

      {/* 02 · Quiénes somos */}
      <section id="section-who-we-are" className="px-2 lg:px-0 w-full">
        <div className="lg:mx-auto lg:w-3/4">
          <WhoAreWe />
        </div>
      </section>

      {/* 03 · Filosofía */}
      <section className="px-2 lg:px-0" id="section-our-philosophy">
        <div className="lg:mx-auto lg:w-3/4">
          <OurPhilosophy />
        </div>
      </section>

      {/* 04 · Liderazgo (Solo Arq. José Garnica) */}
      <section className="relative px-2 lg:px-0" id="section-leadership">
        <div className="lg:mx-auto lg:w-3/4">
          <OurLeadership />
        </div>
      </section>

      {/* 05 · El método DNM */}
      <section className="relative px-2 lg:px-0" id="section-method-about">
        <div className="lg:mx-auto lg:w-3/4">
          <Method />
        </div>
      </section>

      {/* 06 · Clientes */}
      <div id="section-our-clients">
        <OurClientsBanner />
      </div>

      {/* 07 & 08 · CTA final original con glow animado + Footer */}
      <Footer showCta />
    </main>
  );
}
