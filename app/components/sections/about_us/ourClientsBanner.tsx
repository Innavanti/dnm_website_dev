import { useTranslations } from "next-intl";
import Image from "next/image";

const CLIENT_LOGOS = [
  { file: "a_j_garnica", alt: "Arq. José Garnica" },
  { file: "elite", alt: "Elite" },
  { file: "gabriela_torres", alt: "Gabriela Torres" },
  { file: "jgs", alt: "JGS Arquitectos" },
  { file: "l_m_de_oca", alt: "Luis Montes de Oca" },
];

export const OurClientsBanner = () => {
  const t = useTranslations("about_us.section_OurClientsBanner");

  return (
    <section className="relative flex flex-col justify-around items-center gap-7 xl:gap-9 bg-primary1-900 mx-auto px-0 py-20 w-full h-full overflow-hidden">
      {/* Top */}
      <div className="flex flex-col justify-between gap-5 px-5 w-full text-white">
        <p
          className="prologue-title w-full text-center"
          style={{
            fontSize: "1.5rem",
          }}
        >
          <span className="md:text-2xl">{t("pre-title")}</span>
        </p>
        <p className="w-full md:text-5xl text-center uppercase">
          {t("title")}
        </p>
      </div>

      {/* Banner (overflow-hidden prevents mobile scale-200 blowout) */}
      <div className="flex flex-row w-full overflow-hidden text-white scale-200 md:scale-100">
        <BannerContent />
        <BannerContent ariaHidden />
      </div>
    </section>
  );
};

const BannerContent = ({ ariaHidden = false }: { ariaHidden?: boolean }) => {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex flex-row justify-around px-0 w-full text-white shrink-0 grow"
      style={{
        animationName: "ourClientsBannerSlide",
        animationDuration: "14s",
        animationIterationCount: "infinite",
        animationTimingFunction: "linear",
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
      {CLIENT_LOGOS.map((client, index) => (
        <div
          className="relative w-1/6"
          key={`Client-image-${client.file}-${index}`}
        >
          <Image
            src={`/clients/${client.file}.svg`}
            alt={ariaHidden ? "" : client.alt}
            width={1000}
            height={200}
            className={`w-full h-20 object-contain shrink-0 grow ${
              client.file === "elite" ? "p-3" : ""
            } ${client.file === "jgs" || client.file === "a_j_garnica" ? "p-2" : ""}`}
          />
        </div>
      ))}
    </div>
  );
};
