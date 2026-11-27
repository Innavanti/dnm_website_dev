"use client";

import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

export const Method = () => {
  const t = useTranslations("home.section_method");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const totalSteps = 4;

  const containerRef = useRef<HTMLElement>(null);
  const { intersecting } = useElementIntersectsScreen(containerRef);

  const handleManualChange = (index: number) => {
    setUserInteracted(true);
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (!intersecting || userInteracted) return;

    let executionCount = 0;
    const intervalId = window.setInterval(() => {
      executionCount++;
      if (executionCount >= totalSteps) {
        setCurrentSlide(0);
        window.clearInterval(intervalId);
      } else {
        setCurrentSlide((prev) => (prev + 1) % totalSteps);
      }
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, [intersecting, userInteracted]);

  const steps = Array.from({ length: totalSteps }, (_, idx) => ({
    index: idx,
    titlePart1: t(`step_titles.${idx}.0`),
    titlePart2: t(`step_titles.${idx}.1`),
    description: t(`step_paragraphs.${idx}`),
    deliverable: t(`step_deliverables.${idx}`),
    badge: idx === 0 ? t("step_badge_0") : "",
  }));

  return (
    <section
      className="relative flex flex-col gap-10 mx-auto px-5 lg:px-0 py-12 md:py-20 w-full"
      id="section-method"
      ref={containerRef}
      style={
        intersecting
          ? { animation: "OpacityFrames 0.35s ease-out 1 backwards" }
          : { opacity: 0 }
      }
    >
      {/* Corner Glow */}
      <svg
        aria-hidden="true"
        className="top-0 left-0 absolute w-full h-full overflow-visible pointer-events-none"
      >
        <defs>
          <radialGradient
            id="steps-corner-glow-gradient"
            cx="50%"
            cy="50%"
            r="50%"
          >
            <stop offset="0%" stopColor="#f9f0ea" stopOpacity=".45" />
            <stop
              offset="40%"
              stopColor="var(--color-primary2-500)"
              stopOpacity="0.3"
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse
          cx="0"
          cy="25%"
          rx="80%"
          ry="45%"
          fill="url(#steps-corner-glow-gradient)"
          opacity={0.45}
        />
      </svg>

      {/* Header */}
      <div className="z-10 relative flex flex-col items-center mx-auto w-full lg:w-3/4 text-white text-center">
        <p className="eyebrow">{t("title-prologue")}</p>
        <h2 className="flex flex-col mx-auto pt-3">
          <span className="text-primary2-500">{t("title.0")}</span>
          <span>{t("title.1")}</span>
        </h2>
        <p className="pt-6 max-w-2xl text-neutral2-300 text-base md:text-lg leading-relaxed">
          {t("intro1")}
        </p>
      </div>

      {/* MOBILE VIEW (< md): Stacked phases, always visible, zero overlap */}
      <div className="md:hidden z-10 relative flex flex-col gap-4 w-full">
        {steps.map((s) => (
          <div
            key={`method-mobile-${s.index}`}
            className="flex flex-col gap-3 bg-[#0D0D0A]/90 p-5 border border-primary2-500/40 rounded-xl text-white"
          >
            <div className="flex flex-row justify-between items-center gap-3">
              <div className="flex flex-row items-center gap-3">
                <span className="flex justify-center items-center bg-black border border-primary2-500 rounded-full w-9 h-9 font-semibold text-primary2-500 text-base shrink-0">
                  {s.index + 1}
                </span>
                <h3 className="font-semibold text-white text-lg uppercase">
                  {s.titlePart1} {s.titlePart2}
                </h3>
              </div>
            </div>

            {s.badge && (
              <span className="bg-primary2-500/15 px-3 py-1 border border-primary2-500/50 rounded-full w-fit font-medium text-primary2-300 text-xs">
                {s.badge}
              </span>
            )}

            <p className="text-neutral2-200 text-sm leading-relaxed">
              {s.description}
            </p>

            <p className="pt-2 border-t border-white/10 text-neutral2-300 text-sm">
              <strong className="text-primary2-400">
                {t("deliverable_label")}{" "}
              </strong>
              {s.deliverable}
            </p>
          </div>
        ))}
      </div>

      {/* DESKTOP VIEW (>= md): Interactive 4-phase selector without overlapping text */}
      <div className="hidden md:flex z-10 relative flex-col gap-8 w-full">
        <div className="flex flex-row justify-between w-full">
          {steps.map((s) => {
            const isActive = currentSlide === s.index;
            return (
              <div
                key={`method-desktop-step-${s.index}`}
                className="flex flex-col items-center gap-4 w-1/4"
              >
                <div className="relative flex justify-center items-center w-full">
                  <div
                    className={`top-1/2 left-0 -translate-y-1/2 absolute h-0.5 w-full transition-opacity duration-300 ${
                      isActive
                        ? "bg-linear-to-r from-transparent via-primary2-500 to-transparent opacity-100"
                        : "bg-white/10 opacity-60"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => handleManualChange(s.index)}
                    aria-pressed={isActive}
                    className={`z-10 relative flex justify-center items-center bg-black rounded-full w-14 h-14 outline-2 font-semibold text-2xl transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "text-primary2-500 outline-primary2-500 shadow-lg shadow-primary2-500/30"
                        : "text-neutral1-700 outline-neutral1-700 hover:outline-primary2-400 hover:text-white"
                    }`}
                  >
                    {s.index + 1}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleManualChange(s.index)}
                  className={`flex flex-col text-center uppercase text-sm lg:text-base transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "font-bold text-white"
                      : "text-neutral2-400 hover:text-white"
                  }`}
                >
                  <span>{s.titlePart1}</span>
                  <span>{s.titlePart2}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Single active card container — guarantees two descriptions NEVER overlap */}
        <div
          key={`active-method-card-${currentSlide}`}
          className="relative bg-[#0D0D0A]/95 p-7 lg:p-8 border border-primary2-500/60 rounded-2xl w-full text-white shadow-xl animate-fade-in"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-row justify-between items-center gap-4">
              <span className="font-mono text-primary2-400 text-xs uppercase tracking-widest">
                0{currentSlide + 1} · {steps[currentSlide].titlePart1}{" "}
                {steps[currentSlide].titlePart2}
              </span>
              {steps[currentSlide].badge && (
                <span className="bg-primary2-500/15 px-3.5 py-1 border border-primary2-500/50 rounded-full font-medium text-primary2-300 text-xs">
                  {steps[currentSlide].badge}
                </span>
              )}
            </div>

            <p className="text-white text-xl lg:text-2xl leading-relaxed">
              {steps[currentSlide].description}
            </p>

            <p className="pt-3 border-t border-white/10 text-neutral2-200 text-base lg:text-lg">
              <strong className="text-primary2-400">
                {t("deliverable_label")}{" "}
              </strong>
              {steps[currentSlide].deliverable}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
