"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowRightUp,
  Email,
  Instagram,
  Tiktok,
  WhatsApp,
} from "../../icons/icons";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  TIKTOK_URL,
  WhatsAppLink,
  currentYear,
} from "@/app/constants/constants";
import { trackEvent } from "@/app/lib/analytics";

export const Footer = ({ showCta = false }: { showCta?: boolean }) => {
  const [visiblePercentage, setVisiblePercentage] = useState(0);
  const footerRef = useRef<HTMLElement>(null);
  const locale = useLocale();
  const t = useTranslations("layout.section_footer");
  const tCta = useTranslations("about_us.section_final_cta");

  const buttonsDesign =
    "flex flex-row group justify-center duration-300 items-center gap-2 py-5 px-10 md:px-13 rounded-xl w-full lg:w-auto";
  const socialsClassname =
    "p-2 duration-300 rounded-full relative overflow-hidden group";

  useEffect(() => {
    if (!showCta) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisiblePercentage(entry.intersectionRatio * 100);
      },
      {
        threshold: Array.from({ length: 101 }, (_, i) => i / 100),
      },
    );

    if (footerRef.current) observer.observe(footerRef.current);

    return () => observer.disconnect();
  }, [showCta]);

  return (
    <footer
      className="z-0 relative flex flex-col items-center bg-black pb-16 lg:pb-0 w-full overflow-hidden"
      ref={footerRef}
    >
      {/* Optional About Us Final CTA matching exact original c513e05 footer design */}
      {showCta && (
        <>
          <div className="z-10 relative flex flex-col gap-10 px-5 py-20 w-full lg:w-3/5 text-white">
            <div className="flex flex-col justify-between items-center gap-5 text-center">
              <Image
                src="/branding/isotipo.svg"
                alt=""
                width={100}
                height={100}
              />
              <h2
                className="w-full"
                style={{
                  fontSize: "clamp(2rem, 9vw, 3.75rem)",
                  wordBreak: "normal",
                  overflowWrap: "normal",
                  hyphens: "none",
                }}
              >
                <span>{tCta("title.0")}</span>
                <span className="text-primary2-500">{tCta("title.1")}</span>
                <span>{tCta("title.2")}</span>
              </h2>

              <p className="text-neutral2-500 md:text-xl">{tCta("text")}</p>
            </div>

            <div className="flex lg:flex-row flex-col justify-around gap-2 uppercase">
              <a
                href={WhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("click_whatsapp", { location: "about_final_cta" })
                }
                className={`${buttonsDesign} bg-green-500 hover:bg-green-600 text-white`}
              >
                <WhatsApp className="group-hover:-translate-y-2 duration-300" />
                <span className="ml-2">{tCta("buttons.0")}</span>
              </a>

              <Link
                href={`/${locale}#section-cases`}
                className={`${buttonsDesign} border-2 border-primary2-500 hover:bg-primary2-500 text-white`}
              >
                <span className="ml-2">{tCta("buttons.1")}</span>
                <ArrowRightUp
                  size={15}
                  strokeWidth={4}
                  className="group-hover:-translate-y-2 group-hover:translate-x-2 duration-300"
                />
              </Link>
            </div>
          </div>

          {/* Animated Radial Glow matching c513e05 */}
          <svg
            aria-hidden="true"
            className="z-0 mx-auto w-2/3 h-1 object-fill overflow-visible pointer-events-none"
          >
            <defs>
              <radialGradient
                id="radialGlowFooterCta"
                cx="50%"
                cy="50%"
                r="50%"
                fx="50%"
                fy="50%"
              >
                <stop offset="0%" stopColor="white" stopOpacity=".4" />
                <stop offset="50%" stopColor="#9f6637" stopOpacity="0.5" />
                <stop offset="70%" stopColor="#9f6637" stopOpacity="0.0" />
              </radialGradient>
            </defs>

            <ellipse
              cx="50%"
              cy="100%"
              ry="50vh"
              rx={`${visiblePercentage >= 10 ? visiblePercentage : 0}%`}
              fill="url(#radialGlowFooterCta)"
              stroke="white"
              strokeWidth={0}
              opacity={0.8}
              className="duration-300"
            />
          </svg>
        </>
      )}

      {/* Signature gradient decorator */}
      <div className="bg-linear-to-r from-black via-primary2-500 to-black w-full h-1" />

      {/* Sleek c513e05 Bottom Bar + Annex A/E Legal & Contact Links */}
      <div className="relative bg-black py-5 w-full text-neutral2-400 text-xs sm:text-sm">
        <div className="flex flex-col gap-3 mx-auto px-5 lg:px-0 w-full lg:w-2/3">
          <div className="flex md:flex-row flex-col justify-between items-center gap-4">
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-3 gap-y-1 text-center md:text-left">
              <span className="text-neutral1-500 font-medium">
                {t("brand_line")}
              </span>
              <span aria-hidden="true">·</span>
              <Link
                href={`/${locale}/aviso-de-privacidad`}
                className="text-white hover:text-primary2-500 underline underline-offset-4 transition-colors duration-200"
              >
                {t("privacy")}
              </Link>
              <span aria-hidden="true">·</span>
              <span>
                &copy; {currentYear} DNM. {t("copyright")}
              </span>
            </div>

            {/* Original c513e05 4 Round Social Hover Buttons */}
            <div className="flex flex-row items-center gap-6">
              <a
                className={socialsClassname}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <div className="top-0 left-0 absolute bg-linear-to-b from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 w-full h-full duration-300" />
                <Instagram
                  color="#fff"
                  size={20}
                  strokeWidth={0.5}
                  className="relative"
                />
              </a>
              <a
                className={socialsClassname}
                href={WhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                onClick={() =>
                  trackEvent("click_whatsapp", { location: "footer" })
                }
              >
                <div className="top-0 left-0 absolute bg-linear-to-b from-green-400 to-green-700 opacity-0 group-hover:opacity-100 w-full h-full duration-300" />
                <WhatsApp
                  color="#fff"
                  size={20}
                  strokeWidth={0.5}
                  className="relative"
                />
              </a>
              <a
                className={socialsClassname}
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
              >
                <div className="top-0 left-0 absolute bg-linear-to-b from-cyan-500 to-red-500 opacity-0 group-hover:opacity-100 w-full h-full duration-300" />
                <Tiktok
                  color="#fff"
                  size={20}
                  strokeWidth={5}
                  className="relative"
                />
              </a>
              <a
                className={socialsClassname}
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label={CONTACT_EMAIL}
              >
                <div className="top-0 left-0 absolute bg-linear-to-b from-primary2-400 to-primary2-700 opacity-0 group-hover:opacity-100 w-full h-full duration-300" />
                <Email color="#fff" size={20} className="relative" />
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center md:justify-start items-center gap-x-5 gap-y-1 text-neutral2-500 text-xs"
          >
            <Link
              href={`/${locale}/about_us`}
              className="hover:text-white transition-colors duration-200"
            >
              {t("links.aboutUs")}
            </Link>
            <Link
              href={`/${locale}#section-method`}
              className="hover:text-white transition-colors duration-200"
            >
              {t("links.method")}
            </Link>
            <Link
              href={`/${locale}#section-cases`}
              className="hover:text-white transition-colors duration-200"
            >
              {t("links.cases")}
            </Link>
            <Link
              href={`/${locale}#section-contact-form`}
              className="hover:text-white transition-colors duration-200"
            >
              {t("links.contact")}
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-primary2-400 transition-colors duration-200"
            >
              {CONTACT_EMAIL}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
