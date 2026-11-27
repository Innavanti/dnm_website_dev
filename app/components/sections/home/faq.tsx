"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";

interface FaqItem {
  q: string;
  a: string;
}

export const Faq = () => {
  const t = useTranslations("home.section_faq");
  const sectionRef = useRef<HTMLElement>(null);
  const { intersecting } = useElementIntersectsScreen(sectionRef);
  const items = t.raw("items") as FaqItem[];

  return (
    <section
      ref={sectionRef}
      id="section-faq"
      aria-labelledby="faq-heading"
      className="dnm-accordion relative flex flex-col gap-8 mx-auto px-5 lg:px-0 py-12 md:py-20 w-full max-w-4xl"
      style={
        intersecting
          ? { animation: "SlideFromBottom 0.35s ease-out 1 backwards" }
          : { opacity: 0 }
      }
    >
      <div className="flex flex-col gap-3 text-center">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2 id="faq-heading" className="normal-case">
          <span className="text-white">{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
        </h2>
      </div>

      <div className="flex flex-col divide-y divide-white/15 border-t border-b border-white/15">
        {items.map((item, idx) => (
          <details key={`faq-item-${idx}`} className="group py-5">
            <summary className="flex flex-row items-center gap-3.5 font-semibold text-white hover:text-primary2-400 text-base md:text-xl transition-colors duration-200 cursor-pointer">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-5 h-5 text-primary2-500 shrink-0 -rotate-90 group-open:rotate-0 transition-transform duration-200"
              >
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{item.q}</span>
            </summary>
            <div className="pt-3 pl-8.5 text-neutral2-300 text-sm md:text-base leading-relaxed">
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

