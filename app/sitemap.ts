import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/constants/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about_us", "/aviso-de-privacidad"];
  const lastModified = new Date("2026-04-01");

  return routes.flatMap((route) => [
    {
      url: `${SITE_URL}/es${route}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : route === "/about_us" ? 0.8 : 0.4,
      alternates: {
        languages: {
          "es-MX": `${SITE_URL}/es${route}`,
          "en-US": `${SITE_URL}/en${route}`,
        },
      },
    },
    {
      url: `${SITE_URL}/en${route}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 0.9 : route === "/about_us" ? 0.7 : 0.3,
      alternates: {
        languages: {
          "es-MX": `${SITE_URL}/es${route}`,
          "en-US": `${SITE_URL}/en${route}`,
        },
      },
    },
  ]);
}

