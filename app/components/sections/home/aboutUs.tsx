"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "../../button";
import Image from "next/image";
import { useRef } from "react";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";

export const AboutUs = () => {
  const t = useTranslations("home.section_about_us");
  const locale = useLocale();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { intersecting } = useElementIntersectsScreen(sectionRef);

  const Animation = {
    transformOrigin: "50% 60%",
    animation: "OpacityFrames ease-out",
    animationDuration: "0.45s",
    animationIterationCount: "1",
    animationFillMode: "backwards",
  };
  const AnimationImage = {
    transformOrigin: "50% 60%",
    animation: "ZoomOut ease-out",
    animationDuration: "0.65s",
    animationIterationCount: "1",
    animationFillMode: "backwards",
  };

  return (
    <section id="section-about-us">
      <div
        className="relative my-10 mx-auto h-fit text-white align-middle duration-300 w-full"
        ref={sectionRef}
      >
        {/* Content */}
        <div className="flex lg:flex-row flex-col drop-shadow-white w-full overflow-hidden">
          {/* Left Side - Text */}
          <div className="relative flex flex-col gap-5 md:gap-5 lg:gap-10 my-auto px-4 lg:px-0 py-10 w-full h-full">
            <h2
              className="relative flex flex-col mx-auto lg:p-3 w-4/5 lg:w-3/5 text-left"
              style={
                intersecting
                  ? {
                      ...Animation,
                      animationDelay: "0s",
                      fontSize: "clamp(1.75rem, 5vw, 40px)",
                    }
                  : { opacity: 0, fontSize: "clamp(1.75rem, 5vw, 40px)" }
              }
            >
              <span>{t("title.0")}</span>
              <span className="text-primary2-500">{t("title.1")}</span>
            </h2>

            <div
              className="flex flex-col items-center lg:items-start mx-auto w-full lg:w-3/5 text-white"
              style={
                intersecting
                  ? { ...Animation, animationDelay: "0.12s" }
                  : { opacity: 0 }
              }
            >
              <Button
                link={`/${locale}/about_us#section-leadership`}
                text={t("btn")}
                className="bg-primary2-500"
              />
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative lg:w-3/5 h-auto overflow-hidden ratio-square">
            <Image
              src="/home/graphic1_color.png"
              alt={t("image_alt")}
              className="w-full h-full object-cover ratio-square"
              width={1000}
              height={1000}
              style={
                intersecting
                  ? { ...AnimationImage, animationDelay: "0.1s" }
                  : { transform: "scale(120%)" }
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};
