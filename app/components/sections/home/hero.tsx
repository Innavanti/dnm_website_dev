"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import NoiseBackground from "../../noiseBackground";
import GlowBackground from "../../glowBackground";
import { ArrowRightUp } from "../../icons/icons";
import { ConferenceModalTrigger } from "../../conferenceModalTrigger";
import { trackEvent } from "@/app/lib/analytics";

const fastFade = (delaySeconds: number) => ({
  animation: "OpacityFrames 0.35s ease-out 1 backwards",
  animationDelay: `${delaySeconds}s`,
});

export const Hero = () => {
  const t = useTranslations("home.section_hero");

  return (
    <>
      <ConferenceModalTrigger />
      <section
        id="section-hero"
        className="relative flex flex-col justify-center items-center pt-24 pb-16 md:py-28 w-full min-h-[92svh] overflow-hidden"
      >
        {/* Noise Background */}
        <div
          aria-hidden="true"
          className="inset-0 absolute w-full h-full pointer-events-none"
        >
          <NoiseBackground />
        </div>

        {/* Glow Background */}
        <div
          aria-hidden="true"
          className="inset-0 absolute w-full h-full pointer-events-none"
        >
          <GlowBackground />
        </div>

        {/* Content */}
        <div className="z-10 relative flex flex-col gap-6 px-5 lg:px-0 mx-auto w-full lg:w-3/4">
          {/* Decorative Isotype */}
          <div style={fastFade(0.05)}>
            <Image
              src="/branding/isotipo.svg"
              alt=""
              height={160}
              width={160}
              className="opacity-55 w-28 sm:w-36 lg:w-44 h-auto object-contain"
              priority
            />
          </div>

          {/* Eyebrow */}
          <p
            className="eyebrow mt-6 md:mt-10 text-primary2-400"
            style={fastFade(0.12)}
          >
            {t("eyebrow")}
          </p>

          {/* Single Page H1 */}
          <h1
            className="font-semibold text-white text-4xl sm:text-5xl lg:text-6xl 2xl:text-7xl tracking-tight leading-tight"
            style={fastFade(0.18)}
          >
            {t("title")}
          </h1>

          {/* Subtitle */}
          <p
            className="max-w-2xl text-neutral2-200 text-base sm:text-lg lg:text-xl leading-relaxed"
            style={fastFade(0.24)}
          >
            {t("text")}
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap items-center gap-4 mt-6"
            style={fastFade(0.3)}
          >
            <Link
              href="#section-contact-form"
              onClick={() => trackEvent("click_agendar", { location: "hero" })}
              className="group flex flex-row items-center gap-2.5 bg-primary2-500 hover:bg-primary2-600 px-6 py-3.5 rounded-xl font-semibold text-white text-sm sm:text-base uppercase transition-colors duration-200"
            >
              <span>{t("buttons.0")}</span>
              <ArrowRightUp
                size={11}
                className="my-auto group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-200"
                strokeWidth={5}
              />
            </Link>

            <Link
              href="#section-cases"
              onClick={() => trackEvent("view_casos", { location: "hero_cta" })}
              className="flex flex-row items-center gap-2 hover:bg-primary2-500 px-6 py-3.5 border border-primary2-500 rounded-xl font-medium text-white text-sm sm:text-base uppercase transition-colors duration-200"
            >
              <span>{t("buttons.1")}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
