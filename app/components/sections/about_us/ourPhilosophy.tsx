import { useTranslations } from "next-intl";
import Image from "next/image";

export const OurPhilosophy = () => {
  const t = useTranslations("about_us.section_ourPhilosophy");

  const cardsInfo = [
    {
      icon: (
        <Image
          src="/icons/CircleDotOrange.svg"
          width={32}
          height={32}
          alt=""
          className="w-5 h-5 md:w-8 md:h-8 aspect-square relative shrink-0"
        />
      ),
      title: t("cards_info_0.title.0"),
      titleHighlight: t("cards_info_0.title.1"),
      text: t("cards_info_0.text"),
      gradientTop: false,
    },
    {
      icon: (
        <Image
          src="/icons/CompassOrange.svg"
          width={32}
          height={32}
          alt=""
          className="w-5 h-5 md:w-8 md:h-8 aspect-square relative shrink-0"
        />
      ),
      title: t("cards_info_1.title.0"),
      titleHighlight: t("cards_info_1.title.1"),
      text: t("cards_info_1.text"),
      gradientTop: false,
    },
    {
      icon: (
        <Image
          src="/icons/CompassOrange.svg"
          width={32}
          height={32}
          alt=""
          className="w-5 h-5 md:w-8 md:h-8 aspect-square relative shrink-0"
        />
      ),
      title: t("cards_info_2.title.0"),
      titleHighlight: t("cards_info_2.title.1"),
      text: t("cards_info_2.text"),
      gradientTop: true,
    },
    {
      icon: (
        <Image
          src="/icons/LayersOrange.svg"
          width={32}
          height={32}
          alt=""
          className="w-5 h-5 md:w-8 md:h-8 aspect-square relative shrink-0"
        />
      ),
      title: t("cards_info_3.title.0"),
      titleHighlight: t("cards_info_3.title.1"),
      text: t("cards_info_3.text"),
      gradientTop: true,
    },
  ];

  return (
    <section className="relative flex flex-col justify-around items-center gap-7 xl:gap-12 bg-black mx-auto px-5 md:px-0 py-20 w-full h-full">
      {/* Top */}
      <div className="flex flex-col gap-5 mx-auto w-full md:w-3/5 text-white">
        <p className="prologue-title text-center">{t("pre-title")}</p>
        <h2 className="w-full text-center">
          <span className="md:text-5xl">{t("title.0")}</span>
          <span className="text-primary2-500 md:text-5xl">{t("title.1")}</span>
          <span className="md:text-5xl">{t("title.2")}</span>
        </h2>
        <p className="w-full text-neutral2-500 text-lg md:text-xl text-center">
          {t("sub-title")}
        </p>
      </div>

      {/* Grid: 1 col below 768px (Ficha 03: 24px padding, thin ochre 40% separator), exact 2x2 architectural grid on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-2 bg-slate-900/20 border border-primary2-500/40 md:border-0 md:border-r md:border-white/20 divide-y divide-primary2-500/40 md:divide-y-0 w-full h-full text-white">
        {cardsInfo.map((card, index) => (
          <Card key={`philosophy-card-${index}`} {...card} index={index} />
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
  const desktopBorders =
    index < 2
      ? "md:border-l md:border-white/20"
      : "md:border-l md:border-t md:border-b md:border-white/20";

  return (
    <article
      className={`group relative flex flex-col gap-3 p-6 md:p-10 md:pt-15 w-full h-full ${desktopBorders}`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 duration-300 pointer-events-none ${
          gradientTop
            ? "bg-linear-to-b from-white/10 to-transparent"
            : "bg-linear-to-b from-transparent to-white/10"
        }`}
      />

      {/* Normal document flow on mobile & desktop: icon -> title -> paragraph */}
      {icon}
      <h3 className="relative flex flex-col pl-0 md:group-hover:pl-2 text-lg md:text-xl duration-300">
        <span className="font-semibold text-white">{title}</span>
        <span className="font-semibold text-primary2-500">
          {titleHighlight}
        </span>
      </h3>
      <p className="relative flex flex-col pt-1 md:pt-3">
        <span className="md:min-h-20 text-neutral2-500 text-sm md:text-base">
          {text}
        </span>
      </p>

      <span
        aria-hidden="true"
        className="top-1/3 left-0 absolute bg-slate-500 rounded-r-2xl w-2 h-10 group-hover:h-14 duration-300"
      />
    </article>
  );
};
