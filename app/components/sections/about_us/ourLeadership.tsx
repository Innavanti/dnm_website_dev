import { useTranslations } from "next-intl";
import Image from "next/image";
import { GARNICA_LINKEDIN_URL } from "@/app/constants/constants";

export const OurLeadership = () => {
  const t = useTranslations("about_us.section_ourLeadership");

  const founder = {
    imageSrc: "/leadership/garnica.png",
    alt: t("cards_info.card_0.alt"),
    title: t("cards_info.card_0.title"),
    subtitle: t("cards_info.card_0.subtitle"),
    text: t("cards_info.card_0.text"),
    instagram: "https://www.instagram.com/arqui.jose.garnica/",
    linkedin: GARNICA_LINKEDIN_URL,
    roles: t("cards_info.card_0.roles"),
  };

  return (
    <section className="relative flex flex-col gap-8 bg-black mx-auto px-5 md:px-0 py-14 md:py-20 w-full">
      <div className="flex flex-col gap-3">
        <p className="eyebrow">{t("pre-title")}</p>
        <div className="flex md:flex-row flex-col justify-between items-start gap-5 w-full text-white">
          <h2 className="md:w-2/5 leading-tight">
            <span>{t("title.0")} </span>
            <span className="text-primary2-500">{t("title.1")} </span>
            <br />
            <span>{t("title.2")}</span>
          </h2>
          <p className="md:w-1/2 text-neutral2-300 text-base md:text-lg leading-relaxed">
            {t("text")}
          </p>
        </div>
      </div>

      {/* Single Founder Profile Card (Javier Martínez removed per user request, TikTok removed & alt fixed per Ficha 16) */}
      <article className="flex lg:flex-row flex-col bg-slate-950/60 mx-auto border border-white/15 rounded-2xl w-full max-w-5xl overflow-hidden text-white">
        <div className="relative w-full lg:w-5/12 aspect-4/5 lg:aspect-auto min-h-[340px]">
          <Image
            src={founder.imageSrc}
            alt={founder.alt}
            className="w-full h-full object-cover object-top"
            width={800}
            height={1000}
          />
        </div>

        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10 lg:w-7/12">
          <div className="flex flex-col gap-4">
            <h3 className="flex flex-col gap-1">
              <span className="font-semibold text-2xl md:text-3xl">
                {founder.title}
              </span>
              <span className="font-medium text-primary2-500 text-sm md:text-base uppercase tracking-wider">
                {founder.subtitle}
              </span>
            </h3>

            <p className="text-neutral2-300 text-base md:text-lg leading-relaxed">
              {founder.text}
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-4">
              {founder.linkedin && (
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn — ${founder.title}`}
                  className="flex justify-center items-center bg-black hover:bg-primary2-500 border border-white/20 rounded-full w-10 h-10 text-white transition-colors duration-200"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              )}

              <a
                href={founder.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram — ${founder.title}`}
                className="flex justify-center items-center bg-black hover:bg-primary2-500 p-2 border border-white/20 rounded-full w-10 h-10 transition-colors duration-200"
              >
                <Image
                  src="/icons/instagram.svg"
                  width={20}
                  height={20}
                  alt=""
                  className="w-5 h-5"
                />
              </a>

              <span className="font-medium text-neutral2-300 text-xs sm:text-sm uppercase tracking-wider">
                {founder.roles}
              </span>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};
