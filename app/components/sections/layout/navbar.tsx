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
      <div className="top-0 left-0 z-50 fixed bg-black/45 backdrop-blur-lg w-full h-15">
        <NavbarMobileTopBar
          isotipoLink={isotipoLink}
          onLogoClick={handleLogoClick}
        />
        <NavbarDesktop
          options={optionList}
          isotipoLink={isotipoLink}
          onLogoClick={handleLogoClick}
        />
      </div>
    </>
  );
};

const NavbarMobileTopBar = ({
  isotipoLink,
  onLogoClick,
}: {
  isotipoLink: string;
  onLogoClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) => {
  const t = useTranslations("layout.section_navbar");
  const locale = useLocale();
  const [showMenu, setShowMenu] = useState(false);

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
      <header className="lg:hidden left-0 z-10 flex flex-row justify-between items-center px-6 w-full h-full text-white text-lg">
        <Link
          href={isotipoLink}
          onClick={(e) => {
            closeMenu();
            onLogoClick(e);
          }}
        >
          <Image
            src={isotipo}
            alt={t("logo_alt")}
            height={40}
            width={40}
            className="my-auto w-auto h-7"
          />
        </Link>

        {!showMenu && (
          <button
            type="button"
            aria-label={t("open_menu")}
            aria-expanded={showMenu}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setShowMenu(true)}
            className="flex justify-center items-center p-1 border border-primary2-500 rounded-sm w-10 h-10 text-white cursor-pointer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <path
                d="M 20,30 h 60 m-60,20 h60 m-60,20 h60"
                stroke="white"
                strokeWidth={10}
              />
            </svg>
          </button>
        )}
      </header>

      {/* Full-screen opaque overlay rendered outside backdrop-blur container so fixed/h-dvh never clips */}
      {showMenu && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t("open_menu")}
          className="lg:hidden inset-0 z-[60] fixed flex flex-col bg-[#0D0D0A] w-screen h-dvh overflow-y-auto"
          style={{
            animationName: "OpacityFrames",
            animationDuration: "0.25s",
            animationIterationCount: "1",
          }}
        >
          {/* Glow Background matching original c513e05 */}
          <svg
            aria-hidden="true"
            className="top-0 left-0 absolute w-full h-full object-fill pointer-events-none"
            stroke="white"
            strokeWidth={0}
          >
            <defs>
              <radialGradient
                id="mobileMenuHeroGlow"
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
            <circle
              cx="100%"
              cy="50%"
              r="100%"
              fill="url(#mobileMenuHeroGlow)"
              opacity={0.5}
              stroke="white"
            />
          </svg>

          {/* Top bar */}
          <div className="z-10 relative flex flex-row justify-between items-center px-6 w-full h-15 shrink-0 text-white text-lg">
            <Link
              href={isotipoLink}
              onClick={(e) => {
                closeMenu();
                onLogoClick(e);
              }}
            >
              <Image
                src={isotipo}
                alt={t("logo_alt")}
                height={40}
                width={40}
                className="my-auto w-auto h-7"
              />
            </Link>

            <button
              type="button"
              aria-label={t("close_menu")}
              aria-expanded={showMenu}
              onClick={closeMenu}
              className="flex justify-center items-center p-1 border border-primary2-500 rounded-sm w-10 h-10 text-white cursor-pointer"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full"
                stroke="white"
                strokeWidth={10}
              >
                <path d="M 20,20 l 60,60" />
                <path d="M 80,20 l -60,60" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <nav
            aria-label="Mobile"
            className="z-10 relative flex flex-col justify-between gap-6 p-6 w-full grow"
          >
            <div className="flex flex-col gap-5 text-white text-2xl">
              {optionList.map((option) => (
                <Link
                  href={option.href}
                  key={`navbar-option-${option.name}`}
                  onClick={closeMenu}
                  className="py-1 hover:text-primary2-400 transition-colors duration-200"
                >
                  {option.text}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4 mt-auto pb-8">
              <div className="pb-2">
                <LanguageButton />
              </div>

              <Link
                href={`/${locale}#section-contact-form`}
                onClick={() => {
                  trackEvent("click_agendar", { location: "mobile_menu" });
                  closeMenu();
                }}
                className="flex flex-row justify-center items-center gap-2 bg-primary2-500 hover:bg-primary2-700 px-5 py-3.5 rounded-xl w-full font-semibold text-white text-center uppercase transition-colors duration-200"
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
                className="flex flex-row justify-center items-center gap-2.5 px-5 py-3 border border-primary2-500/60 hover:border-green-500 rounded-xl w-full text-neutral1-500 text-center transition-colors duration-200"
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
    <header className="hidden left-0 z-10 absolute lg:flex flex-row justify-between px-[100px] py-7 lg:py-2 2xl:py-2 w-full text-white 2xl:text-md text-lg">
      {/* Left-side menu */}
      <nav aria-label="Primary" className="flex flex-row lg:gap-5 text-white">
        <Link
          href={isotipoLink}
          onClick={onLogoClick}
          className="my-auto"
          scroll={true}
        >
          <Image src={isotipo} alt={t("logo_alt")} height={40} width={40} />
        </Link>

        {options.map((option) => (
          <Link
            href={option.href}
            key={`navbar-option-${option.name}`}
            className="hover:bg-slate-200/20 my-auto px-4 py-2 rounded-xl w-fit h-min align-middle duration-300"
          >
            {option.text}
          </Link>
        ))}
      </nav>

      {/* Right-side menu */}
      <div className="flex flex-row gap-5 text-sm">
        <LanguageButton />
        <WhatsAppButton />
      </div>
    </header>
  );
};

const WhatsAppButton = () => {
  const t = useTranslations("layout.section_navbar");
  const [showAnimation, setShowAnimation] = useState(false);

  return (
    <a
      href={WhatsAppLink}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("click_whatsapp", { location: "navbar" })}
      className={`flex cursor-pointer relative flex-row duration-300 my-auto px-5 py-1 lg:border 2xl:border-2 rounded-full w-fit h-fit ${
        showAnimation
          ? "bg-green-500 border-green-500"
          : "bg-primary1-500 border-primary2-100"
      }`}
      onMouseEnter={() => setShowAnimation(true)}
      onMouseLeave={() => setShowAnimation(false)}
    >
      <Image
        src={whatsappIcon}
        alt=""
        width={20}
        height={20}
        className={`my-auto duration-200 ${
          showAnimation
            ? "opacity-100 translate-x-0 mr-2 w-4 h-4"
            : "w-0 h-0 opacity-0 translate-x-10/12 mr-0"
        }`}
      />
      <span className="my-auto w-full h-fit">{t("whatsappBtn")}</span>
      <Image
        src={whatsappIcon}
        alt=""
        width={20}
        height={20}
        className={`my-auto ${!showAnimation ? "w-4 h-4 ml-2" : "w-0 h-0 ml-0"}`}
      />
    </a>
  );
};

const LanguageButton = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [showAnimation, setShowAnimation] = useState(false);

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
      onMouseEnter={() => setShowAnimation(true)}
      onMouseLeave={() => setShowAnimation(false)}
      aria-label={isEn ? "Cambiar idioma a Español" : "Switch language to English"}
      className="relative flex bg-transparent border-0 p-0 text-white cursor-pointer"
    >
      <div
        className={`duration-300 flex flex-row gap-5 bg-primary1-500 my-auto px-2 2xl:px-4 py-1 border border-primary2-100 2xl:border-2 rounded-full w-fit lg:h-fit transition-all ${
          showAnimation ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="my-auto w-fit h-fit font-bold align-middle">
          {!isEn ? "EN" : "ES"}
        </span>
        <Image
          src={!isEn ? usFlag : mxFlag}
          alt=""
          width={20}
          height={20}
          className="my-auto w-4 h-4"
        />
      </div>
      <div
        className={`my-auto top-1/2 -translate-y-1/2 duration-300 absolute flex flex-row gap-5 bg-primary1-500 hover:bg-opacity-80 lg:my-auto px-2 2xl:px-4 py-1 border border-primary2-100 2xl:border-2 rounded-full w-fit lg:h-fit transition-all ${
          !showAnimation ? "opacity-100" : "opacity-0"
        }`}
      >
        <Image
          src={isEn ? usFlag : mxFlag}
          alt=""
          width={20}
          height={20}
          className="my-auto w-4 h-4"
        />
        <span className="my-auto w-fit h-fit font-bold uppercase align-middle">
          {locale}
        </span>
      </div>
    </button>
  );
};
