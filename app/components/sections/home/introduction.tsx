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

  const fadeStyle = (delay: number) =>
    intersecting
      ? {
          animation: "OpacityFrames 0.35s ease-out 1 backwards",
          animationDelay: `${delay}s`,
        }
      : { opacity: 0 };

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
      className="relative flex flex-col justify-around items-center gap-8 bg-black mx-auto px-5 lg:px-0 py-12 md:py-20 w-full"
    >
      {/* Title */}
      <div
        className="flex flex-col gap-5 md:mr-auto w-full md:w-4/5 lg:w-3/4 text-neutral2-100"
        style={fadeStyle(0)}
      >
        <h2 className="font-semibold text-3xl sm:text-4xl lg:text-5xl">
          <span>{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
          <span>{t("title.2")}</span>
        </h2>
        <p className="text-neutral2-300 text-base md:text-xl leading-relaxed">
          {t("paragraph1")}
        </p>
      </div>

      {/* Decorative divider */}
      <div className="mr-auto w-full md:w-1/2 lg:w-3/5 h-0.5">
        <div
          className="bg-primary2-500/40 h-full"
          style={
            intersecting
              ? {
                  animation: "GrowInHorizontal 0.4s ease-out 1 backwards",
                  animationDelay: "0.08s",
                }
              : { width: 0 }
          }
        />
      </div>

      {/* Bullet Points */}
      <div
        className="gap-8 grid grid-cols-1 lg:grid-cols-3 w-full text-white"
        style={fadeStyle(0.12)}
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

      {/* Closing Quote */}
      <div
        className="flex sm:flex-row flex-col justify-center items-center gap-2 sm:gap-3 pt-4 w-full font-bold text-2xl lg:text-4xl text-center"
        style={fadeStyle(0.18)}
      >
        <span className="text-neutral2-100">{t("quote1")}</span>
        <span>
          <span className="text-white">{t("quote2.0")}</span>
          <span className="text-primary2-500">{t("quote2.1")}</span>
        </span>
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
    <div className="group relative flex flex-row lg:flex-col items-start gap-4 w-full">
      <span className="bg-slate-900 p-2.5 border border-primary2-500 rounded-lg w-10 h-10 group-hover:-translate-y-1 transition-transform duration-200 shrink-0">
        {icon}
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold text-white text-lg lg:text-2xl">
          {title}
        </h3>
        <p className="text-neutral2-400 text-sm lg:text-base leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
};
