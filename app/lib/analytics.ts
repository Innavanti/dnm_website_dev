export type CookieConsentValue = "accepted" | "declined";

const CONSENT_STORAGE_KEY = "dnm_cookie_consent";
export const CONSENT_EVENT_NAME = "dnm-cookie-consent-change";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: {
      track: (event: string, params?: Record<string, unknown>) => void;
    };
  }
}

export function getCookieConsent(): CookieConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === "accepted" || stored === "declined") {
      return stored;
    }
    return null;
  } catch {
    return null;
  }
}

export function setCookieConsent(value: CookieConsentValue): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    window.dispatchEvent(
      new CustomEvent<CookieConsentValue>(CONSENT_EVENT_NAME, { detail: value }),
    );
  } catch {
    // Ignore storage errors in private browsing modes
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === "undefined") return;
  if (getCookieConsent() === "declined") return;

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  if (typeof window.fbq === "function") {
    if (eventName === "form_submit") {
      window.fbq("track", "Lead", params);
    } else {
      window.fbq("trackCustom", eventName, params);
    }
  }

  if (window.ttq && typeof window.ttq.track === "function") {
    window.ttq.track(
      eventName === "form_submit" ? "SubmitForm" : eventName,
      params,
    );
  }
}

