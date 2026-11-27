"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";

export const Problem = () => {
  const t = useTranslations("home.section_problem");
  const sectionRef = useRef<HTMLElement>(null);
  const { intersecting } = useElementIntersectsScreen(sectionRef);

  const points = [t("points.0"), t("points.1"), t("points.2")];

  return (
    <section
      ref={sectionRef}
      id="section-problem"
      className="relative flex flex-col gap-8 mx-auto px-5 lg:px-0 py-12 md:py-20 w-full"
      style={
        intersecting
          ? { animation: "SlideFromBottom 0.35s ease-out 1 backwards" }
          : { opacity: 0 }
      }
    >
      <div className="flex flex-col gap-4 max-w-3xl">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 className="normal-case leading-tight">
          <span className="text-white">{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
        </h2>
        <p className="text-neutral2-300 text-base md:text-xl leading-relaxed">
          {t("paragraph")}
        </p>
      </div>

      <ul
        role="list"
        className="gap-4 grid grid-cols-1 md:grid-cols-3 w-full"
      >
        {points.map((point, idx) => (
          <li
            key={`problem-point-${idx}`}
            className="flex flex-col gap-3 bg-neutral3-900/60 p-6 border border-white/10 hover:border-primary2-500/50 rounded-xl transition-colors duration-200"
          >
            <span className="font-mono text-primary2-500 text-xs uppercase tracking-widest">
              0{idx + 1}
            </span>
            <p className="text-neutral1-500 text-base md:text-lg leading-snug">
              {point}
            </p>
          </li>
        ))}
      </ul>

      <div className="bg-primary1-500 p-6 md:p-8 border-l-2 border-primary2-500 rounded-r-xl max-w-3xl">
        <p className="font-medium text-white text-base md:text-xl leading-relaxed">
          {t("closing")}
        </p>
      </div>
    </section>
  );
};

