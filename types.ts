
export interface Question {
  id: number;
  text: string;
  options: string[];
}

export interface UserAnswer {
  questionId: number;
  answer: string;
}

export interface LeadData {
  name: string;
  email: string;
  phone: string;
}

export interface OnboardingData {
  capital: number;
  dedication: string;
  experience: string;
}

export interface ProfileScores {
  Executor: number;
  Planejador: number;
  Comunicador: number;
  Analista: number;
}

export interface RecommendedSegment {
  name: string;
  compatibility: number;
  description: string;
}

export interface ReportData {
  profileScores: ProfileScores;
  dominantProfile: string;
  strengths: string[];
  weaknesses: string[];
  developmentTips: string[];
  recommendedSegments: RecommendedSegment[];
}

export interface Franchise {
  name: string;
  segment: string;
  investment: number;
  faturamentoMedio: number;
  tempoDeRetorno: number; // in months
  modeloNegocio: 'Loja Física' | 'Quiosque' | 'Home Office';
  localizacao: string[];
  description: string;
  imageUrl: string;
}

export enum AppState {
  LEAD_CAPTURE,
  ONBOARDING,
  TESTING,
  ANALYZING,
  COMPLETION,
}
