"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef } from "react";

export const Modal = ({
  isVisible,
  onClose,
}: {
  isVisible: boolean;
  onClose: () => void;
}) => {
  const modalRef = useRef<HTMLElement>(null);
  const t = useTranslations("welcome_window");

  useEffect(() => {
    if (!isVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      className="inset-0 z-50 fixed flex bg-black/60 backdrop-blur-xs w-screen h-dvh animate-fade-in"
      onClick={handleBackdropClick}
    >
      <section
        className="relative flex flex-col gap-5 bg-[#0D0D0A]/95 m-auto px-6 md:px-12 py-10 border border-primary2-500/50 rounded-2xl w-11/12 max-w-lg text-white text-center shadow-2xl"
        ref={modalRef}
      >
        <div className="flex justify-center">
          <Image
            src="/branding/isotipo.svg"
            alt=""
            height={64}
            width={64}
            className="w-16 h-auto"
          />
        </div>

        <h2 id="welcome-modal-title" className="font-bold text-2xl normal-case">
          {t("title")}
        </h2>

        <div className="flex flex-col gap-3 text-neutral2-200 text-base">
          <p>
            <span>{t("paragraph1.text1")}</span>
            <strong className="text-white">{t("paragraph1.text2")}</strong>
            <span>{t("paragraph1.text3")}</span>
          </p>
          <p>
            <span>{t("paragraph2.text1")}</span>
            <strong className="text-white">{t("paragraph2.text2")}</strong>
            <span>{t("paragraph2.text3")}</span>
            <br />
            <span className="text-primary2-400">{t("link")}</span>
          </p>
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onClose}
            className="hover:bg-primary2-500 px-8 py-3 border-2 border-primary2-500 rounded-xl font-semibold text-white text-sm uppercase transition-colors duration-200 cursor-pointer"
          >
            {t("btn_explore")}
          </button>
        </div>
      </section>
    </div>
  );
};
