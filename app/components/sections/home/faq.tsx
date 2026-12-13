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
      className="dnm-accordion z-10 relative flex flex-col gap-8 mx-auto px-4 md:px-0 py-10 md:py-16 w-full max-w-4xl"
      style={
        intersecting
          ? { animation: "OpacityFrames 0.45s ease-out 1 backwards" }
          : { opacity: 0 }
      }
    >
      <div className="flex flex-col gap-3 text-center">
        <p className="prologue-title text-center">{t("eyebrow")}</p>
        <h2 id="faq-heading">
          <span className="text-white">{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
        </h2>
      </div>

      <div className="flex flex-col bg-[#090b10]/95 border border-white/20 divide-y divide-white/20 w-full">
        {items.map((item, idx) => (
          <details key={`faq-item-${idx}`} className="group px-5 md:px-8 py-5">
            <summary className="flex flex-row items-center gap-3.5 font-semibold text-white hover:text-primary2-500 text-base md:text-xl transition-colors duration-200 cursor-pointer">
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
            <div className="faq-answer pt-3 pl-8.5 pr-2 text-neutral1-600 text-base leading-relaxed">
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};
