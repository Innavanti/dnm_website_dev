"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";
import { useBreakpoint } from "@/app/hooks/useMediaQuery";
import { trackEvent } from "@/app/lib/analytics";

interface StrategicCaseItem {
  id: string;
  tag: string;
  name: string;
  logo: string;
  background_image: string;
  alt: string;
  profile: string;
  direction: string;
  result: string;
  metric?: string;
}

export const StrategicCases = () => {
  const t = useTranslations("home.section_estrategic_cases");
  const sectionRef = useRef<HTMLElement>(null);
  const { intersecting } = useElementIntersectsScreen(sectionRef);

  useEffect(() => {
    if (intersecting) {
      trackEvent("view_casos", { location: "section_cases" });
    }
  }, [intersecting]);

  const cases = t.raw("cases") as StrategicCaseItem[];

  return (
    <section
      ref={sectionRef}
      className="flex flex-col gap-8 lg:gap-12 mx-auto py-12 md:py-20 w-full overflow-hidden"
      style={
        intersecting
          ? { animation: "OpacityFrames 0.35s ease-out 1 backwards" }
          : { opacity: 0 }
      }
    >
      {/* Header */}
      <div className="flex flex-col justify-center items-center gap-4 mx-auto px-5 w-full text-white">
        <div className="w-full lg:w-4/5">
          <p className="eyebrow">{t("title_prologue")}</p>
        </div>

        <div className="flex md:flex-row flex-col justify-between gap-4 md:gap-8 w-full lg:w-4/5">
          <h2 className="md:w-1/2">
            <span className="block text-primary2-500">{t("title.0")}</span>
            <span className="block text-white">{t("title.1")}</span>
          </h2>

          <div className="flex flex-col gap-2 md:w-1/2">
            <p className="text-neutral1-500 text-lg lg:text-2xl font-medium">
              <span>{t("subtitle.0")}</span>
              <span className="text-primary2-500">{t("subtitle.1")}</span>
              <span>{t("subtitle.2")}</span>
            </p>
            <p className="text-neutral2-300 text-base lg:text-lg">
              {t("text")}
            </p>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div className="w-full">
        <Carousel
          cases={cases}
          directionLabel={t("direction_label")}
          resultLabel={t("result_label")}
          prevLabel={t("prev")}
          nextLabel={t("next")}
        />
      </div>
    </section>
  );
};

