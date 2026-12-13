"use client";

import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

const Animation = {
  transformOrigin: "50% 60%",
  animation: "OpacityFrames ease-out",
  animationDuration: "0.45s",
  animationIterationCount: "1",
  animationFillMode: "backwards",
};

export const Method = () => {
  const t = useTranslations("home.section_method");

  const [currentSlide, setCurrentSlide] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const totalSteps = 4;

  const handleManualChange = (index: number) => {
    setUserInteracted(true);
    setCurrentSlide(index);
  };

  const containerRef = useRef<HTMLElement>(null);
  const { intersecting } = useElementIntersectsScreen(containerRef);

  useEffect(() => {
    if (!intersecting || userInteracted) return;

    let intervalId: number | undefined;
    let executionCount = 0;

    const delayId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        executionCount++;
        if (executionCount >= totalSteps) {
          setCurrentSlide(0);
          if (intervalId) window.clearInterval(intervalId);
        } else {
          setCurrentSlide((prev) => (prev + 1) % totalSteps);
        }
      }, 2800);
    }, 600);

    return () => {
      window.clearTimeout(delayId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [intersecting, userInteracted]);

  const steps = Array.from({ length: totalSteps }, (_, index) => ({
    index,
    title: t(`step_titles.${index}.0`),
    subtitle: t(`step_titles.${index}.1`),
    paragraph: t(`step_paragraphs.${index}`),
    deliverable: t(`step_deliverables.${index}`),
    badge: index === 0 ? t("step_badge_0") : "",
  }));

  return (
    <section
      className="relative flex flex-col gap-10 mx-auto py-10 md:py-20 w-full"
      id="section-method"
      ref={containerRef}
    >
      {/* -------------------- Corner Glow (Exact original c513e05 SVG) -------------------- */}
      <svg
        aria-hidden="true"
        className="top-0 left-0 absolute w-full h-full overflow-visible pointer-events-none ratio-square"
        stroke="white"
        strokeWidth={0}
        style={
          intersecting
            ? { ...Animation, animationDelay: "0s" }
            : { opacity: 0 }
        }
      >
        <defs>
          <radialGradient
            id="steps-corner-glow-gradient"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#f9f0ea" stopOpacity=".7" />
            <stop
              offset="40%"
              stopColor="var(--color-primary2-500)"
              stopOpacity="0.5"
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0.5" />
          </radialGradient>
        </defs>
        <ellipse
          cx="0"
          cy="25%"
          rx="100%"
          ry="50%"
          fill="url(#steps-corner-glow-gradient)"
          opacity={0.5}
          stroke="white"
        />
      </svg>

      {/* -------------------- Header -------------------- */}
      <div className="relative flex flex-col items-center m-auto px-5 md:px-0 w-full lg:w-3/4 text-white">
        <p
          className="prologue-title text-center"
          style={
            intersecting
              ? { ...Animation, animationDelay: "0s" }
              : { opacity: 0 }
          }
        >
          {t("title-prologue")}
        </p>

        <h2
          className="flex flex-col mx-auto pt-3 lg:w-full text-neutral2-500 text-center"
          style={
            intersecting
              ? { ...Animation, animationDelay: "0.1s" }
              : { opacity: 0 }
          }
        >
          <span className="text-primary2-500">{t("title.0")}</span>
          <span>{t("title.1")}</span>
        </h2>

        <p
          className="flex flex-col pt-8 md:pt-12 text-lg"
          style={
            intersecting
              ? { ...Animation, animationDelay: "0.2s" }
              : { opacity: 0 }
          }
        >
          <span className="w-full text-neutral2-500 text-center">
            {t("intro1")}
          </span>
        </p>
      </div>

      {/* -------------------- Original c513e05 SVG Carousel across ALL breakpoints with Single Active Card Container (Ficha 04) -------------------- */}
      <div className="relative flex flex-col px-5 md:px-0 lg:px-0">
        <div className="relative flex flex-row justify-between w-full">
          {steps.map((s) => (
            <CarouselStep
              key={`method-carousel-${s.index}`}
              index={s.index}
              step={currentSlide}
              setStep={handleManualChange}
              title={s.title}
              subtitle={s.subtitle}
              startAnimation={intersecting}
            />
          ))}
        </div>

        {/* Single active card container prevents outgoing/incoming text overlap on mobile & desktop */}
        <div
          className="relative w-full min-h-40 lg:min-h-48"
          style={
            intersecting
              ? { ...Animation, animationDelay: "0.3s" }
              : { opacity: 0 }
          }
        >
          <CarouselCard
            key={`method-card-${currentSlide}`}
            index={currentSlide}
            paragraph={steps[currentSlide].paragraph}
            deliverableLabel={t("deliverable_label")}
            deliverable={steps[currentSlide].deliverable}
            badge={steps[currentSlide].badge}
          />
        </div>
      </div>
    </section>
  );
};

