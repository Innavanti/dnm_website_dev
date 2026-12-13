"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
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

  const containerRef = useRef<HTMLDivElement>(null);
  const { intersecting } = useElementIntersectsScreen(containerRef);

  const FormContainerRef = useRef<HTMLDivElement>(null);
  useElementIntersectsScreen(FormContainerRef);

  const socialsClassname =
    "p-3 duration-300 rounded-full relative overflow-hidden group";

  return (
    <section className="relative flex flex-col items-center gap-10 pt-10 pb-16 lg:pt-20 lg:pb-24 w-full">
      <div
        className="z-10 relative flex lg:flex-row flex-col lg:justify-around items-center lg:items-start gap-8 lg:gap-10 px-5 md:px-15 lg:px-[100px] w-full text-white"
        style={
          intersecting
            ? {
                transformOrigin: "50% 60%",
                animation: "SlideFromBottom ease-out",
                animationDuration: "0.35s",
                animationIterationCount: "1",
                animationFillMode: "backwards",
                animationDelay: "0.08s",
              }
            : { opacity: 0 }
        }
      >
        {/* -------------------- CONTACT SUMMARY (Exact c513e05 layout, TikTok removed per Annex A) -------------------- */}
        <div
          className="flex flex-col gap-5 lg:gap-8 w-full lg:w-2/5 h-full"
          ref={containerRef}
        >
          <h2 className="mr-auto w-full" style={{ textTransform: "none" }}>
            {t("title.0")}
            <span className="text-primary2-500">{t("title.1")}</span>
            {t("title.2")}
          </h2>

          <p className="flex flex-col text-neutral2-200 text-lg">
            <span className="w-full">{t("subtitle")}</span>
          </p>

          {/* Socials: Instagram · WhatsApp · Email */}
          <div className="flex flex-col gap-5 xl:gap-7 lg:mt-7 text-neutral2-200 text-lg">
            <p className="w-full">{t("socials")}</p>
            <div className="flex flex-row gap-7">
              <a
                className={socialsClassname}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <div className="top-0 left-0 absolute bg-linear-to-b from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 w-full h-full duration-300" />
                <Instagram
                  color="#fff"
                  size={30}
                  strokeWidth={0.5}
                  className="relative"
                />
              </a>

              <a
                className={socialsClassname}
                href={WhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                onClick={() =>
                  trackEvent("click_whatsapp", { location: "contact_section" })
                }
              >
                <div className="top-0 left-0 absolute bg-linear-to-b from-green-400 to-green-700 opacity-0 group-hover:opacity-100 w-full h-full duration-300" />
                <WhatsApp
                  color="#fff"
                  size={30}
                  strokeWidth={0.5}
                  className="relative"
                />
              </a>

              <a
                className={socialsClassname}
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label={CONTACT_EMAIL}
              >
                <div className="top-0 left-0 absolute bg-linear-to-b from-primary2-400 to-primary2-700 opacity-0 group-hover:opacity-100 w-full h-full duration-300" />
                <Email color="#fff" size={30} className="relative" />
              </a>
            </div>
          </div>
        </div>

        {/* -------------------- FORM (Exact c513e05 visual container + 11 Annex A fields) -------------------- */}
        <div
          ref={FormContainerRef}
          className="rounded-xl relative w-full text-white align-middle duration-300 lg:w-3/5"
        >
          <Form />
        </div>
      </div>

      {/* -------------------- Bottom FlashBang Glow (Exact c513e05 SVG) -------------------- */}
      <svg
        aria-hidden="true"
        className="bottom-0 z-0 absolute w-full h-full object-fill overflow-visible pointer-events-none"
        style={
          intersecting
            ? {
                animation: "FlashBang linear",
                animationDuration: "0.25s",
                animationIterationCount: "1",
                animationFillMode: "backwards",
                animationDelay: "0.15s",
                opacity: 0.4,
                transformOrigin: "bottom",
              }
            : { opacity: 0 }
        }
      >
        <defs>
          <radialGradient
            id="radialGlowContactFlash"
            cx="50%"
            cy="30%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="50%" stopColor="#9f6637" stopOpacity="1" />
            <stop offset="70%" stopColor="#9f6637" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse
          cx="50%"
          cy="120%"
          ry="50%"
          rx="100%"
          fill="url(#radialGlowContactFlash)"
          strokeWidth={0}
          stroke="white"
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

  const [form, setForm] =
    useState<Omit<DiagnosticFormPayload, "locale">>(INITIAL_FORM);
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const name = e.target.name as FieldName;
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [name]: value }));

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
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const name = e.target.name as FieldName;
    const value = e.target.value;
    if (!value && !errors[name]) return;
    const fieldError = validateSingleField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleDropdownSelect = (field: FieldName, option: string) => {
    setForm((prev) => ({ ...prev, [field]: option }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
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
        `[name="${firstInvalidField}"], [data-field="${firstInvalidField}"]`,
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

  const countryOptions = t.raw("options.country") as string[];
  const roleOptions = t.raw("options.role") as string[];
  const eventOptions = t.raw("options.upcoming_event") as string[];
  const leadershipOptions = t.raw("options.leadership") as string[];
  const decisionOptions = t.raw("options.decision_maker") as string[];
  const investmentOptions = t.raw("options.investment_range") as string[];

  if (isSubmitted && leadClass) {
    return (
      <div className="z-10 relative flex flex-col bg-black p-6 md:p-8 rounded-xl">
        <ContactFormSvgBorder />
        <SuccessMessage
          nombre={form.nombre}
          leadClass={leadClass}
          onReset={handleReset}
        />
      </div>
    );
  }

  return (
    <form
      ref={formElementRef}
      onSubmit={handleSubmit}
      onFocus={handleFieldFocus}
      noValidate
      className="z-10 relative flex flex-col space-y-6 bg-black p-5 rounded-xl"
    >
      <ContactFormSvgBorder />

      {/* 1 col below 640px (Ficha 12), 2 cols on sm+ */}
      <div className="relative gap-3 grid grid-cols-1 sm:grid-cols-2">
        {/* 1. Nombre completo */}
        <FieldWrapper
          id="field-nombre"
          label={t("labels.name")}
          required
          error={errors.nombre}
        >
          <GradientBorder error={Boolean(errors.nombre)}>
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
              className="z-10 relative bg-gray-900 p-3 rounded-[calc(1rem-2px)] outline-none w-full font-medium text-white placeholder:font-normal placeholder:text-slate-300/75 transition-all"
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 2. Empresa */}
        <FieldWrapper
          id="field-empresa"
          label={t("labels.business_name")}
          required
          error={errors.empresa}
        >
          <GradientBorder error={Boolean(errors.empresa)}>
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
              aria-describedby={
                errors.empresa ? "err-field-empresa" : undefined
              }
              className="z-10 relative bg-gray-900 p-3 rounded-[calc(1rem-2px)] outline-none w-full font-medium text-white placeholder:font-normal placeholder:text-slate-300/75 transition-all"
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 3. Correo */}
        <FieldWrapper
          id="field-correo"
          label={t("labels.email")}
          required
          error={errors.correo}
        >
          <GradientBorder error={Boolean(errors.correo)}>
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
              className="z-10 relative bg-gray-900 p-3 rounded-[calc(1rem-2px)] outline-none w-full font-medium text-white placeholder:font-normal placeholder:text-slate-300/75 transition-all"
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 4. WhatsApp */}
        <FieldWrapper
          id="field-whatsapp"
          label={t("labels.whatsapp")}
          required
          error={errors.whatsapp}
        >
          <GradientBorder error={Boolean(errors.whatsapp)}>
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
              className="z-10 relative bg-gray-900 p-3 rounded-[calc(1rem-2px)] outline-none w-full font-medium text-white placeholder:font-normal placeholder:text-slate-300/75 transition-all"
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 5. País */}
        <FieldWrapper
          id="field-pais"
          label={t("labels.country")}
          required
          error={errors.pais}
        >
          <GradientBorder error={Boolean(errors.pais)}>
            <FormFieldDropDown
              id="field-pais"
              name="pais"
              placeholder={t("select_placeholder")}
              value={form.pais}
              onSelect={(opt) => handleDropdownSelect("pais", opt)}
              options={countryOptions}
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 6. Tu posición actual */}
        <FieldWrapper
          id="field-posicion"
          label={t("labels.role")}
          required
          error={errors.posicion}
        >
          <GradientBorder error={Boolean(errors.posicion)}>
            <FormFieldDropDown
              id="field-posicion"
              name="posicion"
              placeholder={t("select_placeholder")}
              value={form.posicion}
              onSelect={(opt) => handleDropdownSelect("posicion", opt)}
              options={roleOptions}
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 7. Evento próximos 12 meses */}
        <FieldWrapper
          id="field-evento"
          label={t("labels.upcoming_event")}
          required
          error={errors.evento}
          className="sm:col-span-2"
        >
          <GradientBorder error={Boolean(errors.evento)}>
            <FormFieldDropDown
              id="field-evento"
              name="evento"
              placeholder={t("select_placeholder")}
              value={form.evento}
              onSelect={(opt) => handleDropdownSelect("evento", opt)}
              options={eventOptions}
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 8. Liderazgo sostiene marca empresarial */}
        <FieldWrapper
          id="field-liderazgo"
          label={t("labels.leadership")}
          required
          error={errors.liderazgo}
          className="sm:col-span-2"
        >
          <GradientBorder error={Boolean(errors.liderazgo)}>
            <FormFieldDropDown
              id="field-liderazgo"
              name="liderazgo"
              placeholder={t("select_placeholder")}
              value={form.liderazgo}
              onSelect={(opt) => handleDropdownSelect("liderazgo", opt)}
              options={leadershipOptions}
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 9. Quién decide la inversión */}
        <FieldWrapper
          id="field-decisor"
          label={t("labels.decision_maker")}
          required
          error={errors.decisor}
        >
          <GradientBorder error={Boolean(errors.decisor)}>
            <FormFieldDropDown
              id="field-decisor"
              name="decisor"
              placeholder={t("select_placeholder")}
              value={form.decisor}
              onSelect={(opt) => handleDropdownSelect("decisor", opt)}
              options={decisionOptions}
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 10. Rango de inversión (opcional) */}
        <FieldWrapper
          id="field-inversion"
          label={t("labels.investment_range")}
          required={false}
          error={errors.inversion}
        >
          <GradientBorder error={Boolean(errors.inversion)}>
            <FormFieldDropDown
              id="field-inversion"
              name="inversion"
              placeholder={t("select_placeholder")}
              value={form.inversion}
              onSelect={(opt) => handleDropdownSelect("inversion", opt)}
              options={investmentOptions}
            />
          </GradientBorder>
        </FieldWrapper>

        {/* 11. Momento de carrera o negocio (opcional) */}
        <FieldWrapper
          id="field-motivo"
          label={t("labels.motive")}
          required={false}
          error={errors.motivo}
          className="sm:col-span-2"
        >
          <GradientBorder error={Boolean(errors.motivo)}>
            <div className="z-10 relative bg-gray-900 p-3 rounded-[calc(1rem-2px)] w-full font-medium text-white transition-all">
              <textarea
                id="field-motivo"
                className="outline-none w-full h-full placeholder:font-normal placeholder:text-slate-300/75 resize-y"
                name="motivo"
                value={form.motivo}
                onChange={handleChange}
                onBlur={handleBlur}
                rows={3}
                placeholder={t("placeholders.motive")}
              />
            </div>
          </GradientBorder>
        </FieldWrapper>
      </div>

      {/* API Error */}
      {submitError && (
        <p role="alert" className="relative text-red-400 text-sm">
          {t("errors.submit")}
        </p>
      )}

      {/* Submit Button (Inter font inherited per Ficha 12) + Consent */}
      <div
        className={`relative flex flex-col items-center gap-3 ${
          loading ? "opacity-50 pointer-events-none" : ""
        }`}
      >
        <button
          type="submit"
          disabled={loading}
          className="z-10 relative flex justify-center items-center gap-3 bg-primary2-500 hover:bg-primary2-700 shadow-xl mx-auto py-5 rounded-2xl w-full md:w-1/2 lg:w-3/4 font-black text-white uppercase transition-all duration-300 cursor-pointer"
        >
          {loading ? <Send className="animate-spin" /> : <Send />}
          <span>{t("button")}</span>
        </button>

        <p className="relative text-neutral2-200 text-xs sm:text-sm text-center">
          {t("consent.prefix")}
          <Link
            href={`/${locale}/aviso-de-privacidad`}
            className="text-primary2-400 hover:text-primary2-300 font-medium underline underline-offset-4"
          >
            {t("consent.link")}
          </Link>
          {t("consent.suffix")}
        </p>
      </div>
    </form>
  );
};

