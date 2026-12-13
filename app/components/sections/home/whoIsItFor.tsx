"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";
import { Button } from "../../button";
import { trackEvent } from "@/app/lib/analytics";

export const WhoIsItFor = () => {
  const t = useTranslations("home.section_who_is_it_for");
  const containerRef = useRef<HTMLElement>(null);
  const { intersecting } = useElementIntersectsScreen(containerRef);

  const AnimationA = {
    transformOrigin: "50% 60%",
    animation: "OpacityFrames ease-out",
    animationDuration: "0.45s",
    animationIterationCount: "1",
    animationFillMode: "backwards",
  };

  const notForItems = [
    t("col3.items.0"),
    t("col3.items.1"),
    t("col3.items.2"),
  ];

  return (
    <section
      id="section-who-is-it-for"
      ref={containerRef}
      className="relative flex flex-col gap-8 bg-black mx-auto px-4 md:px-0 py-10 md:py-16 w-full text-white"
      style={intersecting ? { ...AnimationA, animationDelay: "0s" } : { opacity: 0 }}
    >
      <div className="flex flex-col gap-3 w-full">
        <p className="prologue-title">{t("eyebrow")}</p>
        <h2>
          <span>{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
        </h2>
      </div>

      {/* Architectural Grid matching c513e05 OurPhilosophy card aesthetic */}
      <div className="grid grid-cols-1 lg:grid-cols-3 bg-slate-900/20 border border-white/20 divide-y lg:divide-y-0 lg:divide-x divide-white/20 w-full text-white">
        {/* Column 1 */}
        <article className="group relative flex flex-col gap-3 p-6 md:p-8 pt-10 w-full">
          <div
            aria-hidden="true"
            className="inset-0 absolute bg-linear-to-b from-transparent to-white/10 opacity-0 group-hover:opacity-100 duration-300 pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="top-1/3 left-0 absolute bg-primary2-500 rounded-r-2xl w-1.5 h-8 group-hover:h-12 duration-300"
          />
          <h3 className="relative pl-0 group-hover:pl-2 font-semibold text-xl md:text-2xl text-primary2-500 duration-300">
            {t("col1.title")}
          </h3>
          <p className="relative pt-2 text-neutral2-500 text-base lg:text-lg">
            {t("col1.text")}
          </p>
        </article>

        {/* Column 2 */}
        <article className="group relative flex flex-col gap-3 p-6 md:p-8 pt-10 w-full">
          <div
            aria-hidden="true"
            className="inset-0 absolute bg-linear-to-b from-transparent to-white/10 opacity-0 group-hover:opacity-100 duration-300 pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="top-1/3 left-0 absolute bg-primary2-500 rounded-r-2xl w-1.5 h-8 group-hover:h-12 duration-300"
          />
          <h3 className="relative pl-0 group-hover:pl-2 font-semibold text-xl md:text-2xl text-primary2-500 duration-300">
            {t("col2.title")}
          </h3>
          <p className="relative pt-2 text-neutral2-500 text-base lg:text-lg">
            {t("col2.text")}
          </p>
        </article>

        {/* Column 3: Not for you if... */}
        <article className="group relative flex flex-col gap-3 p-6 md:p-8 pt-10 w-full">
          <div
            aria-hidden="true"
            className="inset-0 absolute bg-linear-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 duration-300 pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="top-1/3 left-0 absolute bg-slate-500 rounded-r-2xl w-1.5 h-8 group-hover:h-12 duration-300"
          />
          <h3 className="relative pl-0 group-hover:pl-2 font-semibold text-white text-xl md:text-2xl duration-300">
            {t("col3.title")}
          </h3>
          <ul
            role="list"
            className="relative flex flex-col gap-2.5 pt-2 text-neutral2-500 text-base"
          >
            {notForItems.map((item, idx) => (
              <li key={`not-for-${idx}`} className="flex flex-row items-start gap-2">
                <span aria-hidden="true" className="text-primary2-500">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      {/* Note + CTA */}
      <div className="flex md:flex-row flex-col justify-between items-start md:items-center gap-6 pt-2 w-full">
        <p className="max-w-2xl text-neutral2-500 text-base md:text-lg">
          {t("note")}
        </p>

        <Button
          link="#section-contact-form"
          text={t("btn")}
          className="bg-primary2-500"
          onClick={() =>
            trackEvent("click_agendar", { location: "who_is_it_for" })
          }
        />
      </div>
    </section>
  );
};
