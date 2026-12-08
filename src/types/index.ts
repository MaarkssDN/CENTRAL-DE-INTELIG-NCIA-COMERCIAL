import type { ActivityStatus, ActivityType, CompanyStatus, LeadStatus } from '../lib/zod';

export type { LeadStatus, CompanyStatus, ActivityType, ActivityStatus };

export interface PaginatedResponse<T> {
  data: T[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface LeadQualification {
  budget?: string;
  authority?: string;
  need?: string;
  timeline?: string;
  fleetSize?: string;
  cargoValue?: string;
  currentProvider?: string;
  painPoints?: string[];
  notes?: string;
  [key: string]: unknown;
}

export interface Company {
  id: string;
  legalName: string;
  tradeName: string;
  cnpj?: string | null;
  stateRegistration?: string | null;
  segment?: string | null;
  cnae?: string | null;
  size?: string | null;
  employeeCount?: number | null;
  estimatedRevenue?: number | null;
  website?: string | null;
  linkedin?: string | null;
  instagram?: string | null;
  twitter?: string | null;
  facebook?: string | null;
  phones: string[];
  emails: string[];
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zipCode?: string | null;
  owner?: string | null;
  status: CompanyStatus | string;
  tags: string[];
  observations?: string | null;
  customFields?: Record<string, unknown> | null;
  situacaoCadastral?: string | null;
  naturezaJuridica?: string | null;
  capitalSocial?: number | null;
  dataAbertura?: string | null;
  qsa?: Array<{ nome_socio?: string; qualificacao_socio?: string; [k: string]: unknown }> | null;
  enrichmentStatus?: string;
  enrichmentSource?: string | null;
  enrichedAt?: string | null;
  googleRating?: number | null;
  googleReviewsCount?: number | null;
  technologies?: string[];
  keywords?: string[];
  logoUrl?: string | null;
  lookalikeScore?: number | null;
  contacts?: Contact[];
  leads?: Lead[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Contact {
  id: string;
  name: string;
  role?: string | null;
  department?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  email?: string | null;
  linkedin?: string | null;
  birthDate?: string | null;
  observations?: string | null;
  status: 'Ativo' | 'Inativo' | string;
  source?: string | null;
  seniority?: string | null;
  emailStatus?: string | null;
  companyId: string;
  company?: Company | null;
  leads?: Lead[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Note {
  id: string;
  content: string;
  author: string;
  leadId: string;
  createdAt: string;
}

export interface TimelineEvent {
  id: string;
  type: string;
  description: string;
  date?: string;
  createdAt?: string;
  leadId?: string;
  metadata?: Record<string, unknown>;
}

export interface Activity {
  id: string;
  type: ActivityType | string;
  owner: string;
  date: string;
  time?: string | null;
  status: ActivityStatus | string;
  observations?: string | null;
  leadId: string;
  lead?: Lead | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Lead {
  id: string;
  status: LeadStatus | string;
  funnel?: 'Lead' | 'Negocio';
  title?: string | null;
  amount?: number | null;
  currency?: string;
  probability?: number | null;
  expectedCloseAt?: string | null;
  source?: string | null;
  channel?: string | null;
  temperature?: 'Frio' | 'Morno' | 'Quente' | null;
  score?: number | null;
  owner?: string | null;
  lastInteraction?: string | null;
  nextAction?: string | null;
  closedAt?: string | null;
  companyId?: string | null;
  contactId?: string | null;
  company?: Company | null;
  contact?: Contact | null;
  pic?: string | null;
  qualification?: LeadQualification | null;
  resumeDate?: string | null;
  cadenceStage?: string | null;
  lossReason?: string | null;
  dealPackage?: string | null;
  dealStatus?: string | null;
  relationshipLevel?: string | null;
  commissionPercent?: string | null;
  partnerBroker?: string | null;
  qualificationValidatedByAM?: boolean | null;
  bitrixLeadId?: string | null;
  bitrixDealId?: string | null;
  bitrixStageLabel?: string | null;
  bitrixSyncStatus?: string | null;
  bitrixSyncError?: string | null;
  bitrixSyncedAt?: string | null;
  customFields?: Record<string, unknown> | null;
  activities?: Activity[];
  timeline?: TimelineEvent[];
  internalNotes?: Note[];
  createdAt?: string;
  updatedAt?: string;
}
