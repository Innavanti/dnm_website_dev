import { useTranslations } from "next-intl";
import Image from "next/image";
import { GARNICA_LINKEDIN_URL } from "@/app/constants/constants";

export const OurLeadership = () => {
  const t = useTranslations("about_us.section_ourLeadership");

  const founder = {
    imageSrc: "/leadership/garnica.png",
    alt: t("cards_info.card_0.alt"),
    title: t("cards_info.card_0.title"),
    subtitle: t("cards_info.card_0.subtitle"),
    text: t("cards_info.card_0.text"),
    instagram: "https://www.instagram.com/arqui.jose.garnica/",
    linkedin: GARNICA_LINKEDIN_URL,
    roles: t("cards_info.card_0.roles"),
  };

  return (
    <section className="relative flex flex-col justify-around items-center gap-4 bg-black mx-auto px-5 md:px-0 py-20 w-full h-full">
      {/* Header/Pre-title */}
      <p className="prologue-title w-full text-left">{t("pre-title")}</p>

      {/* Top */}
      <div className="flex md:flex-row flex-col justify-between gap-5 w-full text-white">
        <div className="w-full md:w-2/5">
          <h2 className="w-full text-left">
            <span className="text-4xl sm:text-5xl">{t("title.0")} </span>
            <span className="text-primary2-500 text-4xl sm:text-5xl">
              {t("title.1")}{" "}
            </span>
            <br />
            <span className="text-4xl sm:text-5xl">{t("title.2")}</span>
          </h2>
        </div>

        <p className="mb-auto w-full md:w-2/5 text-neutral2-500 text-lg">
          {t("text")}
        </p>
      </div>

      {/* Single Founder Card preserving c513e05 vertical card proportions */}
      <div className="flex justify-center mt-7 xl:mt-9 w-full text-white">
        <div className="w-full lg:w-1/2 bg-slate-900/20">
          <Card {...founder} />
        </div>
      </div>
    </section>
  );
};

const Card = ({
  imageSrc,
  alt,
  title,
  subtitle,
  text,
  instagram,
  linkedin,
  roles,
}: {
  imageSrc: string;
  alt: string;
  title: string;
  subtitle: string;
  text: string;
  instagram: string;
  linkedin: string;
  roles: string;
}) => {
  return (
    <article className="group relative flex flex-col border border-white/20 w-full h-fit grow">
      <Image
        src={imageSrc}
        alt={alt}
        className="w-full aspect-4/3 sm:aspect-square lg:aspect-4/3 object-cover object-top"
        width={1000}
        height={1000}
      />

      {/* TEXT BODY */}
      <div className="flex flex-col justify-between gap-5 bg-slate-950/50 p-6 md:p-7 text-base md:text-lg xl:text-xl">
        {/* Head */}
        <h3 className="relative flex flex-col pl-0 duration-300">
          <span className="font-semibold text-white">{title}</span>
          <span className="text-primary2-500 uppercase">{subtitle}</span>
        </h3>

        {/* Body */}
        <p className="relative flex flex-col">
          <span className="text-neutral2-200">{text}</span>
        </p>

        <div className="bg-slate-800 w-full h-0.5" />

        {/* Footer: LinkedIn first (if set), then Instagram (TikTok removed per Ficha 16) */}
        <div className="relative flex flex-row items-center gap-3 text-slate-200/80 lg:text-xs xl:text-lg 2xl:text-xl">
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn — ${title}`}
              className="flex justify-center items-center bg-black hover:invert p-2 rounded-full w-10 h-10 aspect-square text-white duration-300 shrink-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          )}

          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram — ${title}`}
            className="bg-black hover:invert my-auto p-1.5 rounded-full w-10 h-10 aspect-square duration-300 shrink-0"
          >
            <Image
              src="/icons/instagram.svg"
              width={40}
              height={40}
              alt="Instagram"
              className="w-full h-full"
            />
          </a>

          <span className="my-auto w-full uppercase">{roles}</span>
        </div>
      </div>
    </article>
  );
};
