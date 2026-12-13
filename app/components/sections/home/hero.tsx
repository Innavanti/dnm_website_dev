"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import NoiseBackground from "../../noiseBackground";
import GlowBackground from "../../glowBackground";
import { ArrowRightUp } from "../../icons/icons";
import { ConferenceModalTrigger } from "../../conferenceModalTrigger";
import { trackEvent } from "@/app/lib/analytics";

export const Hero = () => {
  const t = useTranslations("home.section_hero");

  const AnimationA = {
    transformOrigin: "50% 60%",
    animation: "OpacityFrames ease-out",
    animationDuration: "0.45s",
    animationIterationCount: "1",
    animationFillMode: "backwards",
  };

  return (
    <>
      <ConferenceModalTrigger />
      <div className="relative">
        {/* -------------------- ACTUAL CONTENT (Fixed parallax matching c513e05) -------------------- */}
        <div className="top-0 left-0 fixed lg:px-0 w-screen h-[97svh]">
          <section className="top-0 px-4 lg:px-0 lg:w-3/4 relative flex flex-col justify-around items-center py-10 md:py-20 lg:pt-20 lg:pb-10 xl:pb-5 mx-auto h-full">
            {/* Noise Background */}
            <div
              aria-hidden="true"
              className="top-0 absolute w-screen h-screen object-fill pointer-events-none"
            >
              <NoiseBackground />
            </div>

            {/* Glow Background */}
            <div
              aria-hidden="true"
              className="top-0 left-0 absolute w-screen h-screen object-fill pointer-events-none"
            >
              <GlowBackground />
            </div>

            {/* Content */}
            <div className="relative flex flex-col 2xl:gap-7 w-full">
              {/* Isotype */}
              <div
                style={{
                  ...AnimationA,
                  animationDelay: "0.08s",
                }}
              >
                <Image
                  src="/branding/isotipo.svg"
                  alt=""
                  height={200}
                  width={200}
                  className="opacity-50 w-2/5 lg:w-1/4 h-auto object-contain duration-300"
                  priority
                />
              </div>

              {/* Eyebrow (preserves c513e05 uppercase 2-line display styling) */}
              <p
                className="flex flex-col mt-20 font-bold lg:font-semibold text-white uppercase leading-[1.4] xl:leading-15 2xl:leading-18"
                style={{
                  ...AnimationA,
                  animationDelay: "0.18s",
                }}
              >
                <span className="text-2xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
                  {t("title.0")}
                </span>
                <span className="text-2xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
                  {t("title.1")}
                </span>
              </p>

              {/* Subtitle / Single H1 */}
              <div
                className="flex flex-col gap-4 mt-3 w-full"
                style={{
                  ...AnimationA,
                  animationDelay: "0.28s",
                }}
              >
                <h1 className="w-full font-normal text-primary2-500 text-4xl normal-case">
                  {t("subtitle")}
                </h1>

                <p className="lg:text-xl">{t("text")}</p>
              </div>

              {/* Buttons */}
              <div
                className="flex flex-row gap-5 mt-18 w-full items-center"
                style={{
                  ...AnimationA,
                  animationDelay: "0.38s",
                }}
              >
                <Link
                  href="#section-contact-form"
                  onClick={() => trackEvent("click_agendar", { location: "hero" })}
                  className="group flex flex-row items-center gap-2 bg-primary2-500 hover:bg-primary2-700 px-5 py-2 rounded-xl text-white uppercase duration-300"
                >
                  <span>{t("buttons.0")}</span>
                  <ArrowRightUp
                    size={10}
                    className="my-auto group-hover:-translate-y-1 group-hover:translate-x-1 duration-300"
                    strokeWidth={5}
                  />
                </Link>
                <Link
                  href="#section-cases"
                  onClick={() =>
                    trackEvent("view_casos", { location: "hero_cta" })
                  }
                  className="flex flex-row items-center gap-2 hover:bg-primary2-500 px-5 py-2 border border-primary2-500 rounded-xl text-white uppercase duration-300"
                >
                  <span>{t("buttons.1")}</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};
