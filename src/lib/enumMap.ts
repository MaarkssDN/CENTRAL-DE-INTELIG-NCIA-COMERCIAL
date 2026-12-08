export type AutomationTriggerLabel =
  | 'Lead criado'
  | 'Lead mudou de status'
  | 'Atividade concluída';

export type AutomationActionLabel =
  | 'Notificar equipe'
  | 'Criar atividade'
  | 'Ligar via SDR de Voz';

const LEAD_STATUS_TO_PRISMA: Record<string, string> = {
  'Lead Recebido': 'Lead_Recebido',
  'Cadência Iniciada': 'Cadencia_Iniciada',
  'Qualificação (SDR)': 'Qualificacao_SDR',
  'Reunião Agendada': 'Reuniao_Agendada',
  'Lead Desqualificado': 'Lead_Desqualificado',
  'Convertido em Oportunidade': 'Convertido_em_Oportunidade',
  'Nova Oportunidade': 'Nova_Oportunidade',
  'Proposta Enviada': 'Proposta_Enviada',
  'Call/Visita Agendada': 'Call_Visita_Agendada',
  'Piloto VTECH': 'Piloto_VTECH',
  'Piloto Atlas Profile': 'Piloto_Atlas_Profile',
  'Piloto Atlas Profile - Concluído': 'Piloto_Atlas_Profile_Concluido',
  'Piloto Atlas Profile - Cancelado': 'Piloto_Atlas_Profile_Cancelado',
  'Piloto Logística': 'Piloto_Logistica',
  'Piloto Logístico - Concluído': 'Piloto_Logistico_Concluido',
  'Piloto Logístico - Cancelado': 'Piloto_Logistico_Cancelado',
  'Negócios Perdidos': 'Negocios_Perdidos',
  'Negócios Ganhos': 'Negocios_Ganhos',
};

const LEAD_STATUS_FROM_PRISMA: Record<string, string> = Object.fromEntries(
  Object.entries(LEAD_STATUS_TO_PRISMA).map(([k, v]) => [v, k]),
);

const COMPANY_STATUS_TO_PRISMA: Record<string, string> = {
  Ativo: 'Ativo',
  Inativo: 'Inativo',
  'Em análise': 'Em_analise',
};

const COMPANY_STATUS_FROM_PRISMA: Record<string, string> = {
  Ativo: 'Ativo',
  Inativo: 'Inativo',
  Em_analise: 'Em análise',
};

const ACTIVITY_TYPE_TO_PRISMA: Record<string, string> = {
  Ligação: 'Ligacao',
  WhatsApp: 'WhatsApp',
  'E-mail': 'Email',
  Reunião: 'Reuniao',
  'Follow-up': 'Follow_up',
  Visita: 'Visita',
  Tarefa: 'Tarefa',
};

const ACTIVITY_TYPE_FROM_PRISMA: Record<string, string> = Object.fromEntries(
  Object.entries(ACTIVITY_TYPE_TO_PRISMA).map(([k, v]) => [v, k]),
);

const ACTIVITY_STATUS_TO_PRISMA: Record<string, string> = {
  Pendente: 'Pendente',
  'Em andamento': 'Em_andamento',
  Concluída: 'Concluida',
  Cancelada: 'Cancelada',
};

const ACTIVITY_STATUS_FROM_PRISMA: Record<string, string> = Object.fromEntries(
  Object.entries(ACTIVITY_STATUS_TO_PRISMA).map(([k, v]) => [v, k]),
);

const AUTOMATION_TRIGGER_TO_PRISMA: Record<string, string> = {
  'Lead criado': 'Lead_Criado',
  'Lead mudou de status': 'Lead_Mudou_Status',
  'Atividade concluída': 'Atividade_Concluida',
};

const AUTOMATION_TRIGGER_FROM_PRISMA: Record<string, AutomationTriggerLabel> = {
  Lead_Criado: 'Lead criado',
  Lead_Mudou_Status: 'Lead mudou de status',
  Atividade_Concluida: 'Atividade concluída',
};

const AUTOMATION_ACTION_TO_PRISMA: Record<string, string> = {
  'Notificar equipe': 'Notificar_Equipe',
  'Criar atividade': 'Criar_Atividade',
  'Ligar via SDR de Voz': 'Ligar_SDR_Voz',
};

const AUTOMATION_ACTION_FROM_PRISMA: Record<string, AutomationActionLabel> = {
  Notificar_Equipe: 'Notificar equipe',
  Criar_Atividade: 'Criar atividade',
  Ligar_SDR_Voz: 'Ligar via SDR de Voz',
};

export function toPrismaLeadStatus(value: string): string {
  return LEAD_STATUS_TO_PRISMA[value] ?? value;
}

export function fromPrismaLeadStatus(value: string): string {
  return LEAD_STATUS_FROM_PRISMA[value] ?? value;
}

export function toPrismaCompanyStatus(value: string): string {
  return COMPANY_STATUS_TO_PRISMA[value] ?? value;
}

export function fromPrismaCompanyStatus(value: string): string {
  return COMPANY_STATUS_FROM_PRISMA[value] ?? value;
}

export function toPrismaActivityType(value: string): string {
  return ACTIVITY_TYPE_TO_PRISMA[value] ?? value;
}

export function fromPrismaActivityType(value: string): string {
  return ACTIVITY_TYPE_FROM_PRISMA[value] ?? value;
}

export function toPrismaActivityStatus(value: string): string {
  return ACTIVITY_STATUS_TO_PRISMA[value] ?? value;
}

export function fromPrismaActivityStatus(value: string): string {
  return ACTIVITY_STATUS_FROM_PRISMA[value] ?? value;
}

export function toPrismaAutomationTrigger(value: string): string {
  return AUTOMATION_TRIGGER_TO_PRISMA[value] ?? value;
}

export function fromPrismaAutomationTrigger(value: string): AutomationTriggerLabel {
  return AUTOMATION_TRIGGER_FROM_PRISMA[value] ?? (value as AutomationTriggerLabel);
}

export function toPrismaAutomationAction(value: string): string {
  return AUTOMATION_ACTION_TO_PRISMA[value] ?? value;
}

export function fromPrismaAutomationAction(value: string): AutomationActionLabel {
  return AUTOMATION_ACTION_FROM_PRISMA[value] ?? (value as AutomationActionLabel);
}
