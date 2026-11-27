"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRightUp } from "../../icons/icons";
import { trackEvent } from "@/app/lib/analytics";

export const FinalCta = () => {
  const t = useTranslations("about_us.section_final_cta");
  const locale = useLocale();

  return (
    <section className="relative flex flex-col items-center bg-black py-16 md:py-24 w-full overflow-hidden">
      <div className="z-10 relative flex flex-col items-center gap-8 px-5 w-full lg:w-3/4 max-w-4xl text-white text-center">
        <Image
          src="/branding/isotipo.svg"
          alt=""
          width={80}
          height={80}
          className="w-16 md:w-20 h-auto"
        />

        <h2
          className="w-full font-semibold uppercase leading-tight"
          style={{
            fontSize: "clamp(1.9rem, 7.5vw, 4rem)",
            wordBreak: "normal",
            overflowWrap: "normal",
            hyphens: "none",
          }}
        >
          <span>{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
          <span>{t("title.2")}</span>
        </h2>

        <p className="max-w-2xl text-neutral2-400 text-base md:text-xl">
          {t("text")}
        </p>

        <div className="flex sm:flex-row flex-col justify-center items-center gap-4 w-full sm:w-auto uppercase">
          <Link
            href={`/${locale}#section-contact-form`}
            onClick={() =>
              trackEvent("click_agendar", { location: "about_final_cta" })
            }
            className="group flex flex-row justify-center items-center gap-2.5 bg-primary2-500 hover:bg-primary2-600 px-8 py-4 rounded-xl w-full sm:w-auto font-semibold text-white text-sm md:text-base transition-colors duration-200"
          >
            <span>{t("buttons.0")}</span>
            <ArrowRightUp
              size={13}
              strokeWidth={4}
              className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </Link>

          <Link
            href={`/${locale}#section-cases`}
            className="group flex flex-row justify-center items-center gap-2.5 hover:bg-primary2-500 px-8 py-4 border border-primary2-500 rounded-xl w-full sm:w-auto text-white text-sm md:text-base transition-colors duration-200"
          >
            <span>{t("buttons.1")}</span>
            <ArrowRightUp
              size={13}
              strokeWidth={4}
              className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </Link>
        </div>
      </div>

      {/* Decorative bottom glow */}
      <svg
        aria-hidden="true"
        className="bottom-0 left-1/2 -translate-x-1/2 z-0 absolute w-full max-w-4xl h-48 overflow-visible pointer-events-none"
      >
        <defs>
          <radialGradient id="radialGlowFinalCta" cx="50%" cy="100%" r="70%">
            <stop offset="0%" stopColor="#c77826" stopOpacity="0.35" />
            <stop offset="75%" stopColor="#9f6637" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse
          cx="50%"
          cy="100%"
          rx="60%"
          ry="100%"
          fill="url(#radialGlowFinalCta)"
        />
      </svg>
    </section>
  );
};

