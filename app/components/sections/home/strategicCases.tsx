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

  const AnimationParameters = {
    transformOrigin: "50% 60%",
    animation: "OpacityFrames ease-out",
    animationDuration: "0.45s",
    animationIterationCount: "1",
    animationFillMode: "backwards",
  };

  const cases = t.raw("cases") as StrategicCaseItem[];

  return (
    <section
      className="flex flex-col gap-5 lg:gap-12 mx-auto py-10 md:py-20 w-full overflow-hidden"
      ref={sectionRef}
    >
      {/* Text content */}
      <div className="flex flex-col justify-center items-center gap-5 m-auto px-5 w-full text-white">
        <div className="w-full lg:w-4/5">
          <p className="prologue-title w-full lg:w-4/5">
            {t("title_prologue")}
          </p>
        </div>

        <div
          className="flex md:flex-row flex-col gap-4 lg:gap-5 w-full lg:w-4/5 text-left"
          style={
            intersecting
              ? { ...AnimationParameters, animationDelay: "0s" }
              : { opacity: 0 }
          }
        >
          <h2 className="p-0 w-full md:w-3/4 lg:w-full h-min">
            <span className="block p-0 h-min text-primary2-500">
              {t("title.0")}
            </span>
            <span className="block h-min text-white">{t("title.1")}</span>
          </h2>

          {/* Paragraph */}
          <div
            className="flex flex-col gap-2 lg:gap-5 pt-2 lg:w-4/5"
            style={
              intersecting
                ? { ...AnimationParameters, animationDelay: "0.1s" }
                : { opacity: 0 }
            }
          >
            <p className="w-full text-neutral1-500 text-lg lg:text-2xl">
              <span>{t("subtitle.0")}</span>
              <span className="text-primary2-500">{t("subtitle.1")}</span>
              <span>{t("subtitle.2")}</span>
            </p>
            <p className="w-full text-neutral2-500 lg:text-xl">{t("text")}</p>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div
        className="w-full"
        style={
          intersecting
            ? { ...AnimationParameters, animationDelay: "0.2s" }
            : { opacity: 0 }
        }
      >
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
  const size = useBreakpoint();

  const visibleCount = size === "lg" ? 4 : size === "md" ? 2 : 1;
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
    <div className="relative flex flex-col gap-5 w-full overflow-hidden">
      <div
        className="flex flex-row gap-0 overflow-x-visible duration-300"
        style={{
          width: `${(cases.length / visibleCount) * 100}%`,
          transform: `translateX(-${clampedSlide * (100 / cases.length)}%)`,
        }}
      >
        {cases.map((slide) => (
          <div
            key={`case-card-${slide.id}`}
            className="relative aspect-2/4 transition-transform duration-300 ease-in-out"
            style={{ width: `${100 / cases.length}%` }}
          >
            <CarouselCard
              slide={slide}
              directionLabel={directionLabel}
              resultLabel={resultLabel}
            />
          </div>
        ))}
      </div>

      {/* Carousel Slider */}
      <div className="flex flex-row justify-center items-center gap-3">
        <button
          type="button"
          onClick={handlePrev}
          disabled={clampedSlide === 0}
          className={`flex flex-row items-center gap-2 duration-300 cursor-pointer ${
            clampedSlide === 0
              ? "opacity-50 pointer-events-none"
              : "text-white hover:text-primary2-500"
          }`}
        >
          <Image
            src="/icons/arrow-up.svg"
            width={15}
            height={15}
            alt=""
            className="my-auto rotate-90"
          />
          <span>{prevLabel}</span>
        </button>

        <div className="flex flex-row justify-center gap-1">
          {cases.map((slide, index) => (
            <CarouselStep
              key={`case-step-${slide.id}`}
              index={index}
              step={clampedSlide}
              setStep={setCurrentSlide}
              size={size}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={blockButtonNext}
          className={`flex flex-row items-center gap-2 duration-300 cursor-pointer ${
            blockButtonNext
              ? "opacity-50 pointer-events-none"
              : "text-white hover:text-primary2-500"
          }`}
        >
          <span>{nextLabel}</span>
          <Image
            src="/icons/arrow-up.svg"
            width={15}
            height={15}
            alt=""
            className="my-auto -rotate-90"
          />
        </button>
      </div>
    </div>
  );
};

const CarouselStep = ({
  index,
  step,
  setStep,
  size,
}: {
  index: number;
  step: number;
  setStep: (idx: number) => void;
  size: string;
}) => {
  let isActive = false;
  if (size === "sm" && step === index) {
    isActive = true;
  } else if (size === "md" && (step === index || index === step + 1)) {
    isActive = true;
  } else if (
    size === "lg" &&
    (step === index ||
      index === step + 1 ||
      index === step + 2 ||
      index === step + 3)
  ) {
    isActive = true;
  }

  return (
    <button
      type="button"
      aria-label={`Case ${index + 1}`}
      onClick={() => setStep(index)}
      className={`rounded-full h-1.5 my-auto duration-300 cursor-pointer ${
        isActive ? "w-10 bg-primary2-500" : "w-5 bg-slate-500/40"
      }`}
    />
  );
};

const CarouselCard = ({
  slide,
  directionLabel,
  resultLabel,
}: {
  slide: StrategicCaseItem;
  directionLabel: string;
  resultLabel: string;
}) => {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <article
      onClick={() => setIsSelected((prev) => !prev)}
      className="group relative w-full h-full overflow-hidden text-white align-middle cursor-pointer"
    >
      {/* Background Image */}
      <Image
        src={slide.background_image}
        width={1000}
        height={1000}
        alt={slide.alt}
        className={`top-0 absolute w-full h-full duration-300 ${
          isSelected
            ? "blur-xs brightness-[.35] grayscale-100 scale-110"
            : "group-hover:blur-xs group-hover:brightness-[.35] group-hover:grayscale-100 group-hover:scale-110"
        }`}
        style={{ objectFit: "cover" }}
      />

      {/* Cover (Clean portrait matching c513e05, 45% top overlay & bone #F5F5F3 title per Ficha 09) */}
      <div
        className={`top-0 relative bg-linear-to-b from-black/55 via-transparent to-transparent p-5 md:p-2 lg:p-5 h-full duration-300 pointer-events-none ${
          isSelected ? "opacity-0" : "group-hover:opacity-0"
        }`}
      >
        <div className="top-0 left-0 absolute bg-linear-to-b from-black/85 via-black/50 to-transparent w-full h-40" />

        {/* Title | Logo */}
        <div className="relative flex flex-col items-start mb-2 w-full h-16">
          {slide.logo ? (
            <Image
              src={slide.logo}
              width={250}
              height={250}
              alt={slide.name}
              className="mr-auto p-2 w-auto h-full"
            />
          ) : (
            <h3
              className="flex flex-col gap-2 my-auto w-full font-bold text-lg md:text-xl drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]"
              style={{ color: "#F5F5F3" }}
            >
              {slide.name}
            </h3>
          )}
        </div>

        {/* Profile */}
        <div className="relative w-full">
          <p className="flex flex-col gap-2 w-full text-[#F5F5F3] text-sm drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
            <span>{slide.profile}</span>
          </p>
        </div>
      </div>

      {/* Hover / Tap Detail View */}
      <div
        className={`top-0 absolute flex flex-col justify-center gap-4 p-5 md:p-6 my-auto w-full h-full overflow-y-auto duration-300 text-center text-neutral2-500 ${
          isSelected
            ? "opacity-100 bg-black/60"
            : "opacity-0 group-hover:opacity-100 group-hover:bg-black/60"
        }`}
      >
        <p className="w-full text-primary2-500 text-xl md:text-2xl text-center uppercase">
          {slide.tag}
        </p>

        <div className="flex flex-col gap-3">
          <div className="flex mx-auto w-4/5">
            {slide.logo ? (
              <Image
                src={slide.logo}
                width={250}
                height={250}
                alt={slide.name}
                className="mx-auto my-auto h-20"
                style={{ objectFit: "contain" }}
              />
            ) : (
              <p
                className="flex flex-col gap-2 my-auto w-full font-bold text-lg md:text-3xl text-center"
                style={{ color: "#F5F5F3" }}
              >
                {slide.name}
              </p>
            )}
          </div>

          <p className="w-full text-md md:text-lg text-[#F5F5F3]/90 text-center">
            {slide.profile}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 w-full text-xs md:text-sm text-center">
          <p className="text-neutral1-500">
            <strong className="text-primary2-400 uppercase">
              {directionLabel}:{" "}
            </strong>
            {slide.direction}
          </p>
          <p className="font-medium text-[#F5F5F3]">
            <strong className="text-primary2-400 uppercase">
              {resultLabel}:{" "}
            </strong>
            {slide.result}
          </p>
          {slide.metric && slide.metric.trim() !== "" && (
            <p className="font-semibold text-primary2-300 text-xs">
              {slide.metric}
            </p>
          )}
        </div>
      </div>
    </article>
  );
};
