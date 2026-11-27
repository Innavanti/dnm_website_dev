"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import isotipo from "@/public/branding/isotipo.svg";
import usFlag from "@/public/icons/us.svg";
import mxFlag from "@/public/icons/mx.svg";
import whatsappIcon from "@/public/icons/whatsapp.svg";
import { WhatsAppLink } from "@/app/constants/constants";
import { ArrowRightUp, WhatsApp } from "../../icons/icons";
import { trackEvent } from "@/app/lib/analytics";

interface NavOption {
  name: string;
  text: string;
  href: string;
}

export const Navbar = () => {
  const t = useTranslations("layout.section_navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const isotipoLink = `/${locale}`;

  const optionList: NavOption[] = [
    {
      name: "aboutUs",
      text: t("options.aboutUs"),
      href: `/${locale}/about_us`,
    },
    {
      name: "method",
      text: t("options.method"),
      href: `/${locale}#section-method`,
    },
    {
      name: "cases",
      text: t("options.cases"),
      href: `/${locale}#section-cases`,
    },
    {
      name: "contact",
      text: t("options.contact"),
      href: `/${locale}#section-contact-form`,
    },
  ];

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === `/${locale}` || pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <NavbarMobile
        options={optionList}
        isotipoLink={isotipoLink}
        onLogoClick={handleLogoClick}
      />
      <NavbarDesktop
        options={optionList}
        isotipoLink={isotipoLink}
        onLogoClick={handleLogoClick}
      />
    </>
  );
};

