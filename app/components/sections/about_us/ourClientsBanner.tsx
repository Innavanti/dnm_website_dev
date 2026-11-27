import { useTranslations } from "next-intl";
import Image from "next/image";

const CLIENT_LOGOS = [
  { file: "elite", alt: "Elite" },
  { file: "gabriela_torres", alt: "Gabriela Torres" },
  { file: "l_m_de_oca", alt: "Luis Montes de Oca" },
];

export const OurClientsBanner = () => {
  const t = useTranslations("about_us.section_OurClientsBanner");

  return (
    <section className="relative flex flex-col justify-around items-center gap-8 bg-primary1-900 mx-auto py-16 md:py-20 w-full overflow-hidden">
      <div className="flex flex-col gap-3 px-5 w-full text-white text-center">
        <p className="eyebrow">{t("pre-title")}</p>
        <h2>{t("title")}</h2>
      </div>

      {/* Contained infinite marquee — overflow-hidden prevents mobile layout blowout (Ficha 02 & 08) */}
      <div className="relative flex flex-row w-full overflow-hidden">
        <BannerTrack />
        <BannerTrack ariaHidden />
      </div>
    </section>
  );
};

const BannerTrack = ({ ariaHidden = false }: { ariaHidden?: boolean }) => {
  const repeated = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex flex-row justify-around items-center gap-10 px-5 min-w-full shrink-0"
      style={{
        animation: "ourClientsBannerSlide 16s linear infinite",
      }}
    >
      <style>
        {`
          @keyframes ourClientsBannerSlide {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }
        `}
      </style>
      {repeated.map((client, index) => (
        <div
          className="flex justify-center items-center w-36 sm:w-44 md:w-52 shrink-0"
          key={`client-logo-${client.file}-${index}`}
        >
          <Image
            src={`/clients/${client.file}.svg`}
            alt={ariaHidden ? "" : client.alt}
            width={240}
            height={80}
            className={`w-full h-14 md:h-16 object-contain ${
              client.file === "elite" ? "p-2" : ""
            }`}
          />
        </div>
      ))}
    </div>
  );
};
