"use client";

import { useTranslations } from "next-intl";
import { Compass } from "../../icons/icons";
import Image from "next/image";
import { useRef } from "react";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";

export const Introduction = () => {
  const t = useTranslations("home.section_introduction");
  const sectionRef = useRef<HTMLElement>(null);
  const { intersecting } = useElementIntersectsScreen(sectionRef);

  const AnimationA = {
    transformOrigin: "50% 60%",
    animation: "OpacityFrames ease-out",
    animationDuration: "0.45s",
    animationIterationCount: "1",
    animationFillMode: "backwards",
  };

  const AnimationB = {
    transformOrigin: "50% 60%",
    animation: "GrowInHorizontal ease-out",
    animationDuration: "0.5s",
    animationIterationCount: "1",
    animationFillMode: "backwards",
  };

  const bulletPoints = [
    { icon: <Compass strokeWidth={0.2} size={20} className="w-5 h-5" /> },
    {
      icon: (
        <Image
          alt=""
          height={20}
          width={20}
          src="/icons/chromeWhite.svg"
          className="w-5 h-5"
        />
      ),
    },
    {
      icon: (
        <Image
          alt=""
          height={20}
          width={20}
          src="/icons/infinityWhite.svg"
          className="w-5 h-5"
        />
      ),
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col justify-around items-center gap-7 xl:gap-9 bg-black mx-auto px-4 md:px-0 pt-8 pb-20 w-full h-full"
    >
      {/* Title */}
      <div
        className="flex flex-col gap-7 md:mr-auto w-full md:w-2/3 lg:w-3/5 text-neutral2-100"
        style={
          intersecting
            ? { ...AnimationA, animationDelay: "0s" }
            : { opacity: 0 }
        }
      >
        <h2 className="font-semibold text-3xl sm:text-4xl md:text-5xl">
          <span>{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
          <span>{t("title.2")}</span>
        </h2>
        <p className="text-lg md:text-xl">{t("paragraph1")}</p>
      </div>

      {/* Decorative divisor */}
      <div className="mr-auto w-full md:w-1/2 lg:w-3/5 h-0.5">
        <div
          className="bg-primary2-500/30 h-full"
          style={
            intersecting
              ? { ...AnimationB, animationDelay: "0.1s" }
              : { width: 0 }
          }
        />
      </div>

      {/* Bullet Points */}
      <div
        className="flex lg:flex-row flex-col gap-10 mb-5 xl:mb-10 w-full h-1/3 text-white"
        style={
          intersecting
            ? { ...AnimationA, animationDelay: "0.2s" }
            : { opacity: 0 }
        }
      >
        {bulletPoints.map(({ icon }, index) => (
          <BulletPoint
            key={`bulletPoint-${index}`}
            icon={icon}
            title={t(`bullet_points.titles.${index}`)}
            text={t(`bullet_points.texts.${index}`)}
          />
        ))}
      </div>

      {/* Quote */}
      <div
        className="flex xl:flex-row flex-col xl:justify-center gap-3 sm:gap-5 w-full lg:w-2/3 font-bold text-2xl lg:text-4xl"
        style={
          intersecting
            ? { ...AnimationA, animationDelay: "0.3s" }
            : { opacity: 0 }
        }
      >
        <p className="w-full text-neutral2-100 text-center xl:text-right">
          <span>{t("quote1")}</span>
        </p>

        <p
          className="w-full text-center xl:text-left sm:text-nowrap"
          style={
            intersecting
              ? { ...AnimationA, animationDelay: "0.38s" }
              : { opacity: 0 }
          }
        >
          <span>{t("quote2.0")}</span>
          <span className="text-primary2-500">{t("quote2.1")}</span>
        </p>
      </div>
    </section>
  );
};

const BulletPoint = ({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) => {
  return (
    <p className="group relative flex flex-row lg:flex-col gap-4 w-full lg:h-fit">
      <span className="bg-slate-900 p-2 border-2 border-primary2-500 rounded w-10 h-10 group-hover:-translate-y-2 duration-300 shrink-0">
        {icon}
      </span>
      <span className="flex flex-col gap-1.5 lg:gap-4 w-full">
        <span className="lg:my-auto w-full lg:h-fit font-semibold text-xl lg:text-2xl xl:text-3xl">
          {title}
        </span>
        <span className="my-auto w-full lg:h-fit text-md text-neutral2-500 lg:text-lg">
          {text}
        </span>
      </span>
    </p>
  );
};