const NavbarMobile = ({
  options,
  isotipoLink,
  onLogoClick,
}: {
  options: NavOption[];
  isotipoLink: string;
  onLogoClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) => {
  const t = useTranslations("layout.section_navbar");
  const locale = useLocale();
  const [showMenu, setShowMenu] = useState(false);

  const closeMenu = () => setShowMenu(false);

  useEffect(() => {
    if (!showMenu) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowMenu(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showMenu]);

  return (
    <>
      <header className="lg:hidden top-0 left-0 right-0 z-50 fixed backdrop-blur-lg bg-[#0D0D0A]/80 border-b border-white/10 w-full h-16 text-white">
        <div className="flex flex-row justify-between items-center px-5 w-full h-full text-white">
          <Link
            href={isotipoLink}
            onClick={(e) => {
              closeMenu();
              onLogoClick(e);
            }}
            className="flex items-center py-2"
          >
            <Image
              src={isotipo}
              alt={t("logo_alt")}
              height={32}
              width={32}
              className="w-auto h-7"
            />
          </Link>

          {!showMenu && (
            <button
              type="button"
              aria-label={t("open_menu")}
              aria-expanded={showMenu}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setShowMenu(true)}
              className="flex justify-center items-center p-2 border border-primary2-500 rounded-md w-10 h-10 text-white cursor-pointer"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          )}
        </div>
      </header>

      {showMenu && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t("open_menu")}
          className="lg:hidden inset-0 z-50 fixed flex flex-col bg-[#0D0D0A] w-screen h-dvh overflow-y-auto animate-fade-in"
        >
          {/* Subtle decorative glow */}
          <svg
            aria-hidden="true"
            className="top-0 left-0 absolute w-full h-full pointer-events-none"
          >
            <defs>
              <radialGradient id="mobileMenuGlow" cx="85%" cy="20%" r="70%">
                <stop offset="0%" stopColor="#c77826" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0D0D0A" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#mobileMenuGlow)" />
          </svg>

          {/* Top bar inside full-screen menu */}
          <div className="z-10 relative flex flex-row justify-between items-center px-5 border-b border-white/10 w-full h-16 shrink-0">
            <Link
              href={isotipoLink}
              onClick={(e) => {
                closeMenu();
                onLogoClick(e);
              }}
              className="flex items-center py-2"
            >
              <Image
                src={isotipo}
                alt={t("logo_alt")}
                height={32}
                width={32}
                className="w-auto h-7"
              />
            </Link>

            <button
              type="button"
              aria-label={t("close_menu")}
              aria-expanded={showMenu}
              onClick={closeMenu}
              className="flex justify-center items-center p-2 border border-primary2-500 rounded-md w-10 h-10 text-white cursor-pointer"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Navigation links & CTAs */}
          <nav
            aria-label="Mobile"
            className="z-10 relative flex flex-col justify-between gap-8 p-6 w-full grow"
          >
            <div className="flex flex-col gap-5 pt-2 text-white text-2xl">
              {options.map((option) => (
                <Link
                  href={option.href}
                  key={`navbar-mobile-${option.name}`}
                  onClick={closeMenu}
                  className="py-1 border-b border-white/10 hover:text-primary2-400 transition-colors duration-200"
                >
                  {option.text}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4 pb-6">
              <div className="pb-2">
                <LanguageButton />
              </div>

              <Link
                href={`/${locale}#section-contact-form`}
                onClick={() => {
                  trackEvent("click_agendar", { location: "mobile_menu" });
                  closeMenu();
                }}
                className="flex flex-row justify-center items-center gap-2 bg-primary2-500 hover:bg-primary2-600 px-5 py-3.5 rounded-xl w-full font-semibold text-white text-center uppercase transition-colors duration-200"
              >
                <span>{t("mobile_cta")}</span>
                <ArrowRightUp size={12} strokeWidth={4} />
              </Link>

              <a
                href={WhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent("click_whatsapp", { location: "mobile_menu" });
                  closeMenu();
                }}
                className="flex flex-row justify-center items-center gap-2.5 px-5 py-3 border border-white/20 hover:border-green-500 rounded-xl w-full text-neutral1-500 text-center transition-colors duration-200"
              >
                <WhatsApp size={18} strokeWidth={0.5} color="#fff" />
                <span>{t("mobile_whatsapp")}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

const NavbarDesktop = ({
  options,
  isotipoLink,
  onLogoClick,
}: {
  options: NavOption[];
  isotipoLink: string;
  onLogoClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) => {
  const t = useTranslations("layout.section_navbar");

  return (
    <header className="hidden lg:flex top-0 left-0 right-0 z-50 fixed flex-row justify-between items-center backdrop-blur-lg bg-[#0D0D0A]/80 border-b border-white/10 px-12 xl:px-[100px] w-full h-16 text-white">
      <nav aria-label="Primary" className="flex flex-row items-center gap-5 text-white">
        <Link
          href={isotipoLink}
          onClick={onLogoClick}
          className="flex items-center mr-2"
        >
          <Image
            src={isotipo}
            alt={t("logo_alt")}
            height={36}
            width={36}
            className="w-auto h-8"
          />
        </Link>

        {options.map((option) => (
          <Link
            href={option.href}
            key={`navbar-desktop-${option.name}`}
            className="hover:bg-slate-200/15 px-4 py-2 rounded-xl text-white text-base transition-colors duration-200"
          >
            {option.text}
          </Link>
        ))}
      </nav>

      <div className="flex flex-row items-center gap-4 text-sm">
        <LanguageButton />
        <WhatsAppButton />
      </div>
    </header>
  );
};

const WhatsAppButton = () => {
  const t = useTranslations("layout.section_navbar");
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={WhatsAppLink}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("click_whatsapp", { location: "navbar" })}
      className={`flex cursor-pointer relative flex-row items-center gap-2 duration-200 px-5 py-1.5 border rounded-full ${
        hovered
          ? "bg-green-600 border-green-500 text-white"
          : "bg-primary1-500 border-primary2-100 text-white"
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Image
        src={whatsappIcon}
        alt=""
        width={16}
        height={16}
        className="w-4 h-4"
      />
      <span>{t("whatsappBtn")}</span>
    </a>
  );
};

const LanguageButton = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const isEn = locale === "en";
  const nextLocale = isEn ? "es" : "en";

  const toggleLanguage = () => {
    const cleanPath = pathname.replace(/^\/(es|en)(?=\/|$)/, "");
    const nextPath = `/${nextLocale}${cleanPath || ""}`;
    router.push(nextPath);
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={isEn ? "Cambiar idioma a Español" : "Switch language to English"}
      className="flex flex-row items-center gap-2.5 bg-primary1-500 hover:border-primary2-400 px-3.5 py-1.5 border border-primary2-100 rounded-full text-white text-xs font-bold uppercase transition-colors duration-200 cursor-pointer"
    >
      <Image
        src={isEn ? usFlag : mxFlag}
        alt=""
        width={16}
        height={16}
        className="w-4 h-4"
      />
      <span>{locale.toUpperCase()}</span>
      <span className="text-neutral2-500">/</span>
      <span className="text-neutral2-400">{nextLocale.toUpperCase()}</span>
    </button>
  );
};
