"use client";

import Link from "next/link";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";
import { ArrowRightUp } from "../../icons/icons";
import { trackEvent } from "@/app/lib/analytics";

export const WhoIsItFor = () => {
  const t = useTranslations("home.section_who_is_it_for");
  const containerRef = useRef<HTMLElement>(null);
  const { intersecting } = useElementIntersectsScreen(containerRef);

  const notForItems = [
    t("col3.items.0"),
    t("col3.items.1"),
    t("col3.items.2"),
  ];

  return (
    <section
      id="section-who-is-it-for"
      ref={containerRef}
      className="relative flex flex-col gap-8 mx-auto px-5 lg:px-0 py-12 md:py-20 w-full"
      style={
        intersecting
          ? { animation: "SlideFromBottom 0.35s ease-out 1 backwards" }
          : { opacity: 0 }
      }
    >
      <div className="flex flex-col gap-3 max-w-3xl">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 className="normal-case leading-tight">
          <span className="text-white">{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
        </h2>
      </div>

      <div className="gap-5 grid grid-cols-1 lg:grid-cols-3 w-full">
        {/* Column 1 */}
        <div className="flex flex-col gap-4 bg-primary1-500 p-6 md:p-8 border border-primary2-500/40 rounded-2xl">
          <span className="bg-primary2-500 rounded-full w-2.5 h-2.5" />
          <h3 className="font-semibold text-white text-xl md:text-2xl">
            {t("col1.title")}
          </h3>
          <p className="text-neutral2-300 text-base leading-relaxed">
            {t("col1.text")}
          </p>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-4 bg-primary1-500 p-6 md:p-8 border border-primary2-500/40 rounded-2xl">
          <span className="bg-primary2-500 rounded-full w-2.5 h-2.5" />
          <h3 className="font-semibold text-white text-xl md:text-2xl">
            {t("col2.title")}
          </h3>
          <p className="text-neutral2-300 text-base leading-relaxed">
            {t("col2.text")}
          </p>
        </div>

        {/* Column 3: Not for you if... */}
        <div className="flex flex-col gap-4 bg-neutral3-900/40 p-6 md:p-8 border border-white/15 rounded-2xl">
          <span className="bg-neutral2-600 rounded-full w-2.5 h-2.5" />
          <h3 className="font-semibold text-neutral2-200 text-xl md:text-2xl">
            {t("col3.title")}
          </h3>
          <ul role="list" className="flex flex-col gap-3 text-neutral2-400 text-sm md:text-base">
            {notForItems.map((item, idx) => (
              <li key={`not-for-${idx}`} className="flex flex-row items-start gap-2.5">
                <span aria-hidden="true" className="text-neutral2-500">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom note + CTA */}
      <div className="flex md:flex-row flex-col justify-between items-start md:items-center gap-6 bg-neutral3-900/40 p-6 border border-white/10 rounded-2xl">
        <p className="max-w-2xl text-neutral2-300 text-sm md:text-base leading-relaxed">
          {t("note")}
        </p>

        <Link
          href="#section-contact-form"
          onClick={() =>
            trackEvent("click_agendar", { location: "who_is_it_for" })
          }
          className="group flex flex-row justify-center items-center gap-2.5 bg-primary2-500 hover:bg-primary2-600 px-6 py-3.5 rounded-xl w-full md:w-auto font-semibold text-white text-sm uppercase shrink-0 transition-colors duration-200"
        >
          <span>{t("btn")}</span>
          <ArrowRightUp
            size={11}
            strokeWidth={4}
            className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-200"
          />
        </Link>
      </div>
    </section>
  );
};

