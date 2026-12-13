export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.agenciadnm.com";

export const CONTACT_EMAIL = "contacto@agenciadnm.com";
export const CONTACT_PHONE = "+52 33 5086 8604";

export const WhatsAppLink =
  "https://wa.me/523350868604?text=Hola.%20Quiero%20agendar%20un%20Diagn%C3%B3stico%20Estrat%C3%A9gico%20para%20evaluar%20mi%20marca%20personal%20y%20entender%20c%C3%B3mo%20convertirla%20en%20un%20activo%20para%20mi%20negocio.";

export const INSTAGRAM_URL = "https://www.instagram.com/dnm.mx/";
export const TIKTOK_URL = "https://www.tiktok.com/@dnm.mx";

export const CALENDAR_URL = process.env.NEXT_PUBLIC_CALENDAR_URL?.trim() || "";
export const LEGAL_ENTITY_NAME =
  process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME?.trim() || "";
export const LEGAL_ADDRESS =
  process.env.NEXT_PUBLIC_LEGAL_ADDRESS?.trim() || "";
export const GARNICA_LINKEDIN_URL =
  process.env.NEXT_PUBLIC_GARNICA_LINKEDIN_URL?.trim() || "";

export const currentYear = 2026;
