"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState, RefObject, useRef } from "react";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";

export const BannerGlow = () => {
  const t = useTranslations("home.section_target");
  const containerRef = useRef<HTMLElement>(null);

  const { intersecting } = useElementIntersectsScreen(containerRef, {
    triggerOnce: true,
    threshold: 0.15,
  });

  const AnimationParameters = {
    transformOrigin: "50% 60%",
    animation: "OpacityFrames ease-out",
    animationDuration: "0.45s",
    animationIterationCount: "1",
    animationFillMode: "backwards",
  };

  const { element } = useMousePosition(containerRef);
  const mouseIn = !(
    element.xPct === 0 ||
    element.yPct === 0 ||
    element.xPct === 100 ||
    element.yPct === 100
  );

  return (
    <section
      ref={containerRef}
      className="relative flex flex-col justify-around lg:justify-between items-center py-14 md:py-20 w-full min-h-72 md:h-90 md:min-h-100"
    >
      {/* Glow Background matching c513e05 */}
      <svg
        aria-hidden="true"
        className="z-0 absolute inset-0 opacity-70 w-full h-full overflow-visible pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="footerGlow">
            <stop offset="0%" stopColor="#f9f0ea" stopOpacity="0.7" />
            <stop
              offset="40%"
              stopColor="var(--color-primary2-500, #3b82f6)"
              stopOpacity="0.3"
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx="0"
          cy="0"
          r="40%"
          fill="url(#footerGlow)"
          className="hidden md:block transition-all ease-out"
          style={
            intersecting
              ? {
                  transform: `translateX(${element.xPct.toFixed(1)}%) translateY(${element.yPct.toFixed(
                    1,
                  )}%)`,
                }
              : {
                  transform: "translateX(50%) translateY(40%)",
                }
          }
          opacity={mouseIn ? 1 : 0.75}
        />
        <circle
          cx="50%"
          cy="30%"
          r="50%"
          fill="url(#footerGlow)"
          className="md:hidden transition-all duration-300 ease-out"
          opacity={1}
        />
      </svg>

      {/* Hero Title */}
      <div className="z-10 flex flex-col gap-5 md:gap-7 my-auto px-2 lg:px-40 w-full">
        <Image
          src="/branding/isotipo.svg"
          alt=""
          height={200}
          width={200}
          className="mx-auto w-15 h-auto object-contain"
        />
        <div className="flex flex-col gap-3">
          <h2
            className="mx-auto w-full font-bold text-white text-center"
            style={
              intersecting
                ? { ...AnimationParameters, animationDelay: "0s" }
                : { opacity: 0 }
            }
          >
            <span className="text-4xl sm:text-5xl md:text-6xl normal-case">
              {t("title.0")}
            </span>
            <span className="text-primary2-500 text-4xl sm:text-5xl md:text-6xl normal-case">
              {t("title.1")}
            </span>
          </h2>
          <div
            className="mx-auto w-full md:w-2/3 text-md text-slate-300 md:text-lg xl:text-xl 2xl:text-2xl text-center"
            style={
              intersecting
                ? { ...AnimationParameters, animationDelay: "0.15s" }
                : { opacity: 0 }
            }
          >
            <span>{t("subtitle")}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

interface MousePosition {
  screen: { x: number; y: number };
  document: { x: number; y: number };
  element: { x: number; y: number; xPct: number; yPct: number };
}

export const useMousePosition = (ref: RefObject<HTMLElement | null>) => {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    screen: { x: 0, y: 0 },
    document: { x: 0, y: 0 },
    element: { x: 0, y: 0, xPct: 0, yPct: 0 },
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const screenX = event.clientX;
      const screenY = event.clientY;
      const docX = event.pageX;
      const docY = event.pageY;

      let elemX = 0;
      let elemY = 0;
      let xPct = 0;
      let yPct = 0;

      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        elemX = event.clientX - rect.left;
        elemY = event.clientY - rect.top;

        xPct = Math.max(0, Math.min(100, (elemX / rect.width) * 100));
        yPct = Math.max(0, Math.min(100, (elemY / rect.height) * 100));
      }

      setMousePosition({
        screen: { x: screenX, y: screenY },
        document: { x: docX, y: docY },
        element: { x: elemX, y: elemY, xPct, yPct },
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [ref]);

  return mousePosition;
};
