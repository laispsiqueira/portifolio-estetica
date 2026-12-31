export type ProcedureCategory =
  | 'todos'
  | 'injetaveis'
  | 'bioestimuladores'
  | 'tecnologia'
  | 'protocolos';

export interface Procedure {
  id: string;
  name: string;
  category: Exclude<ProcedureCategory, 'todos'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  indications: string[];
  steps: string[];
  postCare: string[];
  price: number;
  priceUnit: string;
  durationMin: number;
  sessionsRecommended: string;
  recovery: string;
  image: string;
  imagePosition?: string;
  featured?: boolean;
  subtleTag?: string;
  focusAreas: string[];
  complaintTags: string[];
}

export interface BagItem {
  procedureId: string;
  quantity: number;
}

export interface BeforeAfterCase {
  id: string;
  indexLabel: string;
  title: string;
  complaint: string;
  protocolName: string;
  relatedProcedureId: string;
  timeframe: string;
  description: string;
  image: string;
  imageAlt: string;
  beforeFilter: string;
  afterFilter: string;
  afterOverlayTint: string;
  focusHighlight: string;
  observations: string[];
}

export interface QuizOption {
  id: string;
  label: string;
  detail: string;
  weights: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  stepLabel: string;
  prompt: string;
  helper: string;
  options: QuizOption[];
}

export interface QuizRecommendation {
  procedure: Procedure;
  reason: string;
}

export interface ClinicUnit {
  id: 'aquarius';
  name: string;
  neighborhood: string;
  address: string;
  complement: string;
  cityState: string;
  postalCode: string;
  phoneDisplay: string;
  whatsappDigits: string;
  atmosphere: string;
  mapsUrl: string;
  mapPin: { x: number; y: number };
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  unit: string;
}
