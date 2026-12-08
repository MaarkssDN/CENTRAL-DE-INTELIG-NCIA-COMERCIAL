export const ESTADO_OPTIONS = [
  'AC - Acre',
  'AL - Alagoas',
  'AP - Amapá',
  'AM - Amazonas',
  'BA - Bahia',
  'CE - Ceará',
  'DF - Distrito Federal',
  'ES - Espírito Santo',
  'GO - Goiás',
  'MA - Maranhão',
  'MT - Mato Grosso',
  'MS - Mato Grosso do Sul',
  'MG - Minas Gerais',
  'PA - Pará',
  'PB - Paraíba',
  'PR - Paraná',
  'PE - Pernambuco',
  'PI - Piauí',
  'RJ - Rio de Janeiro',
  'RN - Rio Grande do Norte',
  'RS - Rio Grande do Sul',
  'RO - Rondônia',
  'RR - Roraima',
  'SC - Santa Catarina',
  'SP - São Paulo',
  'SE - Sergipe',
  'TO - Tocantins',
] as const;

export const SEGMENTO_OPTIONS = [
  'Transportadora / Frotista',
  'Operador Logístico (3PL)',
  'Embarcador Industrial',
  'Agronegócio e Grãos',
  'Distribuidora / Atacadista',
  'Indústria Farmacêutica',
  'Eletroeletrônicos e Tecnologia',
  'E-commerce e Varejo',
  'Armazém Geral / CD',
  'Corretora de Seguros de Carga',
] as const;

export const QUANTIDADE_OPTIONS = ['10', '20', '30', '50'] as const;

export const PORTE_OPTIONS = [
  { value: '', label: 'Todos os portes' },
  { value: '1,10', label: 'Micro (1–10 funcionários)' },
  { value: '11,50', label: 'Pequena (11–50 funcionários)' },
  { value: '51,200', label: 'Média (51–200 funcionários)' },
  { value: '201,1000', label: 'Grande (201–1.000 funcionários)' },
  { value: '1001,10000', label: 'Enterprise (1.000+)' },
] as const;

export const TECNOLOGIA_OPTIONS = [
  { value: 'salesforce', label: 'Salesforce' },
  { value: 'sap', label: 'SAP' },
  { value: 'totvs', label: 'TOTVS' },
  { value: 'oracle', label: 'Oracle' },
  { value: 'microsoft_dynamics', label: 'Dynamics 365' },
  { value: 'hubspot', label: 'HubSpot' },
  { value: 'aws', label: 'AWS' },
  { value: 'google_cloud', label: 'Google Cloud' },
] as const;

export const PIC_OPTIONS = [
  'Transportadora de Carga Fracionada',
  'Transportadora de Carga Lotação',
  'Operador Logístico',
  'Embarcador de Alto Valor',
  'Embarcador Agro / Insumos',
  'Frota Própria / Distribuidora',
  'Corretora de Seguros',
] as const;

export const ATLAS_PERSONA_OPTIONS = [
  {
    label: 'CEO / Sócio / Diretor Geral',
    nivel: 'Decisor Executivo',
    titles: 'CEO,Sócio,Diretor Geral,Presidente,Founder',
    seniorities: ['c_suite', 'vp'],
  },
  {
    label: 'Diretor de Logística / Supply Chain',
    nivel: 'Decisor Técnico-Operacional',
    titles: 'Diretor de Logística,Diretor de Supply Chain,Head de Logística,VP Supply Chain',
    seniorities: ['director', 'vp'],
  },
  {
    label: 'Gerente de Gerenciamento de Risco (GR)',
    nivel: 'Campeão / Influenciador Direto',
    titles: 'Gerente de Risco,Gerente de GR,Coordenador de GR,Head de Segurança Patrimonial',
    seniorities: ['manager', 'director'],
  },
  {
    label: 'Gerente de Frota / Operações',
    nivel: 'Decisor Operacional',
    titles: 'Gerente de Frota,Gerente de Operações,Gerente de Transporte',
    seniorities: ['manager'],
  },
  {
    label: 'Compras / Seguros / Compliance',
    nivel: 'Aprovador Financeiro',
    titles: 'Gerente de Compras,Coordenador de Seguros,CFO,Diretor Financeiro',
    seniorities: ['manager', 'director', 'c_suite'],
  },
] as const;
