"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import {
  CookieConsentValue,
  getCookieConsent,
  setCookieConsent,
} from "@/app/lib/analytics";

export const CookieBanner = () => {
  const t = useTranslations("layout.cookie_banner");
  const locale = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      const timer = window.setTimeout(() => setVisible(true), 600);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const handleChoice = (choice: CookieConsentValue) => {
    setCookieConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookies"
      className="bottom-20 lg:bottom-4 left-4 right-4 lg:left-auto lg:right-6 z-40 fixed lg:max-w-md bg-[#0D0D0A]/95 backdrop-blur-md p-4 border border-white/15 rounded-xl shadow-2xl text-neutral1-500 text-sm animate-fade-in"
    >
      <p className="text-neutral2-200 leading-relaxed">
        {t("text")}{" "}
        <Link
          href={`/${locale}/aviso-de-privacidad`}
          className="text-primary2-400 hover:text-primary2-300 underline underline-offset-4"
        >
          {t("privacy_link")}
        </Link>
        .
      </p>
      <div className="flex flex-row justify-end gap-3 mt-3">
        <button
          type="button"
          onClick={() => handleChoice("declined")}
          className="px-4 py-2 border border-white/20 hover:border-white/40 rounded-lg text-neutral2-200 text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer"
        >
          {t("decline")}
        </button>
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="bg-primary2-500 hover:bg-primary2-600 px-4 py-2 rounded-lg font-semibold text-white text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer"
        >
          {t("accept")}
        </button>
      </div>
    </aside>
  );
};

