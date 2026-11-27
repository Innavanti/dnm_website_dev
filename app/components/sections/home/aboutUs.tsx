"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";
import { ArrowRightUp } from "../../icons/icons";

export const AboutUs = () => {
  const t = useTranslations("home.section_about_us");
  const locale = useLocale();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { intersecting } = useElementIntersectsScreen(sectionRef);

  return (
    <section id="section-about-us">
      <div
        ref={sectionRef}
        className="relative my-6 mx-auto w-full text-white"
      >
        <div className="flex lg:flex-row flex-col items-center w-full overflow-hidden">
          {/* Left Side - Text */}
          <div className="relative flex flex-col gap-6 lg:gap-8 px-5 lg:px-12 py-10 lg:w-1/2">
            <h2
              className="flex flex-col mx-auto w-full lg:w-4/5 text-2xl sm:text-3xl lg:text-4xl text-left leading-snug"
              style={
                intersecting
                  ? { animation: "OpacityFrames 0.35s ease-out 1 backwards" }
                  : { opacity: 0 }
              }
            >
              <span>{t("title.0")}</span>
              <span className="text-primary2-500">{t("title.1")}</span>
            </h2>

            <div
              className="flex flex-col items-start mx-auto w-full lg:w-4/5"
              style={
                intersecting
                  ? {
                      animation: "OpacityFrames 0.35s ease-out 1 backwards",
                      animationDelay: "0.1s",
                    }
                  : { opacity: 0 }
              }
            >
              {/* Secondary outline button per Ficha 11 */}
              <Link
                href={`/${locale}/about_us#section-leadership`}
                className="group flex flex-row items-center gap-3 bg-transparent hover:bg-primary2-500 px-8 py-4 border-2 border-primary2-500 rounded-xl font-semibold text-white text-sm md:text-base uppercase transition-colors duration-200"
              >
                <span>{t("btn")}</span>
                <ArrowRightUp
                  strokeWidth={4}
                  size={14}
                  className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </Link>
            </div>
          </div>

          {/* Right Side - Architectural Image */}
          <div className="relative w-full lg:w-1/2 overflow-hidden aspect-square max-h-[560px]">
            <Image
              src="/home/graphic1_color.png"
              alt={t("image_alt")}
              className="w-full h-full object-cover"
              width={1000}
              height={1000}
              style={
                intersecting
                  ? { animation: "ZoomOut 0.5s ease-out 1 backwards" }
                  : { transform: "scale(105%)" }
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};
