"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { WhatsAppLink } from "@/app/constants/constants";
import { ArrowRightUp, WhatsApp } from "../../icons/icons";
import { trackEvent } from "@/app/lib/analytics";

export const MobileStickyCta = () => {
  const t = useTranslations("layout.section_navbar");
  const locale = useLocale();
  const [pastHero, setPastHero] = useState(false);
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = Math.min(window.innerHeight * 0.65, 500);
      setPastHero(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const formSection = document.getElementById("section-contact-form");
    if (!formSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFormInView(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(formSection);
    return () => observer.disconnect();
  }, []);

  if (!pastHero || formInView) return null;

  return (
    <div className="lg:hidden bottom-0 inset-x-0 z-40 fixed flex flex-row items-center gap-2.5 bg-[#0D0D0A]/95 backdrop-blur-md px-4 py-3 border-t border-white/10 animate-fade-in">
      <Link
        href={`/${locale}#section-contact-form`}
        onClick={() => trackEvent("click_agendar", { location: "mobile_sticky" })}
        className="flex flex-row justify-center items-center gap-2 bg-primary2-500 hover:bg-primary2-600 px-4 py-3 rounded-xl grow font-semibold text-white text-sm uppercase tracking-wide transition-colors duration-200"
      >
        <span>{t("mobile_cta")}</span>
        <ArrowRightUp size={11} strokeWidth={4} />
      </Link>

      <a
        href={WhatsAppLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("sticky_whatsapp_aria")}
        onClick={() =>
          trackEvent("click_whatsapp", { location: "mobile_sticky" })
        }
        className="flex justify-center items-center bg-green-600 hover:bg-green-500 rounded-xl w-12 h-11 text-white shrink-0 transition-colors duration-200"
      >
        <WhatsApp size={22} strokeWidth={0.5} color="#fff" />
      </a>
    </div>
  );
};

