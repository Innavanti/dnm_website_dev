import { useTranslations } from "next-intl";
import { Compass, Layers } from "../../icons/icons";

interface ParagraphItem {
  bold: string;
  rest: string;
}

export const WhoAreWe = () => {
  const t = useTranslations("about_us.section_whoAreWe");
  const paragraphs = t.raw("paragraphs") as ParagraphItem[];

  const bulletPoints = [
    { icon: <Compass strokeWidth={0.2} /> },
    { icon: <Compass strokeWidth={0.2} /> },
    { icon: <Layers strokeWidth={0.2} /> },
  ];

  return (
    <section className="relative flex md:flex-row flex-col justify-between items-start gap-8 xl:gap-12 bg-black mx-auto px-5 lg:px-0 py-14 md:py-20 w-full">
      {/* Left Side */}
      <div className="flex flex-col gap-3 w-full md:w-2/5 text-white">
        <p className="eyebrow">{t("pre-title")}</p>
        <h2 className="leading-tight">
          <span className="text-3xl sm:text-4xl lg:text-5xl">
            {t("title.0")}
          </span>
          <span className="text-primary2-500 text-3xl sm:text-4xl lg:text-5xl">
            {t("title.1")}
          </span>
          <span className="text-3xl sm:text-4xl lg:text-5xl">
            {t("title.2")}
          </span>
          <span className="text-3xl sm:text-4xl lg:text-5xl">
            {t("title.3")}
          </span>
        </h2>
      </div>

      {/* Right Side */}
      <div className="flex flex-col gap-6 w-full md:w-3/5 text-neutral2-300 text-base md:text-lg leading-relaxed">
        {paragraphs.map((p, idx) => (
          <p key={`who-we-are-p-${idx}`}>
            {p.bold && <strong className="text-white">{p.bold}</strong>}
            {p.rest}
          </p>
        ))}

        <div className="bg-white/10 my-2 w-full h-px" />

        <div className="gap-6 grid grid-cols-1 lg:grid-cols-3">
          {bulletPoints.map(({ icon }, index) => (
            <BulletPoint
              key={`bulletPoint-${index}`}
              icon={icon}
              title={t(`bullet_point_${index}.0`)}
              text={t(`bullet_point_${index}.1`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const BulletPoint = ({
  icon,
  text,
  title,
}: {
  icon: React.ReactNode;
  text: string;
  title: string;
}) => {
  return (
    <div className="group flex flex-row lg:flex-col items-start gap-4 w-full">
      <div className="bg-slate-900 p-2.5 border border-primary2-500 rounded-lg w-fit h-fit group-hover:-translate-y-1 transition-transform duration-200 shrink-0">
        {icon}
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-bold text-white text-lg">{title}</h3>
        <p className="text-neutral2-400 text-sm md:text-base leading-snug">
          {text}
        </p>
      </div>
    </div>
  );
};
