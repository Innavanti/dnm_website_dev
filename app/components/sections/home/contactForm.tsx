"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import Link from "next/link";
import { Email, Instagram, Send, WhatsApp } from "../../icons/icons";
import { useElementIntersectsScreen } from "@/app/hooks/useElementIntersectsScreen";
import {
  CALENDAR_URL,
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  WhatsAppLink,
} from "@/app/constants/constants";
import { useNotionSubmit } from "@/app/hooks/useNotionSubmit";
import {
  DiagnosticFormPayload,
  LeadClass,
} from "@/app/lib/leadClassifier";
import { trackEvent } from "@/app/lib/analytics";

type FieldName = Exclude<keyof DiagnosticFormPayload, "locale">;

export const ContactForm = () => {
  const t = useTranslations("home.section_contact");
  const containerRef = useRef<HTMLElement>(null);
  const { intersecting } = useElementIntersectsScreen(containerRef);

  const socialsClassname =
    "p-3 duration-200 rounded-full relative overflow-hidden group border border-white/10";

  return (
    <section
      ref={containerRef}
      className="relative flex flex-col items-center gap-10 pt-12 pb-16 lg:py-20 w-full overflow-hidden"
    >
      <div
        className="z-10 relative flex lg:flex-row flex-col lg:justify-between items-start gap-8 lg:gap-12 mx-auto px-5 lg:px-0 w-full lg:w-3/4 text-white"
        style={
          intersecting
            ? { animation: "SlideFromBottom 0.35s ease-out 1 backwards" }
            : { opacity: 0 }
        }
      >
        {/* Left Column: Summary & Channels (Instagram · WhatsApp · Email; TikTok removed per Annex A) */}
        <div className="flex flex-col gap-6 lg:w-2/5">
          <h2 className="w-full normal-case leading-tight">
            <span>{t("title.0")}</span>
            <span className="text-primary2-500">{t("title.1")}</span>
            <span>{t("title.2")}</span>
          </h2>

          <p className="text-neutral2-300 text-base md:text-lg leading-relaxed">
            {t("subtitle")}
          </p>

          <div className="flex flex-col gap-4 lg:mt-4 text-neutral2-300 text-base">
            <p>{t("socials")}</p>
            <div className="flex flex-row items-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={socialsClassname}
              >
                <span className="inset-0 absolute bg-linear-to-b from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                <Instagram
                  color="#fff"
                  size={24}
                  strokeWidth={0.5}
                  className="relative"
                />
              </a>

              <a
                href={WhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                onClick={() =>
                  trackEvent("click_whatsapp", { location: "contact_section" })
                }
                className={socialsClassname}
              >
                <span className="inset-0 absolute bg-linear-to-b from-green-500 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                <WhatsApp
                  color="#fff"
                  size={24}
                  strokeWidth={0.5}
                  className="relative"
                />
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label={CONTACT_EMAIL}
                className={socialsClassname}
              >
                <span className="inset-0 absolute bg-linear-to-b from-primary2-400 to-primary2-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                <Email color="#fff" size={24} className="relative" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: 11-Field Qualification Form */}
        <div className="relative rounded-2xl w-full lg:w-3/5 text-white">
          <Form />
        </div>
      </div>

      {/* Subtle Bottom Ambient Glow */}
      <svg
        aria-hidden="true"
        className="bottom-0 z-0 absolute w-full h-64 overflow-visible pointer-events-none"
      >
        <defs>
          <radialGradient
            id="radialGlowContactSection"
            cx="50%"
            cy="100%"
            r="65%"
          >
            <stop offset="0%" stopColor="#c77826" stopOpacity="0.25" />
            <stop offset="75%" stopColor="#9f6637" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse
          cx="50%"
          cy="100%"
          rx="70%"
          ry="100%"
          fill="url(#radialGlowContactSection)"
        />
      </svg>
    </section>
  );
};

const INITIAL_FORM: Omit<DiagnosticFormPayload, "locale"> = {
  nombre: "",
  empresa: "",
  correo: "",
  whatsapp: "",
  pais: "",
  posicion: "",
  evento: "",
  liderazgo: "",
  decisor: "",
  inversion: "",
  motivo: "",
};

const REQUIRED_FIELDS: FieldName[] = [
  "nombre",
  "empresa",
  "correo",
  "whatsapp",
  "pais",
  "posicion",
  "evento",
  "liderazgo",
  "decisor",
];

const Form = () => {
  const t = useTranslations("home.section_contact.form");
  const locale = useLocale();
  const formElementRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef(false);

  const [form, setForm] = useState<Omit<DiagnosticFormPayload, "locale">>(
    INITIAL_FORM,
  );
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});

  const {
    submitToNotion,
    loading,
    error: submitError,
    isSubmitted,
    leadClass,
    resetSubmit,
  } = useNotionSubmit();

  const validateSingleField = (
    name: FieldName,
    value: string,
  ): string | undefined => {
    const trimmed = value.trim();
    if (REQUIRED_FIELDS.includes(name) && !trimmed) {
      return t("errors.required");
    }
    if (name === "correo" && trimmed) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmed)) {
        return t("errors.email");
      }
    }
    if (name === "whatsapp" && trimmed) {
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 8 || digits.length > 16) {
        return t("errors.whatsapp");
      }
    }
    return undefined;
  };

  const handleFieldFocus = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("form_start", { locale });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const name = e.target.name as FieldName;
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Clear existing error immediately when user fixes input (modern-web-guidance `forms`)
    if (errors[name]) {
      const nextErr = validateSingleField(name, value);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        });
      }
    }
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const name = e.target.name as FieldName;
    const value = e.target.value;
    if (!value && !errors[name]) return;
    const fieldError = validateSingleField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: Partial<Record<FieldName, string>> = {};
    let firstInvalidField: FieldName | null = null;

    const orderedFields: FieldName[] = [
      "nombre",
      "empresa",
      "correo",
      "whatsapp",
      "pais",
      "posicion",
      "evento",
      "liderazgo",
      "decisor",
      "inversion",
      "motivo",
    ];

    for (const field of orderedFields) {
      const msg = validateSingleField(field, form[field]);
      if (msg) {
        nextErrors[field] = msg;
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    setErrors(nextErrors);

    if (firstInvalidField) {
      const invalidEl = formElementRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalidField}"]`,
      );
      invalidEl?.focus();
      return;
    }

    const resultClass = await submitToNotion({ ...form, locale });
    if (resultClass) {
      trackEvent("form_submit", { lead_class: resultClass, locale });
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    startedRef.current = false;
    resetSubmit();
  };

  if (isSubmitted && leadClass) {
    return (
      <SuccessScreen
        nombre={form.nombre}
        leadClass={leadClass}
        onReset={handleReset}
      />
    );
  }

  const countryOptions = t.raw("options.country") as string[];
  const roleOptions = t.raw("options.role") as string[];
  const eventOptions = t.raw("options.upcoming_event") as string[];
  const leadershipOptions = t.raw("options.leadership") as string[];
  const decisionOptions = t.raw("options.decision_maker") as string[];
  const investmentOptions = t.raw("options.investment_range") as string[];

  const baseControlClasses = (hasError: boolean) =>
    `w-full min-h-12 rounded-xl bg-neutral3-900/90 px-4 py-3 text-base text-neutral1-500 placeholder:text-neutral2-500 border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary2-500 ${
      hasError
        ? "border-red-500"
        : "border-white/15 hover:border-primary2-500/60"
    }`;

  return (
    <form
      ref={formElementRef}
      onSubmit={handleSubmit}
      onFocus={handleFieldFocus}
      noValidate
      className="relative flex flex-col gap-5 bg-[#0D0D0A]/95 p-5 sm:p-7 md:p-8 border border-primary2-500/40 rounded-2xl shadow-2xl"
    >
      {/* 1 col below 640px (Ficha 12), 2 cols on sm+ */}
      <div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
        {/* 1. Nombre completo */}
        <FormField
          id="field-nombre"
          label={t("labels.name")}
          required
          error={errors.nombre}
        >
          <input
            id="field-nombre"
            name="nombre"
            type="text"
            required
            autoComplete="name"
            value={form.nombre}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={t("placeholders.name")}
            aria-invalid={Boolean(errors.nombre)}
            aria-describedby={errors.nombre ? "err-field-nombre" : undefined}
            className={baseControlClasses(Boolean(errors.nombre))}
          />
        </FormField>

        {/* 2. Empresa */}
        <FormField
          id="field-empresa"
          label={t("labels.business_name")}
          required
          error={errors.empresa}
        >
          <input
            id="field-empresa"
            name="empresa"
            type="text"
            required
            autoComplete="organization"
            value={form.empresa}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={t("placeholders.business_name")}
            aria-invalid={Boolean(errors.empresa)}
            aria-describedby={errors.empresa ? "err-field-empresa" : undefined}
            className={baseControlClasses(Boolean(errors.empresa))}
          />
        </FormField>

        {/* 3. Correo */}
        <FormField
          id="field-correo"
          label={t("labels.email")}
          required
          error={errors.correo}
        >
          <input
            id="field-correo"
            name="correo"
            type="email"
            required
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={form.correo}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={t("placeholders.email")}
            aria-invalid={Boolean(errors.correo)}
            aria-describedby={errors.correo ? "err-field-correo" : undefined}
            className={baseControlClasses(Boolean(errors.correo))}
          />
        </FormField>

        {/* 4. WhatsApp */}
        <FormField
          id="field-whatsapp"
          label={t("labels.whatsapp")}
          required
          error={errors.whatsapp}
        >
          <input
            id="field-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            value={form.whatsapp}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={t("placeholders.whatsapp")}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={
              errors.whatsapp ? "err-field-whatsapp" : undefined
            }
            className={baseControlClasses(Boolean(errors.whatsapp))}
          />
        </FormField>

        {/* 5. País */}
        <FormField
          id="field-pais"
          label={t("labels.country")}
          required
          error={errors.pais}
        >
          <SelectControl
            id="field-pais"
            name="pais"
            required
            value={form.pais}
            options={countryOptions}
            placeholder={t("select_placeholder")}
            hasError={Boolean(errors.pais)}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>

        {/* 6. Tu posición actual */}
        <FormField
          id="field-posicion"
          label={t("labels.role")}
          required
          error={errors.posicion}
        >
          <SelectControl
            id="field-posicion"
            name="posicion"
            required
            value={form.posicion}
            options={roleOptions}
            placeholder={t("select_placeholder")}
            hasError={Boolean(errors.posicion)}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>

        {/* 7. Evento próximos 12 meses */}
        <FormField
          id="field-evento"
          label={t("labels.upcoming_event")}
          required
          error={errors.evento}
          className="sm:col-span-2"
        >
          <SelectControl
            id="field-evento"
            name="evento"
            required
            value={form.evento}
            options={eventOptions}
            placeholder={t("select_placeholder")}
            hasError={Boolean(errors.evento)}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>

        {/* 8. Liderazgo sostiene marca empresarial */}
        <FormField
          id="field-liderazgo"
          label={t("labels.leadership")}
          required
          error={errors.liderazgo}
          className="sm:col-span-2"
        >
          <SelectControl
            id="field-liderazgo"
            name="liderazgo"
            required
            value={form.liderazgo}
            options={leadershipOptions}
            placeholder={t("select_placeholder")}
            hasError={Boolean(errors.liderazgo)}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>

        {/* 9. Quién decide la inversión */}
        <FormField
          id="field-decisor"
          label={t("labels.decision_maker")}
          required
          error={errors.decisor}
        >
          <SelectControl
            id="field-decisor"
            name="decisor"
            required
            value={form.decisor}
            options={decisionOptions}
            placeholder={t("select_placeholder")}
            hasError={Boolean(errors.decisor)}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>

        {/* 10. Rango de inversión (opcional) */}
        <FormField
          id="field-inversion"
          label={t("labels.investment_range")}
          required={false}
          error={errors.inversion}
        >
          <SelectControl
            id="field-inversion"
            name="inversion"
            required={false}
            value={form.inversion}
            options={investmentOptions}
            placeholder={t("select_placeholder")}
            hasError={Boolean(errors.inversion)}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>

        {/* 11. Momento de carrera o negocio (opcional) */}
        <FormField
          id="field-motivo"
          label={t("labels.motive")}
          required={false}
          error={errors.motivo}
          className="sm:col-span-2"
        >
          <textarea
            id="field-motivo"
            name="motivo"
            rows={3}
            value={form.motivo}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={t("placeholders.motive")}
            className={`${baseControlClasses(Boolean(errors.motivo))} resize-y`}
          />
        </FormField>
      </div>

      {/* Submission API Error */}
      {submitError && (
        <div
          role="alert"
          className="bg-red-950/60 px-4 py-3 border border-red-500/60 rounded-xl text-red-200 text-sm"
        >
          {t("errors.submit")}
        </div>
      )}

      {/* Submit Button (Inter font inherited cleanly per Ficha 12) */}
      <div className="flex flex-col items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className={`flex flex-row justify-center items-center gap-2.5 bg-primary2-500 hover:bg-primary2-600 shadow-lg px-8 py-4 rounded-xl w-full sm:w-3/4 font-semibold text-white text-base uppercase tracking-wide transition-colors duration-200 cursor-pointer ${
            loading ? "opacity-60 pointer-events-none" : ""
          }`}
        >
          <Send className={loading ? "animate-spin" : ""} size={18} />
          <span>{t("button")}</span>
        </button>

        {/* Legal Consent under button (Ficha 07 & Annex A) */}
        <p className="text-neutral2-400 text-xs text-center">
          {t("consent.prefix")}
          <Link
            href={`/${locale}/aviso-de-privacidad`}
            className="text-primary2-400 hover:text-primary2-300 underline underline-offset-4"
          >
            {t("consent.link")}
          </Link>
          {t("consent.suffix")}
        </p>
      </div>
    </form>
  );
};

const FormField = ({
  id,
  label,
  required,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <label htmlFor={id} className="font-medium text-neutral1-500 text-sm">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 font-bold text-primary2-500">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <span id={`err-${id}`} className="text-red-400 text-xs">
          {error}
        </span>
      )}
    </div>
  );
};

const SelectControl = ({
  id,
  name,
  required,
  value,
  options,
  placeholder,
  hasError,
  onChange,
  onBlur,
}: {
  id: string;
  name: string;
  required: boolean;
  value: string;
  options: string[];
  placeholder: string;
  hasError: boolean;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLSelectElement>) => void;
}) => {
  return (
    <div className="relative w-full">
      <select
        id={id}
        name={name}
        required={required}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={hasError}
        aria-describedby={hasError ? `err-${id}` : undefined}
        className={`w-full min-h-12 appearance-none rounded-xl bg-neutral3-900/90 pl-4 pr-10 py-3 text-base border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary2-500 cursor-pointer ${
          value ? "text-neutral1-500" : "text-neutral2-500"
        } ${
          hasError
            ? "border-red-500"
            : "border-white/15 hover:border-primary2-500/60"
        }`}
      >
        <option value="" className="bg-[#0D0D0A] text-neutral2-400">
          {placeholder}
        </option>
        {options.map((opt) => (
          <option
            key={`${name}-${opt}`}
            value={opt}
            className="bg-[#0D0D0A] text-white"
          >
            {opt}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="top-1/2 right-3.5 -translate-y-1/2 absolute w-4 h-4 text-primary2-400 pointer-events-none"
      >
        <path
          d="M5 7.5L10 12.5L15 7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

const SuccessScreen = ({
  nombre,
  leadClass,
  onReset,
}: {
  nombre: string;
  leadClass: LeadClass;
  onReset: () => void;
}) => {
  const t = useTranslations("home.section_contact.form.success");
  const firstName = nombre.trim().split(/\s+/)[0] || nombre;
  const isLeadA = leadClass === "A";

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center gap-6 bg-[#0D0D0A]/95 p-6 sm:p-10 border border-primary2-500/60 rounded-2xl w-full text-white text-center shadow-2xl animate-fade-in"
    >
      <h3 className="font-bold text-2xl sm:text-3xl">
        {t("title", { nombre: firstName })}
      </h3>

      {isLeadA ? (
        CALENDAR_URL ? (
          <>
            <p className="max-w-xl text-neutral2-200 text-base md:text-lg leading-relaxed">
              {t("lead_a_text")}
            </p>
            <div className="border border-white/15 rounded-xl w-full h-[580px] overflow-auto">
              <iframe
                src={CALENDAR_URL}
                title="Calendario Diagnóstico Estratégico DNM"
                className="w-full h-full"
              />
            </div>
          </>
        ) : (
          <>
            <p className="max-w-xl text-neutral2-200 text-base md:text-lg leading-relaxed">
              {t("lead_a_fallback_text")}
            </p>
            <a
              href={WhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("click_whatsapp", { location: "thank_you_lead_a" })
              }
              className="flex flex-row justify-center items-center gap-2.5 bg-primary2-500 hover:bg-primary2-600 px-7 py-4 rounded-xl font-semibold text-white text-sm uppercase transition-colors duration-200"
            >
              <WhatsApp size={18} strokeWidth={0.5} color="#fff" />
              <span>{t("lead_a_whatsapp_cta")}</span>
            </a>
          </>
        )
      ) : (
        <p className="max-w-xl text-neutral2-200 text-base md:text-lg leading-relaxed">
          {t("lead_bc_text")}
        </p>
      )}

      <button
        type="button"
        onClick={() => {
          onReset();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="hover:bg-white/10 px-6 py-3 border border-white/25 rounded-xl font-medium text-neutral1-500 text-sm uppercase transition-colors duration-200 cursor-pointer"
      >
        {t("back_home")}
      </button>
    </div>
  );
};