const ContactFormSvgBorder = () => (
  <svg
    aria-hidden="true"
    className="top-0 left-0 z-0 absolute w-full h-full object-fill overflow-visible pointer-events-none"
  >
    <defs>
      <linearGradient
        id="contactFormGradient"
        x1="100%"
        y1="0%"
        x2="0%"
        y2="100%"
      >
        <stop
          offset="0%"
          stopColor="var(--color-primary2-500)"
          stopOpacity="1"
        />
        <stop
          offset="50%"
          stopColor="var(--color-primary2-500)"
          stopOpacity=".5"
        />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect
      x="0"
      y="0"
      width="100%"
      height="100%"
      fill="none"
      rx="10px"
      ry="10px"
      stroke="url(#contactFormGradient)"
      strokeWidth=".5vh"
    />
  </svg>
);

const FieldWrapper = ({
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
}) => (
  <div className={`flex flex-col justify-between w-full ${className}`}>
    <label
      htmlFor={id}
      className="mb-1.5 font-medium text-white text-sm sm:text-base leading-snug"
    >
      {label} {required && <Obligatory />}
    </label>
    <div>
      {children}
      {error && (
        <span id={`err-${id}`} className="block mt-1 text-red-400 text-xs">
          {error}
        </span>
      )}
    </div>
  </div>
);

