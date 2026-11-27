import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  const tagline = isEn
    ? "Executive Personal Branding for the C-Suite."
    : "Executive Personal Branding para C-Suite.";
  const subtitle = isEn ? "Your brand, directed." : "Tu marca, dirigida.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 88px",
          backgroundColor: "#0D0D0A",
          backgroundImage:
            "radial-gradient(circle at 80% 35%, rgba(199, 120, 38, 0.28) 0%, rgba(13, 13, 10, 0) 60%)",
          color: "#F5F5F3",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              border: "2px solid #C77826",
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#F5F5F3",
            }}
          >
            DNM
          </div>
          <span
            style={{
              fontSize: "20px",
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              color: "#C77826",
            }}
          >
            Brand Direction
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#F5F5F3",
            }}
          >
            {subtitle}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 400,
              lineHeight: 1.35,
              color: "#D9A56E",
            }}
          >
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(245, 245, 243, 0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#B4B4B3",
          }}
        >
          <span>agenciadnm.com</span>
          <span style={{ color: "#C77826" }}>C-Suite · Latin America</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