const Carousel = ({
  cases,
  directionLabel,
  resultLabel,
  prevLabel,
  nextLabel,
}: {
  cases: StrategicCaseItem[];
  directionLabel: string;
  resultLabel: string;
  prevLabel: string;
  nextLabel: string;
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const size = useBreakpoint();

  const visibleCount = size === "lg" ? 3 : size === "md" ? 2 : 1;
  const maxSlide = Math.max(0, cases.length - visibleCount);
  const clampedSlide = Math.min(currentSlide, maxSlide);

  const handlePrev = () => {
    setCurrentSlide(Math.max(0, clampedSlide - 1));
  };

  const handleNext = () => {
    setCurrentSlide(Math.min(maxSlide, clampedSlide + 1));
  };

  const blockButtonNext = clampedSlide >= maxSlide;

  return (
    <div className="relative flex flex-col gap-6 px-3 sm:px-5 lg:px-8 w-full overflow-hidden">
      <div
        className="flex flex-row transition-transform duration-300 ease-out"
        style={{
          width: `${(cases.length / visibleCount) * 100}%`,
          transform: `translateX(-${clampedSlide * (100 / cases.length)}%)`,
        }}
      >
        {cases.map((item) => (
          <div
            key={`strategic-case-${item.id}`}
            className="px-2"
            style={{ width: `${100 / cases.length}%` }}
          >
            <CarouselCard
              item={item}
              directionLabel={directionLabel}
              resultLabel={resultLabel}
              isExpanded={expandedId === item.id}
              onToggle={() =>
                setExpandedId((prev) => (prev === item.id ? null : item.id))
              }
            />
          </div>
        ))}
      </div>

      {/* Slider Controls */}
      <div className="flex flex-row justify-center items-center gap-4 pt-2">
        <button
          type="button"
          onClick={handlePrev}
          disabled={clampedSlide === 0}
          className={`flex flex-row items-center gap-2 px-3 py-1.5 text-sm transition-opacity duration-200 cursor-pointer ${
            clampedSlide === 0 ? "opacity-40 pointer-events-none" : "text-white hover:text-primary2-400"
          }`}
        >
          <Image
            src="/icons/arrow-up.svg"
            width={14}
            height={14}
            alt=""
            className="rotate-90"
          />
          <span>{prevLabel}</span>
        </button>

        <div className="flex flex-row items-center gap-1.5">
          {Array.from({ length: maxSlide + 1 }, (_, index) => {
            const isActive = clampedSlide === index;
            return (
              <button
                key={`case-dot-${index}`}
                type="button"
                aria-label={`Slide ${index + 1}`}
                onClick={() => setCurrentSlide(index)}
                className={`rounded-full h-2 transition-all duration-200 cursor-pointer ${
                  isActive ? "w-8 bg-primary2-500" : "w-3 bg-slate-500/40"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={blockButtonNext}
          className={`flex flex-row items-center gap-2 px-3 py-1.5 text-sm transition-opacity duration-200 cursor-pointer ${
            blockButtonNext ? "opacity-40 pointer-events-none" : "text-white hover:text-primary2-400"
          }`}
        >
          <span>{nextLabel}</span>
          <Image
            src="/icons/arrow-up.svg"
            width={14}
            height={14}
            alt=""
            className="-rotate-90"
          />
        </button>
      </div>
    </div>
  );
};

const CarouselCard = ({
  item,
  directionLabel,
  resultLabel,
  isExpanded,
  onToggle,
}: {
  item: StrategicCaseItem;
  directionLabel: string;
  resultLabel: string;
  isExpanded: boolean;
  onToggle: () => void;
}) => {
  return (
    <article
      onClick={onToggle}
      className="group relative flex flex-col justify-between border border-white/15 hover:border-primary2-500/60 rounded-2xl w-full min-h-[480px] sm:min-h-[520px] overflow-hidden text-white transition-colors duration-200 cursor-pointer"
    >
      {/* Background Portrait */}
      <Image
        src={item.background_image}
        width={900}
        height={1100}
        alt={item.alt}
        className={`inset-0 absolute w-full h-full object-cover transition-transform duration-300 ${
          isExpanded ? "scale-105" : "group-hover:scale-105"
        }`}
      />

      {/* Balanced 45% overlay so portrait and #F5F5F3 name remain clearly legible */}
      <div
        aria-hidden="true"
        className={`inset-0 absolute transition-colors duration-300 ${
          isExpanded
            ? "bg-black/80"
            : "bg-linear-to-t from-black/85 via-black/45 to-black/40 group-hover:bg-black/75"
        }`}
      />

      {/* Top Section: Tag + Name/Logo + Profile */}
      <div className="z-10 relative flex flex-col gap-2.5 p-6">
        <span className="font-medium text-primary2-400 text-xs uppercase tracking-wider">
          {item.tag}
        </span>

        {item.logo ? (
          <div className="flex items-center gap-3 py-1">
            <Image
              src={item.logo}
              width={140}
              height={48}
              alt={item.name}
              className="w-auto h-9 object-contain"
            />
          </div>
        ) : (
          <h3
            className="font-bold text-2xl md:text-3xl leading-tight"
            style={{ color: "#F5F5F3" }}
          >
            {item.name}
          </h3>
        )}

        <p className="text-neutral1-600 text-sm leading-snug">{item.profile}</p>
      </div>

      {/* Bottom Section: Direction + Concrete Result + Optional Metric (Always visible & crystal clear!) */}
      <div className="z-10 relative flex flex-col gap-3 bg-black/65 backdrop-blur-xs m-4 p-5 border border-white/10 rounded-xl">
        <div>
          <span className="block font-semibold text-primary2-400 text-[11px] uppercase tracking-wider">
            {directionLabel}
          </span>
          <p className="mt-0.5 text-neutral1-500 text-sm leading-snug">
            {item.direction}
          </p>
        </div>

        <div className="pt-2 border-t border-white/10">
          <span className="block font-semibold text-primary2-400 text-[11px] uppercase tracking-wider">
            {resultLabel}
          </span>
          <p className="mt-0.5 font-medium text-[#F5F5F3] text-sm leading-snug">
            {item.result}
          </p>
        </div>

        {item.metric && item.metric.trim() !== "" && (
          <div className="bg-primary2-500/20 mt-1 px-3 py-1.5 border border-primary2-500/40 rounded-lg w-fit font-semibold text-primary2-200 text-xs">
            {item.metric}
          </div>
        )}
      </div>
    </article>
  );
};
