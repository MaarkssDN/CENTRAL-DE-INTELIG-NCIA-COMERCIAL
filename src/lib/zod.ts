import { z } from 'zod';

export const COMPANY_STATUS = ['Ativo', 'Inativo', 'Em análise'] as const;
export type CompanyStatus = (typeof COMPANY_STATUS)[number];

export const LEAD_STATUS = [
  'Lead Recebido',
  'Cadência Iniciada',
  'Qualificação (SDR)',
  'Reunião Agendada',
  'Lead Desqualificado',
  'Convertido em Oportunidade',
  'Nova Oportunidade',
  'Proposta Enviada',
  'Call/Visita Agendada',
  'Piloto VTECH',
  'Piloto Atlas Profile',
  'Piloto Atlas Profile - Concluído',
  'Piloto Atlas Profile - Cancelado',
  'Piloto Logística',
  'Piloto Logístico - Concluído',
  'Piloto Logístico - Cancelado',
  'Negócios Perdidos',
  'Negócios Ganhos',
] as const;
export type LeadStatus = (typeof LEAD_STATUS)[number];

export const ACTIVITY_TYPE = [
  'Ligação',
  'WhatsApp',
  'E-mail',
  'Reunião',
  'Follow-up',
  'Visita',
  'Tarefa',
] as const;
export type ActivityType = (typeof ACTIVITY_TYPE)[number];

export const ACTIVITY_STATUS = [
  'Pendente',
  'Em andamento',
  'Concluída',
  'Cancelada',
] as const;
export type ActivityStatus = (typeof ACTIVITY_STATUS)[number];

export const companySchema = z.object({
  legalName: z.string().min(1),
  tradeName: z.string().min(1),
  cnpj: z.string().nullable().optional(),
  stateRegistration: z.string().nullable().optional(),
  segment: z.string().nullable().optional(),
  cnae: z.string().nullable().optional(),
  size: z.string().nullable().optional(),
  employeeCount: z.number().int().nullable().optional(),
  estimatedRevenue: z.number().nullable().optional(),
  website: z.string().nullable().optional(),
  linkedin: z.string().nullable().optional(),
  instagram: z.string().nullable().optional(),
  twitter: z.string().nullable().optional(),
  facebook: z.string().nullable().optional(),
  phones: z.array(z.string()).optional().default([]),
  emails: z.array(z.string()).optional().default([]),
  address: z.string().nullable().optional(),
  city: z.string().nullable().optional(),
  state: z.string().nullable().optional(),
  zipCode: z.string().nullable().optional(),
  owner: z.string().nullable().optional(),
  status: z.enum(COMPANY_STATUS).optional().default('Ativo'),
  tags: z.array(z.string()).optional().default([]),
  observations: z.string().nullable().optional(),
  customFields: z.record(z.string(), z.unknown()).nullable().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(1),
  role: z.string().nullable().optional(),
  department: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  whatsapp: z.string().nullable().optional(),
  email: z.string().nullable().optional(),
  linkedin: z.string().nullable().optional(),
  birthDate: z.union([z.string(), z.date()]).nullable().optional(),
  observations: z.string().nullable().optional(),
  status: z.enum(['Ativo', 'Inativo']).optional().default('Ativo'),
  companyId: z.string().min(1),
  source: z.string().nullable().optional(),
  seniority: z.string().nullable().optional(),
  emailStatus: z.string().nullable().optional(),
  customFields: z.record(z.string(), z.unknown()).nullable().optional(),
});

export const leadSchema = z.object({
  status: z.string().optional().default('Lead Recebido'),
  funnel: z.enum(['Lead', 'Negocio']).optional().default('Lead'),
  title: z.string().nullable().optional(),
  amount: z.number().nullable().optional(),
  currency: z.string().optional().default('BRL'),
  probability: z.number().int().min(0).max(100).nullable().optional(),
  expectedCloseAt: z.union([z.string(), z.date()]).nullable().optional(),
  source: z.string().nullable().optional(),
  channel: z.string().nullable().optional(),
  temperature: z.enum(['Frio', 'Morno', 'Quente']).nullable().optional(),
  score: z.number().int().nullable().optional(),
  owner: z.string().nullable().optional(),
  companyId: z.string().nullable().optional(),
  contactId: z.string().nullable().optional(),
  pic: z.string().nullable().optional(),
  qualification: z.record(z.string(), z.unknown()).nullable().optional(),
  lossReason: z.string().nullable().optional(),
  dealPackage: z.string().nullable().optional(),
  dealStatus: z.string().nullable().optional(),
  relationshipLevel: z.string().nullable().optional(),
  commissionPercent: z.string().nullable().optional(),
  partnerBroker: z.string().nullable().optional(),
  qualificationValidatedByAM: z.boolean().nullable().optional(),
  cadenceStage: z.string().nullable().optional(),
  resumeDate: z.union([z.string(), z.date()]).nullable().optional(),
  nextAction: z.union([z.string(), z.date()]).nullable().optional(),
  customFields: z.record(z.string(), z.unknown()).nullable().optional(),
  pipelineId: z.string().nullable().optional(),
  pipelineStageId: z.string().nullable().optional(),
});

export const activitySchema = z.object({
  type: z.enum(ACTIVITY_TYPE),
  owner: z.string().min(1),
  date: z.union([z.string(), z.date()]),
  time: z.string().nullable().optional(),
  status: z.enum(ACTIVITY_STATUS).optional().default('Pendente'),
  observations: z.string().nullable().optional(),
  leadId: z.string().min(1),
});

export const noteSchema = z.object({
  content: z.string().min(1),
  author: z.string().min(1).optional().default('Usuário'),
});