const GradientBorder = ({
  children,
  error,
}: {
  children: React.ReactNode;
  error: boolean | undefined;
}) => {
  return (
    <div
      className={`group after:absolute relative after:inset-0 after:opacity-0 hover:after:opacity-100 focus-within:after:opacity-0 p-0.5 rounded-2xl after:rounded-2xl transition-all after:transition-opacity duration-300 after:duration-300 after:pointer-events-none ${
        error
          ? "bg-red-500"
          : "bg-gray-500/50 after:bg-[linear-gradient(190deg,var(--color-primary2-500),#0000)] focus-within:bg-primary2-500!"
      }`}
    >
      {children}
    </div>
  );
};

const SuccessMessage = ({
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
      className="z-20 relative flex flex-col justify-center gap-5 bg-slate-100/5 backdrop-blur-lg p-6 md:p-8 rounded-xl w-full text-white text-center animate-fade-in"
    >
      <p className="mx-auto w-full font-bold text-2xl">
        {t("title", { nombre: firstName })}
      </p>

      {isLeadA ? (
        CALENDAR_URL ? (
          <>
            <p className="mx-auto w-full md:w-4/5 text-neutral1-500 text-base md:text-lg">
              {t("lead_a_text")}
            </p>
            <div className="border border-white/15 rounded-xl w-full h-[540px] overflow-auto">
              <iframe
                src={CALENDAR_URL}
                title="Calendario Diagnóstico Estratégico DNM"
                className="w-full h-full"
              />
            </div>
          </>
        ) : (
          <>
            <p className="mx-auto w-full md:w-4/5 text-neutral1-500 text-base md:text-lg">
              {t("lead_a_fallback_text")}
            </p>
            <a
              href={WhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("click_whatsapp", { location: "thank_you_lead_a" })
              }
              className="flex flex-row justify-center items-center gap-3 bg-primary2-500 hover:bg-primary2-700 shadow-xl mx-auto px-8 py-4 rounded-2xl w-full md:w-3/4 font-bold text-white uppercase transition-all duration-300"
            >
              <WhatsApp size={20} strokeWidth={0.5} color="#fff" />
              <span>{t("lead_a_whatsapp_cta")}</span>
            </a>
          </>
        )
      ) : (
        <p className="mx-auto w-full md:w-4/5 text-neutral1-500 text-base md:text-lg">
          {t("lead_bc_text")}
        </p>
      )}

      <button
        type="button"
        onClick={() => {
          onReset();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="hover:bg-primary2-500/20 mx-auto px-8 py-3 border border-primary2-500 rounded-2xl w-full md:w-1/2 font-semibold text-white uppercase transition-colors duration-200 cursor-pointer"
      >
        {t("back_home")}
      </button>
    </div>
  );
};

const FormFieldDropDown = ({
  id,
  name,
  placeholder,
  value,
  onSelect,
  options,
}: {
  id: string;
  name: string;
  placeholder: string;
  value: string;
  onSelect: (option: string) => void;
  options: string[];
}) => {
  const [showOptionList, setShowOptions] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [isBlinking, setIsBlinking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const openDropdown = () => {
    const selectedIdx = options.indexOf(value);
    setHighlightedIndex(selectedIdx !== -1 ? selectedIdx : 0);
    setShowOptions(true);
  };

  const closeDropdown = () => {
    setShowOptions(false);
    setHighlightedIndex(-1);
  };

  const handleOptionSelect = (option: string) => {
    onSelect(option);
    closeDropdown();
    setIsBlinking(true);
    window.setTimeout(() => setIsBlinking(false), 250);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!showOptionList) {
        openDropdown();
      } else if (highlightedIndex >= 0 && highlightedIndex < options.length) {
        handleOptionSelect(options[highlightedIndex]);
      }
    } else if (e.key === "Escape") {
      closeDropdown();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!showOptionList) {
        openDropdown();
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!showOptionList) {
        openDropdown();
      } else {
        setHighlightedIndex(
          (prev) => (prev - 1 + options.length) % options.length,
        );
      }
    }
  };

  const nothingSelectedYet = !value;

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col w-full ${showOptionList ? "z-50" : "z-10"}`}
    >
      <button
        id={id}
        type="button"
        data-field={name}
        aria-haspopup="listbox"
        aria-expanded={showOptionList}
        onClick={() => (showOptionList ? closeDropdown() : openDropdown())}
        onKeyDown={handleKeyDown}
        className={`text-left relative cursor-pointer flex flex-row justify-between items-center gap-2 p-3 rounded-[calc(1rem-2px)] outline-none duration-300 transition-all focus-visible:ring-2 focus-visible:ring-primary2-500 ${
          isBlinking ? "bg-gray-500" : "bg-gray-900"
        }`}
      >
        <span
          className={`w-full ${
            nothingSelectedYet
              ? "font-normal text-slate-300/80"
              : "font-medium text-white"
          }`}
        >
          {nothingSelectedYet ? placeholder : value}
        </span>
        <Image
          src="/icons/arrow-up.svg"
          width={20}
          height={20}
          alt=""
          className={`duration-300 shrink-0 ${
            showOptionList ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      <div
        role="listbox"
        className={`z-50 absolute top-full left-0 mt-1 flex flex-col bg-[#0f1623] duration-100 overflow-y-auto px-3 w-full rounded-2xl transition-all ${
          showOptionList
            ? "pt-2 gap-1.5 py-3 max-h-64 opacity-100 border border-primary2-500/60 shadow-2xl"
            : "max-h-0 py-0 opacity-0 border-0 pointer-events-none"
        }`}
      >
        {options.map((option, index) => (
          <button
            type="button"
            role="option"
            aria-selected={value === option}
            key={`${name}-opt-${index}`}
            className={`px-4 py-2 rounded-xl text-slate-200 text-left duration-150 cursor-pointer ${
              highlightedIndex === index
                ? "bg-primary2-500 text-white"
                : "hover:bg-primary2-500/50"
            }`}
            onClick={() => handleOptionSelect(option)}
            onMouseEnter={() => setHighlightedIndex(index)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

const Obligatory = () => {
  return (
    <span aria-hidden="true" className="font-bold text-primary2-400">
      {" "}
      *
    </span>
  );
};
