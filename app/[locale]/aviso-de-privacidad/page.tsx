import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/app/components/sections/layout/footer";
import {
  LEGAL_ADDRESS,
  LEGAL_ENTITY_NAME,
  SITE_URL,
} from "@/app/constants/constants";

interface PrivacySectionItem {
  heading: string;
  body?: string;
  body_default?: string;
  body_with_entity?: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.privacy" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${SITE_URL}/${locale}/aviso-de-privacidad`,
      languages: {
        "es-MX": `${SITE_URL}/es/aviso-de-privacidad`,
        "en-US": `${SITE_URL}/en/aviso-de-privacidad`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${SITE_URL}/${locale}/aviso-de-privacidad`,
      type: "website",
      locale: locale === "es" ? "es_MX" : "en_US",
    },
  };
}

export default async function PrivacyNoticePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "privacy_notice" });
  const sections = t.raw("sections") as PrivacySectionItem[];

  const renderSectionBody = (sec: PrivacySectionItem, index: number) => {
    if (index === 0) {
      if (LEGAL_ENTITY_NAME && sec.body_with_entity) {
        const addressPart = LEGAL_ADDRESS
          ? locale === "es"
            ? `, con domicilio en ${LEGAL_ADDRESS}`
            : `, with registered address at ${LEGAL_ADDRESS}`
          : "";
        return sec.body_with_entity
          .replace("{entity}", LEGAL_ENTITY_NAME)
          .replace("{addressPart}", addressPart);
      }
      return sec.body_default || "";
    }
    return sec.body || "";
  };

  return (
    <main className="bg-black min-h-screen overflow-x-hidden font-sans text-white">
      <article className="flex flex-col gap-8 mx-auto px-5 pt-28 pb-20 w-full max-w-3xl">
        <header className="flex flex-col gap-3 pb-6 border-b border-white/15">
          <p className="prologue-title">{t("eyebrow")}</p>
          <h1 className="font-semibold text-white text-3xl sm:text-4xl lg:text-5xl">
            {t("title")}
          </h1>
        </header>

        <div className="flex flex-col gap-6 text-neutral2-200 text-base leading-relaxed">
          {sections.map((sec, idx) => (
            <section key={`privacy-sec-${idx}`} className="flex flex-col gap-1.5">
              <h2
                className="font-semibold text-white text-lg sm:text-xl normal-case"
                style={{
                  fontSize: "1.25rem",
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {sec.heading}
              </h2>
              <p className="text-neutral2-300">{renderSectionBody(sec, idx)}</p>
            </section>
          ))}
        </div>

        <p className="pt-4 border-t border-white/10 text-neutral2-400 text-sm">
          {t("updated")}
        </p>
      </article>

      <Footer />
    </main>
  );
}

