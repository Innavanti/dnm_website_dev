import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "../components/sections/home/hero";
import { SectionSeparator } from "../components/sectionSeparator";
import { Problem } from "../components/sections/home/problem";
import { Introduction } from "../components/sections/home/introduction";
import { WhoIsItFor } from "../components/sections/home/whoIsItFor";
import { Method } from "../components/sections/home/method";
import { AboutUs } from "../components/sections/home/aboutUs";
import { StrategicCases } from "../components/sections/home/strategicCases";
import { BannerGlow } from "../components/sections/home/footerGlow";
import { Faq } from "../components/sections/home/faq";
import { ContactForm } from "../components/sections/home/contactForm";
import { Footer } from "../components/sections/layout/footer";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  INSTAGRAM_URL,
  SITE_URL,
  TIKTOK_URL,
} from "../constants/constants";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.home" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: {
        "es-MX": `${SITE_URL}/es`,
        "en-US": `${SITE_URL}/en`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${SITE_URL}/${locale}`,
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

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "DNM",
    description:
      locale === "en"
        ? "Strategic direction consultancy for Executive Personal Branding for the C-Suite."
        : "Consultora de dirección estratégica de Executive Personal Branding para C-Suite.",
    slogan: locale === "en" ? "Your brand, directed." : "Tu marca, dirigida.",
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/branding/isotipo.svg`,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    areaServed: "Latin America",
    sameAs: [INSTAGRAM_URL, TIKTOK_URL],
  };

  return (
    <main className="relative bg-black overflow-x-hidden font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 01 · Hero */}
      <Hero />

      <div className="relative flex flex-col gap-4 bg-black overflow-x-hidden">
        <SectionSeparator />

        {/* 02 · El problema */}
        <div className="lg:mx-auto w-full lg:w-3/4">
          <Problem />
        </div>

        <SectionSeparator />

        {/* 03 · Autoridad adentro. Dirección afuera. */}
        <div className="lg:mx-auto w-full lg:w-3/4">
          <Introduction />
        </div>

        {/* 04 · Para quién es DNM (reemplaza Dirección dual) */}
        <div className="lg:mx-auto w-full lg:w-3/4">
          <WhoIsItFor />
        </div>

        {/* 05 · El método DNM */}
        <div className="lg:mx-auto w-full lg:w-3/4">
          <Method />
        </div>

        {/* 06 · Detrás de cada marca que funciona… */}
        <AboutUs />

        {/* 07 · Casos estratégicos */}
        <div id="section-cases" className="xl:px-16">
          <StrategicCases />
        </div>

        {/* 08 · Manifiesto (Lo que eres merece ser visto) */}
        <div className="lg:mx-auto w-full lg:w-3/4">
          <BannerGlow />
        </div>

        {/* 09 · Preguntas frecuentes */}
        <div className="lg:mx-auto w-full lg:w-3/4">
          <Faq />
        </div>

        {/* 10 · Contacto + formulario */}
        <div id="section-contact-form">
          <ContactForm />
        </div>

        {/* 11 · Footer global */}
        <Footer />
      </div>
    </main>
  );
}
