"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";

export const Problem = () => {
  const t = useTranslations("home.section_problem");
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

  const points = [t("points.0"), t("points.1"), t("points.2")];

  return (
    <section
      ref={sectionRef}
      id="section-problem"
      className="relative flex flex-col justify-around gap-7 xl:gap-9 bg-black mx-auto px-4 md:px-0 pt-8 pb-16 w-full"
    >
      {/* Title */}
      <div
        className="flex flex-col gap-5 w-full md:w-3/4 text-neutral2-100"
        style={intersecting ? { ...AnimationA, animationDelay: "0s" } : { opacity: 0 }}
      >
        <p className="prologue-title">{t("eyebrow")}</p>
        <h2 className="font-semibold text-3xl sm:text-4xl md:text-5xl">
          <span>{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
        </h2>
        <p className="text-neutral2-500 text-lg md:text-xl">{t("paragraph")}</p>
      </div>

      {/* Decorative divisor matching Introduction */}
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

      {/* 3 Cost Points matching c513e05 BulletPoint styling */}
      <ul
        role="list"
        className="flex lg:flex-row flex-col gap-8 w-full text-white"
        style={
          intersecting
            ? { ...AnimationA, animationDelay: "0.2s" }
            : { opacity: 0 }
        }
      >
        {points.map((point, index) => (
          <li
            key={`problem-point-${index}`}
            className="group relative flex flex-row lg:flex-col gap-4 w-full"
          >
            <span className="flex justify-center items-center bg-slate-900 border-2 border-primary2-500 rounded w-10 h-10 font-bold text-primary2-500 text-sm group-hover:-translate-y-2 duration-300 shrink-0">
              0{index + 1}
            </span>
            <p className="my-auto lg:my-0 w-full text-neutral2-500 text-base lg:text-lg">
              {point}
            </p>
          </li>
        ))}
      </ul>

      {/* Closing Statement */}
      <div
        className="pl-5 border-l-2 border-primary2-500 max-w-3xl"
        style={
          intersecting
            ? { ...AnimationA, animationDelay: "0.3s" }
            : { opacity: 0 }
        }
      >
        <p className="font-semibold text-white text-lg md:text-2xl">
          {t("closing")}
        </p>
      </div>
    </section>
  );
};
