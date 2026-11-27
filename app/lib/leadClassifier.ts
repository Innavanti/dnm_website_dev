export type LeadClass = "A" | "B" | "C";

export interface DiagnosticFormPayload {
  nombre: string;
  empresa: string;
  correo: string;
  whatsapp: string;
  pais: string;
  posicion: string;
  evento: string;
  liderazgo: string;
  decisor: string;
  inversion: string;
  motivo: string;
  locale?: string;
}

const HIGH_LEVEL_ROLES = new Set([
  // ES
  "CEO o fundador de empresa consolidada",
  "C-Suite ejecutivo (CFO, COO, CMO, CTO)",
  "Director con responsabilidad protagónica",
  // EN
  "CEO or founder of an established company",
  "C-Suite executive (CFO, COO, CMO, CTO)",
  "Director with a visible leadership role",
]);

const CLASS_C_ROLES = new Set([
  // ES
  "Consultor o profesional independiente",
  "Otro perfil",
  // EN
  "Consultant or independent professional",
  "Other",
]);

const NO_EVENT_VALUES = new Set([
  "Ninguno por ahora",
  "Nothing yet",
]);

const QUALIFIED_DECISION_MAKERS = new Set([
  // ES
  "Yo decido",
  "Decido junto con socios o consejo",
  // EN
  "I decide",
  "I decide with partners or the board",
]);

const UNDER_15K_VALUES = new Set([
  "Menos de $15,000 USD",
  "Under $15,000 USD",
]);

/**
 * Internal lead classification per Annex A (page 20):
 * - C: role is Consultant/Other OR investment is Under $15,000 USD
 * - A: role is CEO/C-Suite/Director AND event != None AND decision_maker in (I decide / With partners) AND investment != Under $15,000 USD
 * - B: everyone else
 */
export function classifyLead(form: DiagnosticFormPayload): LeadClass {
  const isUnder15k = UNDER_15K_VALUES.has(form.inversion);

  if (CLASS_C_ROLES.has(form.posicion) || isUnder15k) {
    return "C";
  }

  const isHighRole = HIGH_LEVEL_ROLES.has(form.posicion);
  const hasTractionEvent =
    Boolean(form.evento) && !NO_EVENT_VALUES.has(form.evento);
  const canDecide = QUALIFIED_DECISION_MAKERS.has(form.decisor);

  if (isHighRole && hasTractionEvent && canDecide && !isUnder15k) {
    return "A";
  }

  return "B";
}

