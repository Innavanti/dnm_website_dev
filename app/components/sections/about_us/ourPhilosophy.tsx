import { useTranslations } from "next-intl";
import Image from "next/image";

export const OurPhilosophy = () => {
  const t = useTranslations("about_us.section_ourPhilosophy");

  const cardsIconProps = {
    width: 24,
    height: 24,
    className: "w-5 h-5 shrink-0",
  };

  const cardsInfo = [
    {
      icon: (
        <Image src="/icons/CircleDotOrange.svg" alt="" {...cardsIconProps} />
      ),
      title: t("cards_info_0.title.0"),
      titleHighlight: t("cards_info_0.title.1"),
      text: t("cards_info_0.text"),
      gradientTop: false,
    },
    {
      icon: <Image src="/icons/CompassOrange.svg" alt="" {...cardsIconProps} />,
      title: t("cards_info_1.title.0"),
      titleHighlight: t("cards_info_1.title.1"),
      text: t("cards_info_1.text"),
      gradientTop: false,
    },
    {
      icon: <Image src="/icons/CompassOrange.svg" alt="" {...cardsIconProps} />,
      title: t("cards_info_2.title.0"),
      titleHighlight: t("cards_info_2.title.1"),
      text: t("cards_info_2.text"),
      gradientTop: true,
    },
    {
      icon: <Image src="/icons/LayersOrange.svg" alt="" {...cardsIconProps} />,
      title: t("cards_info_3.title.0"),
      titleHighlight: t("cards_info_3.title.1"),
      text: t("cards_info_3.text"),
      gradientTop: true,
    },
  ];

  return (
    <section className="relative flex flex-col items-center gap-8 xl:gap-12 bg-black mx-auto px-5 md:px-0 py-14 md:py-20 w-full">
      {/* Header */}
      <div className="flex flex-col gap-3 mx-auto w-full md:w-3/4 text-white text-center">
        <p className="eyebrow">{t("pre-title")}</p>
        <h2>
          <span>{t("title.0")}</span>
          <span className="text-primary2-500">{t("title.1")}</span>
          <span>{t("title.2")}</span>
        </h2>
        <p className="text-neutral2-400 text-base md:text-xl">
          {t("sub-title")}
        </p>
      </div>

      {/* Responsive Grid: 1 column below 768px (Ficha 03), 2x2 on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-2 bg-slate-900/20 border border-primary2-500/40 md:border-white/15 divide-y md:divide-y-0 divide-primary2-500/40 rounded-2xl w-full overflow-hidden text-white">
        {cardsInfo.map((card, idx) => (
          <Card
            key={`philosophy-card-${idx}`}
            {...card}
            index={idx}
          />
        ))}
      </div>
    </section>
  );
};

const Card = ({
  icon,
  title,
  titleHighlight,
  text,
  gradientTop,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  titleHighlight: string;
  text: string;
  gradientTop: boolean;
  index: number;
}) => {
  const desktopBorders = [
    "md:border-r md:border-b md:border-white/15",
    "md:border-b md:border-white/15",
    "md:border-r md:border-white/15",
    "",
  ][index];

  return (
    <article
      className={`group relative flex flex-col gap-3 p-6 md:p-10 w-full ${desktopBorders}`}
    >
      <div
        aria-hidden="true"
        className={`inset-0 absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none ${
          gradientTop
            ? "bg-linear-to-b from-white/10 to-transparent"
            : "bg-linear-to-b from-transparent to-white/10"
        }`}
      />

      {/* Normal document flow: 20px icon -> title -> paragraph */}
      <div className="z-10 relative">{icon}</div>

      <h3 className="z-10 relative flex flex-wrap gap-x-1.5 font-semibold text-lg md:text-xl leading-snug">
        <span className="text-white">{title}</span>
        <span className="text-primary2-500">{titleHighlight}</span>
      </h3>

      <p className="z-10 relative text-neutral2-300 text-sm md:text-base leading-relaxed">
        {text}
      </p>
    </article>
  );
};
