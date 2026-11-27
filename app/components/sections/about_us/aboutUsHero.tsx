"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowSimpleDown, LongArrow } from "../../icons/icons";
import NoiseBackground from "../../noiseBackground";
import GlowBackground from "../../glowBackground";
import { ConferenceModalTrigger } from "../../conferenceModalTrigger";

const fastFade = (delaySeconds: number) => ({
  animation: "OpacityFrames 0.35s ease-out 1 backwards",
  animationDelay: `${delaySeconds}s`,
});

export const AboutUsHero = () => {
  const t = useTranslations("about_us.section_hero");

  return (
    <>
      <ConferenceModalTrigger />
      <section className="relative flex flex-col justify-between items-center pt-24 pb-10 md:pt-28 md:pb-12 w-full min-h-[92svh] overflow-hidden">
        {/* Backgrounds */}
        <div
          aria-hidden="true"
          className="inset-0 absolute w-full h-full pointer-events-none"
        >
          <NoiseBackground />
        </div>
        <div
          aria-hidden="true"
          className="inset-0 absolute w-full h-full pointer-events-none"
        >
          <GlowBackground left />
        </div>

        {/* Main Content */}
        <div className="z-10 relative flex md:flex-row flex-col-reverse justify-center md:justify-between items-center gap-8 mx-auto px-5 md:px-0 w-full md:w-11/12 lg:w-3/4 my-auto">
          {/* Text */}
          <div className="flex flex-col justify-center w-full md:w-7/12">
            <div className="mb-4 w-fit" style={fastFade(0.05)}>
              <p className="flex flex-row items-center gap-2.5 bg-black/40 px-4 py-2 border border-primary2-500 rounded-full w-fit text-xs sm:text-sm uppercase tracking-wider">
                <span
                  aria-hidden="true"
                  className="bg-primary2-500 rounded-full w-2.5 h-2.5 shrink-0"
                />
                <span className="text-white">{t("pre-title")}</span>
              </p>
            </div>

            <h1
              className="mb-5 font-semibold text-white text-3xl sm:text-5xl lg:text-6xl leading-tight"
              style={fastFade(0.12)}
            >
              <span>{t("title.0")}</span>
              <span className="text-primary2-500">{t("title.1")}</span>
            </h1>

            <p
              className="mb-8 max-w-xl text-neutral2-200 text-base md:text-xl leading-relaxed"
              style={fastFade(0.18)}
            >
              {t("text")}
            </p>

            {/* Buttons */}
            <div
              className="flex sm:flex-row flex-col gap-4"
              style={fastFade(0.24)}
            >
              <Link
                href="#section-who-we-are"
                className="group flex flex-row justify-center items-center gap-2 bg-primary2-500 hover:bg-primary2-600 px-6 py-3.5 rounded-xl font-semibold text-white text-sm md:text-base text-center uppercase transition-colors duration-200"
              >
                <span>{t("buttons.0")}</span>
                <LongArrow className="my-auto rotate-90 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                href="#section-leadership"
                className="group flex flex-row justify-center items-center gap-2 bg-black/60 hover:bg-primary2-500 px-6 py-3.5 border border-primary2-500 rounded-xl font-medium text-white text-sm md:text-base text-center uppercase transition-colors duration-200"
              >
                <span>{t("buttons.1")}</span>
                <LongArrow className="my-auto rotate-90 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>

          {/* Circular Emblem */}
          <div
            className="flex justify-center items-center w-3/5 sm:w-1/2 md:w-5/12"
            style={fastFade(0.08)}
          >
            <div className="relative w-full max-w-[260px] md:max-w-[320px] aspect-square">
              <svg
                aria-hidden="true"
                className="z-0 absolute inset-0 opacity-50 w-full h-full overflow-visible pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <radialGradient id="aboutHeroGlow">
                    <stop offset="0%" stopColor="#f9f0ea" stopOpacity="0.7" />
                    <stop
                      offset="40%"
                      stopColor="var(--color-primary2-500, #c77826)"
                      stopOpacity="0.3"
                    />
                    <stop
                      offset="100%"
                      stopColor="transparent"
                      stopOpacity="0"
                    />
                  </radialGradient>
                </defs>
                <circle cx="50%" cy="50%" r="60%" fill="url(#aboutHeroGlow)" />
              </svg>

              <Image
                src="/branding/circular_logo.svg"
                alt=""
                width={600}
                height={600}
                className="inset-0 absolute w-full h-full"
                style={{
                  maskImage:
                    "radial-gradient(circle, black 50%, transparent 30%)",
                  WebkitMaskImage:
                    "radial-gradient(circle, black 50%, transparent 30%)",
                }}
              />
              <Image
                src="/branding/circular_logo.svg"
                alt=""
                width={600}
                height={600}
                className="inset-0 absolute w-full h-full animate-spin"
                style={{
                  maskImage:
                    "radial-gradient(circle, transparent 50%, black 30%)",
                  WebkitMaskImage:
                    "radial-gradient(circle, transparent 50%, black 30%)",
                  animationDuration: "45s",
                  transformOrigin: "center",
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="z-10 relative flex flex-col items-center gap-4 mt-8 px-5 md:px-0 w-full md:w-11/12 lg:w-3/4">
          <div className="bg-white/15 w-full h-px" />
          <div className="flex flex-row justify-between items-center gap-4 w-full text-neutral2-400 text-xs sm:text-sm">
            <Link
              href="#section-who-we-are"
              className="group flex flex-row items-center gap-2 hover:text-white transition-colors duration-200"
            >
              <span>{t("footer.meet_us")}</span>
              <ArrowSimpleDown
                className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform duration-200"
                color="var(--color-primary2-500)"
              />
            </Link>
            <div className="flex sm:flex-row flex-col items-end sm:items-center gap-1 sm:gap-5">
              <span>{t("footer.personal_branding")}</span>
              <span
                aria-hidden="true"
                className="hidden sm:block bg-neutral2-500 rounded-full w-1 h-1"
              />
              <span>{t("footer.business_branding")}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
