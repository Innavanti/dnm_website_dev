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
    <main className="relative justify-center items-center bg-black dark:bg-black font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 01 · Hero (Fixed parallax preserving exact c513e05 original design) */}
      <section id="section-hero">
        <Hero />
      </section>

      {/* -------------------- FILLER -------------------- */}
      <div
        className="relative h-[97svh] pointer-events-none"
        id="hero-filler"
      />

      <div className="z-10 relative flex flex-col gap-10 bg-black overflow-x-hidden">
        <div className="px-2 lg:px-0">
          <SectionSeparator />
        </div>

        {/* 02 · El problema */}
        <div className="px-2 lg:px-0 w-full">
          <div className="lg:mx-auto lg:w-3/4">
            <Problem />
          </div>
        </div>

        {/* 03 · Autoridad adentro. Dirección afuera. */}
        <div className="px-2 lg:px-0 w-full">
          <div className="lg:mx-auto lg:w-3/4">
            <Introduction />
          </div>
        </div>

        {/* 04 · Para quién es DNM (reemplaza Dirección dual) */}
        <div className="px-2 lg:px-0">
          <div className="lg:mx-auto lg:w-3/4">
            <WhoIsItFor />
          </div>
        </div>

        {/* 05 · El método DNM */}
        <div className="relative px-2 lg:px-0">
          <div className="lg:mx-auto lg:w-3/4">
            <Method />
          </div>
        </div>

        {/* 06 · Detrás de cada marca que funciona… */}
        <div>
          <AboutUs />
        </div>

        {/* 07 · Casos estratégicos */}
        <div className="px-2 lg:px-0 pt-10" id="section-cases">
          <div className="xl:px-25">
            <StrategicCases />
          </div>
        </div>

        {/* 08 · Manifiesto (Lo que eres merece ser visto.) */}
        <div className="px-2 lg:px-0">
          <div className="lg:mx-auto lg:w-3/4">
            <BannerGlow />
          </div>
        </div>

        {/* 09 · Preguntas frecuentes */}
        <div className="px-2 lg:px-0">
          <div className="lg:mx-auto lg:w-3/4">
            <Faq />
          </div>
        </div>

        {/* 10 · Contacto + formulario */}
        <div id="section-contact-form">
          <ContactForm />
        </div>

        {/* 11 · Footer */}
        <Footer />
      </div>
    </main>
  );
}