const CarouselStep = ({
  index,
  step,
  setStep,
  title,
  subtitle,
  startAnimation,
}: {
  index: number;
  step: number;
  setStep: (index: number) => void;
  title: string;
  subtitle: string;
  startAnimation: boolean;
}) => {
  return (
    <div
      className="flex flex-col items-center gap-7 w-1/4"
      style={
        startAnimation
          ? { ...Animation, animationDelay: `${0.22 + index * 0.08}s` }
          : { opacity: 0 }
      }
    >
      {/* Circle + Horizontal SVG gradient line */}
      <div className="relative w-full h-auto cursor-pointer">
        <svg
          aria-hidden="true"
          className="z-0 absolute w-full h-full overflow-visible duration-300 pointer-events-none"
        >
          <defs>
            <linearGradient
              id="method-step-horizontal-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#fff" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--color-primary2-500)" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>

            <mask id="mask-method-step-1">
              <rect x="50%" y="0" width="100%" height="100%" fill="white" />
            </mask>
            <mask id="mask-method-step-4">
              <rect x="-75%" y="0" width="125%" height="100%" fill="white" />
            </mask>
          </defs>
          <g>
            <rect
              x="-50%"
              y="45%"
              width="200%"
              height="2px"
              fill="url(#method-step-horizontal-gradient)"
              opacity={step === index ? 1 : 0}
              className="duration-300"
              mask={
                index === 0
                  ? "url(#mask-method-step-1)"
                  : index === 3
                    ? "url(#mask-method-step-4)"
                    : undefined
              }
            />
          </g>
        </svg>
        <button
          type="button"
          aria-pressed={step === index}
          className={`z-10 flex relative p-1 cursor-pointer mx-auto duration-300 bg-black shadow-primary2-500 rounded-full h-12 outline-2 w-12 md:h-15 md:w-15 ${
            step === index
              ? "text-primary2-500 outline-primary2-500 shadow-lg"
              : "text-neutral1-700 outline-neutral1-700 hover:text-white"
          }`}
          onClick={() => setStep(index)}
        >
          <span className="m-auto w-min h-min font-semibold text-2xl md:text-3xl 2xl:text-3xl">
            {index + 1}
          </span>
        </button>
      </div>

      {/* Text */}
      <button
        type="button"
        onClick={() => setStep(index)}
        className={`duration-300 uppercase text-center flex flex-col scale-90 md:scale-100 text-xs md:text-xl lg:text-xl cursor-pointer ${
          step === index
            ? "font-bold text-[#ededed]"
            : "text-[#ededed] hover:text-white"
        }`}
      >
        <span>{title}</span>
        <span>{subtitle}</span>
      </button>
    </div>
  );
};

const CarouselCard = ({
  index,
  paragraph,
  deliverableLabel,
  deliverable,
  badge,
}: {
  index: number;
  paragraph: string;
  deliverableLabel: string;
  deliverable: string;
  badge: string;
}) => {
  return (
    <div
      className="relative mt-7 md:mt-7 lg:mt-18 w-full h-fit animate-fade-in"
    >
      {/* Vertical line matching c513e05 */}
      <div
        className="top-0 left-0 z-20 absolute w-1/4 h-7 xl:h-20 overflow-visible pointer-events-none"
        style={{
          transform: `translate(${index * 100}%,0%)`,
        }}
      >
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          className="mx-auto w-1 h-full overflow-visible"
        >
          <defs>
            <linearGradient
              id="method-card-vertical-gradient"
              x1="0%"
              x2="0%"
              y1="0%"
              y2="100%"
            >
              <stop offset="10%" stopColor="white" stopOpacity="0" />
              <stop
                offset="75%"
                stopColor="var(--color-primary2-500)"
                stopOpacity=".6"
              />
            </linearGradient>
          </defs>
          <rect
            x="0"
            y="-100%"
            width="100%"
            height="100%"
            fill="url(#method-card-vertical-gradient)"
          />
        </svg>
      </div>

      {/* Background and border gradient matching c513e05 */}
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        className="top-0 left-0 z-0 absolute w-full h-full overflow-visible pointer-events-none"
      >
        <defs>
          <linearGradient
            id="method-card-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="white" stopOpacity=".5" />
            <stop offset="25%" stopColor="var(--color-primary2-500)" />
            <stop offset="75%" stopColor="var(--color-primary2-500)" />
            <stop offset="100%" stopColor="black" />
          </linearGradient>
        </defs>

        <rect
          x="0.25%"
          y=".5%"
          width="99.5%"
          height="99%"
          rx="10px"
          ry="10px"
          stroke="url(#method-card-gradient)"
          strokeWidth="2"
          fill="#000D"
          style={{
            filter: "drop-shadow( 0px 0px 10px rgba(255, 255, 255, .25))",
          }}
        />
      </svg>

      <div className="relative flex flex-col gap-3 p-5 2xl:p-7 rounded-lg w-full h-fit text-white align-middle">
        {badge && (
          <span className="font-semibold text-primary2-500 text-xs uppercase tracking-wider">
            {badge}
          </span>
        )}
        <p className="flex flex-col gap-2 w-full text-xl md:text-2xl lg:text-2xl">
          <span>{paragraph}</span>
        </p>
        <p className="pt-2 border-t border-white/15 text-neutral2-200 text-base md:text-lg">
          <strong className="text-primary2-400">{deliverableLabel} </strong>
          {deliverable}
        </p>
      </div>
    </div>
  );
};
