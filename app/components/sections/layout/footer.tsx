"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  WhatsAppLink,
  currentYear,
} from "@/app/constants/constants";
import { trackEvent } from "@/app/lib/analytics";

export const Footer = () => {
  const t = useTranslations("layout.section_footer");
  const locale = useLocale();

  return (
    <footer className="relative bg-[#0D0D0A] pb-20 lg:pb-0 border-t border-white/10 w-full text-neutral2-300">
      <div className="bg-linear-to-r from-transparent via-primary2-500/70 to-transparent w-full h-px" />

      <div className="flex flex-col gap-8 mx-auto px-5 lg:px-0 py-12 w-full lg:w-3/4">
        <div className="flex lg:flex-row flex-col justify-between items-start lg:items-center gap-6">
          {/* Brand line */}
          <div className="flex flex-row items-center gap-3">
            <Image
              src="/branding/isotipo.svg"
              alt=""
              width={32}
              height={32}
              className="w-8 h-auto"
            />
            <p className="font-medium text-neutral1-500 text-sm md:text-base">
              {t("brand_line")}
            </p>
          </div>

          {/* Navigation links */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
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
          </nav>
        </div>

        <div className="bg-white/10 w-full h-px" />

        {/* Contact & Legal */}
        <div className="flex lg:flex-row flex-col justify-between items-start lg:items-center gap-4 text-neutral2-400 text-xs md:text-sm">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-primary2-400 transition-colors duration-200"
            >
              {CONTACT_EMAIL}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={WhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("click_whatsapp", { location: "footer" })
              }
              className="hover:text-primary2-400 transition-colors duration-200"
            >
              WhatsApp
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary2-400 transition-colors duration-200"
            >
              Instagram
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link
              href={`/${locale}/aviso-de-privacidad`}
              className="hover:text-white underline underline-offset-4 transition-colors duration-200"
            >
              {t("privacy")}
            </Link>
            <span aria-hidden="true">·</span>
            <span>
              &copy; {currentYear} DNM. {t("copyright")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
