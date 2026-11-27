"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { RefObject, useEffect, useRef, useState } from "react";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";

export const BannerGlow = () => {
  const t = useTranslations("home.section_target");
  const containerRef = useRef<HTMLElement>(null);

  const { intersecting } = useElementIntersectsScreen(containerRef, {
    triggerOnce: true,
    threshold: 0.15,
  });

  const { element } = useMousePosition(containerRef);
  const isAtEdge =
    element.xPct === 0 ||
    element.yPct === 0 ||
    element.xPct === 100 ||
    element.yPct === 100;
  const mouseIn = !isAtEdge;

  return (
    <section
      ref={containerRef}
      className="relative flex flex-col justify-center items-center py-14 md:py-24 w-full overflow-hidden"
    >
      {/* Glow Background */}
      <svg
        aria-hidden="true"
        className="z-0 absolute inset-0 opacity-70 w-full h-full overflow-visible pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="manifestoGlow">
            <stop offset="0%" stopColor="#f9f0ea" stopOpacity="0.65" />
            <stop
              offset="40%"
              stopColor="var(--color-primary2-500, #c77826)"
              stopOpacity="0.3"
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx="0"
          cy="0"
          r="40%"
          fill="url(#manifestoGlow)"
          className="hidden md:block transition-transform duration-200 ease-out"
          style={
            intersecting
              ? {
                  transform: `translateX(${element.xPct.toFixed(1)}%) translateY(${element.yPct.toFixed(1)}%)`,
                }
              : {
                  transform: "translateX(50%) translateY(40%)",
                }
          }
          opacity={mouseIn ? 1 : 0.75}
        />
        <circle
          cx="50%"
          cy="45%"
          r="55%"
          fill="url(#manifestoGlow)"
          className="md:hidden"
          opacity={0.85}
        />
      </svg>

      {/* Content */}
      <div
        className="z-10 flex flex-col gap-5 px-5 lg:px-24 w-full text-center"
        style={
          intersecting
            ? { animation: "OpacityFrames 0.35s ease-out 1 backwards" }
            : { opacity: 0 }
        }
      >
        <Image
          src="/branding/isotipo.svg"
          alt=""
          height={120}
          width={120}
          className="mx-auto w-14 h-auto object-contain"
        />
        <div className="flex flex-col gap-3">
          <h2 className="mx-auto w-full font-bold text-white text-3xl sm:text-5xl lg:text-6xl normal-case leading-tight">
            <span>{t("title.0")}</span>
            <span className="text-primary2-500">{t("title.1")}</span>
          </h2>
          <p className="mx-auto max-w-2xl text-neutral2-200 text-base md:text-xl">
            {t("subtitle")}
          </p>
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
    element: { x: 0, y: 0, xPct: 50, yPct: 50 },
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      let elemX = 0;
      let elemY = 0;
      let xPct = 50;
      let yPct = 50;

      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        elemX = event.clientX - rect.left;
        elemY = event.clientY - rect.top;
        xPct = Math.max(0, Math.min(100, (elemX / rect.width) * 100));
        yPct = Math.max(0, Math.min(100, (elemY / rect.height) * 100));
      }

      setMousePosition({
        screen: { x: event.clientX, y: event.clientY },
        document: { x: event.pageX, y: event.pageY },
        element: { x: elemX, y: elemY, xPct, yPct },
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [ref]);

  return mousePosition;
};
