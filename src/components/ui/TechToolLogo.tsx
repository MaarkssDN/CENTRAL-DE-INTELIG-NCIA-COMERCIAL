import React from 'react';

export interface TechToolInfo {
    name: string;
    category: 'Cloud' | 'CRM' | 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Analytics' | 'Marketing' | 'E-commerce' | 'Outros';
    color: string;
    bgColor: string;
    borderColor: string;
    description: string;
}

const TECH_DATABASE: Record<string, TechToolInfo> = {
    react: { name: 'React', category: 'Frontend', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Biblioteca JavaScript para interfaces interativas' },
    aws: { name: 'AWS', category: 'Cloud', color: '#F4A261', bgColor: 'rgba(244, 162, 97, 0.14)', borderColor: 'rgba(244, 162, 97, 0.42)', description: 'Nuvem e infraestrutura em escala global' },
    amazon: { name: 'AWS', category: 'Cloud', color: '#F4A261', bgColor: 'rgba(244, 162, 97, 0.14)', borderColor: 'rgba(244, 162, 97, 0.42)', description: 'Nuvem e infraestrutura Amazon Web Services' },
    salesforce: { name: 'Salesforce', category: 'CRM', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Plataforma líder em gestão de relacionamento e CRM' },
    hubspot: { name: 'HubSpot', category: 'CRM', color: '#E76F51', bgColor: 'rgba(231, 111, 81, 0.14)', borderColor: 'rgba(231, 111, 81, 0.42)', description: 'CRM de Inbound Marketing e Vendas' },
    wordpress: { name: 'WordPress', category: 'Frontend', color: '#2A9D8F', bgColor: 'rgba(38, 70, 83, 0.16)', borderColor: 'rgba(42, 157, 143, 0.38)', description: 'CMS e gerenciador de conteúdo web' },
    shopify: { name: 'Shopify', category: 'E-commerce', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Plataforma de E-commerce e lojas virtuais' },
    googleanalytics: { name: 'Google Analytics', category: 'Analytics', color: '#E76F51', bgColor: 'rgba(231, 111, 81, 0.14)', borderColor: 'rgba(231, 111, 81, 0.42)', description: 'Análise de tráfego e comportamento de usuários' },
    gtm: { name: 'Google Tag Manager', category: 'Analytics', color: '#E9C46A', bgColor: 'rgba(233, 196, 106, 0.16)', borderColor: 'rgba(233, 196, 106, 0.44)', description: 'Gerenciador de tags e mensuração web' },
    sap: { name: 'SAP', category: 'CRM', color: '#2A9D8F', bgColor: 'rgba(38, 70, 83, 0.16)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'ERP corporativo e sistemas de gestão integrada' },
    docker: { name: 'Docker', category: 'DevOps', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Contêineres de aplicação para implantação ágil' },
    kubernetes: { name: 'Kubernetes', category: 'DevOps', color: '#2A9D8F', bgColor: 'rgba(38, 70, 83, 0.16)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Orquestrador de microsserviços em contêiner' },
    python: { name: 'Python', category: 'Backend', color: '#E9C46A', bgColor: 'rgba(233, 196, 106, 0.16)', borderColor: 'rgba(233, 196, 106, 0.44)', description: 'Linguagem de programação para backend e IA' },
    nodejs: { name: 'Node.js', category: 'Backend', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Runtime JavaScript assíncrono para servidores' },
    node: { name: 'Node.js', category: 'Backend', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Runtime JavaScript assíncrono para servidores' },
    postgresql: { name: 'PostgreSQL', category: 'Database', color: '#2A9D8F', bgColor: 'rgba(38, 70, 83, 0.16)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Banco de dados relacional avançado open-source' },
    postgres: { name: 'PostgreSQL', category: 'Database', color: '#2A9D8F', bgColor: 'rgba(38, 70, 83, 0.16)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Banco de dados relacional avançado open-source' },
    redis: { name: 'Redis', category: 'Database', color: '#E76F51', bgColor: 'rgba(231, 111, 81, 0.14)', borderColor: 'rgba(231, 111, 81, 0.42)', description: 'Banco em memória para cache e altíssima performance' },
    zendesk: { name: 'Zendesk', category: 'CRM', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Plataforma de suporte ao cliente e helpdesk' },
    mailchimp: { name: 'Mailchimp', category: 'Marketing', color: '#E9C46A', bgColor: 'rgba(233, 196, 106, 0.16)', borderColor: 'rgba(233, 196, 106, 0.44)', description: 'Plataforma de Automação de E-mail Marketing' },
    stripe: { name: 'Stripe', category: 'Outros', color: '#F4A261', bgColor: 'rgba(244, 162, 97, 0.14)', borderColor: 'rgba(244, 162, 97, 0.42)', description: 'Infraestrutura de pagamentos e cobrança online' },
    slack: { name: 'Slack', category: 'Outros', color: '#E76F51', bgColor: 'rgba(231, 111, 81, 0.14)', borderColor: 'rgba(231, 111, 81, 0.42)', description: 'Comunicação interna e colaboração corporativa' },
    jira: { name: 'Jira', category: 'Outros', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Gestão de projetos e equipes ágeis da Atlassian' },
    cloudflare: { name: 'Cloudflare', category: 'Cloud', color: '#F4A261', bgColor: 'rgba(244, 162, 97, 0.14)', borderColor: 'rgba(244, 162, 97, 0.42)', description: 'CDN, segurança contra DDoS e otimização DNS' },
    azure: { name: 'Microsoft Azure', category: 'Cloud', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Plataforma de nuvem da Microsoft' },
    googlecloud: { name: 'Google Cloud', category: 'Cloud', color: '#E9C46A', bgColor: 'rgba(233, 196, 106, 0.16)', borderColor: 'rgba(233, 196, 106, 0.44)', description: 'Plataforma de serviços em nuvem do Google' },
    gcp: { name: 'Google Cloud', category: 'Cloud', color: '#E9C46A', bgColor: 'rgba(233, 196, 106, 0.16)', borderColor: 'rgba(233, 196, 106, 0.44)', description: 'Plataforma de serviços em nuvem do Google' },
    vue: { name: 'Vue.js', category: 'Frontend', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Framework progressivo para interfaces web' },
    angular: { name: 'Angular', category: 'Frontend', color: '#E76F51', bgColor: 'rgba(231, 111, 81, 0.14)', borderColor: 'rgba(231, 111, 81, 0.42)', description: 'Framework frontend corporativo' },
    nextjs: { name: 'Next.js', category: 'Frontend', color: '#E9C46A', bgColor: 'rgba(38, 70, 83, 0.16)', borderColor: 'rgba(233, 196, 106, 0.42)', description: 'Framework React com SSR e renderização híbrida' },
    next: { name: 'Next.js', category: 'Frontend', color: '#E9C46A', bgColor: 'rgba(38, 70, 83, 0.16)', borderColor: 'rgba(233, 196, 106, 0.42)', description: 'Framework React com SSR e renderização híbrida' },
    pipedrive: { name: 'Pipedrive', category: 'CRM', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'CRM de vendas e funil de prospecção' },
    activecampaign: { name: 'ActiveCampaign', category: 'Marketing', color: '#F4A261', bgColor: 'rgba(244, 162, 97, 0.14)', borderColor: 'rgba(244, 162, 97, 0.42)', description: 'Automação de e-mail e experiência do cliente' },
    rdstation: { name: 'RD Station', category: 'Marketing', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Automação de Marketing Digital líder no Brasil' },
    totvs: { name: 'TOTVS', category: 'CRM', color: '#E9C46A', bgColor: 'rgba(38, 70, 83, 0.16)', borderColor: 'rgba(233, 196, 106, 0.42)', description: 'ERP e sistemas integrados de gestão empresarial' },
    oracle: { name: 'Oracle', category: 'Database', color: '#E76F51', bgColor: 'rgba(231, 111, 81, 0.14)', borderColor: 'rgba(231, 111, 81, 0.42)', description: 'Banco de dados corporativo de alto desempenho' },
    mysql: { name: 'MySQL', category: 'Database', color: '#F4A261', bgColor: 'rgba(244, 162, 97, 0.14)', borderColor: 'rgba(244, 162, 97, 0.42)', description: 'Sistema gerenciador de banco de dados open source' },
    mongodb: { name: 'MongoDB', category: 'Database', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Banco de dados NoSQL orientado a documentos' },
    nginx: { name: 'Nginx', category: 'DevOps', color: '#2A9D8F', bgColor: 'rgba(42, 157, 143, 0.14)', borderColor: 'rgba(42, 157, 143, 0.42)', description: 'Servidor web e proxy reverso de alta performance' },
    intercom: { name: 'Intercom', category: 'CRM', color: '#F4A261', bgColor: 'rgba(244, 162, 97, 0.14)', borderColor: 'rgba(244, 162, 97, 0.42)', description: 'Mensageria e atendimento ao cliente' },
    hotjar: { name: 'Hotjar', category: 'Analytics', color: '#E76F51', bgColor: 'rgba(231, 111, 81, 0.14)', borderColor: 'rgba(231, 111, 81, 0.42)', description: 'Mapas de calor e análise de experiência do usuário' },
};

function getCategoryGlyph(category: TechToolInfo['category'], color: string): React.ReactNode {
    const baseProps = {
        className: 'w-3.5 h-3.5',
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: color,
        strokeWidth: 1.9,
        strokeLinecap: 'round' as const,
        strokeLinejoin: 'round' as const,
    };

    switch (category) {
        case 'Cloud':
            return (
                <svg {...baseProps}>
                    <path d="M6.5 18H18a4 4 0 0 0 .7-7.9A5.5 5.5 0 0 0 8 9.2 3.8 3.8 0 0 0 6.5 18Z" fill={color} fillOpacity="0.2" />
                </svg>
            );
        case 'CRM':
            return (
                <svg {...baseProps}>
                    <rect x="3" y="4" width="5" height="16" rx="1.4" fill={color} fillOpacity="0.24" />
                    <rect x="9.5" y="4" width="5" height="11" rx="1.4" fill={color} fillOpacity="0.16" />
                    <rect x="16" y="4" width="5" height="7" rx="1.4" fill={color} fillOpacity="0.28" />
                </svg>
            );
        case 'Frontend':
            return (
                <svg {...baseProps}>
                    <rect x="3" y="4" width="18" height="16" rx="3" fill={color} fillOpacity="0.16" />
                    <path d="M3 9H21M9 14L7 15.8L9 17.5M15 14L17 15.8L15 17.5" />
                </svg>
            );
        case 'Backend':
            return (
                <svg {...baseProps}>
                    <rect x="3.5" y="4.5" width="17" height="6" rx="1.6" fill={color} fillOpacity="0.22" />
                    <rect x="3.5" y="13.5" width="17" height="6" rx="1.6" fill={color} fillOpacity="0.14" />
                    <circle cx="7.5" cy="7.5" r="0.9" fill={color} stroke="none" />
                    <circle cx="7.5" cy="16.5" r="0.9" fill={color} stroke="none" />
                </svg>
            );
        case 'Database':
            return (
                <svg {...baseProps}>
                    <ellipse cx="12" cy="6" rx="7" ry="2.6" fill={color} fillOpacity="0.25" />
                    <path d="M5 6V12C5 13.5 8.1 14.6 12 14.6C15.9 14.6 19 13.5 19 12V6" />
                    <path d="M5 12V18C5 19.5 8.1 20.6 12 20.6C15.9 20.6 19 19.5 19 18V12" />
                </svg>
            );
        case 'DevOps':
            return (
                <svg {...baseProps}>
                    <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" fill={color} fillOpacity="0.18" />
                    <path d="M12 12L20 7.5M12 12V21M12 12L4 7.5" />
                </svg>
            );
        case 'Analytics':
            return (
                <svg {...baseProps}>
                    <rect x="4" y="13" width="3.5" height="7" rx="1" fill={color} fillOpacity="0.28" />
                    <rect x="10.2" y="9" width="3.5" height="11" rx="1" fill={color} fillOpacity="0.22" />
                    <rect x="16.5" y="5" width="3.5" height="15" rx="1" fill={color} fillOpacity="0.34" />
                </svg>
            );
        case 'Marketing':
            return (
                <svg {...baseProps}>
                    <path d="M4 11V14L16 18V7L4 11Z" fill={color} fillOpacity="0.22" />
                    <path d="M16 10C18.5 10.5 20 11.5 20 12.5C20 13.5 18.5 14.5 16 15" />
                    <path d="M7.5 15.2L9 19.5" />
                </svg>
            );
        case 'E-commerce':
            return (
                <svg {...baseProps}>
                    <path d="M5 8H19L17.8 19.5H6.2L5 8Z" fill={color} fillOpacity="0.2" />
                    <path d="M9 8V6.5A3 3 0 0 1 15 6.5V8" />
                </svg>
            );
        default:
            return (
                <svg {...baseProps}>
                    <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" fill={color} fillOpacity="0.28" />
                    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" fill={color} fillOpacity="0.16" />
                    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" fill={color} fillOpacity="0.16" />
                    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" fill={color} fillOpacity="0.28" />
                </svg>
            );
    }
}

function getTechSvgIcon(normalizedName: string, category: TechToolInfo['category'], color: string): React.ReactNode {
    const strokeProps = {
        className: 'w-3.5 h-3.5',
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: color,
        strokeWidth: 1.85,
        strokeLinecap: 'round' as const,
        strokeLinejoin: 'round' as const,
    };

    switch (normalizedName) {
        case 'react':
            return (
                <svg {...strokeProps} className="w-3.5 h-3.5 animate-spin-slow">
                    <circle cx="12" cy="12" r="2.2" fill={color} stroke="none" />
                    <ellipse cx="12" cy="12" rx="9.2" ry="3.6" />
                    <ellipse cx="12" cy="12" rx="9.2" ry="3.6" transform="rotate(60 12 12)" />
                    <ellipse cx="12" cy="12" rx="9.2" ry="3.6" transform="rotate(120 12 12)" />
                </svg>
            );
        case 'aws':
        case 'amazon':
            return (
                <svg {...strokeProps}>
                    <path d="M5 12L12 7.5L19 12L12 16.5L5 12Z" fill={color} fillOpacity="0.22" />
                    <path d="M4.5 17.2C8.5 20 15.5 20 19.5 17.2" />
                    <path d="M17.2 16.2L20 17L18.8 19.6" />
                </svg>
            );
        case 'salesforce':
            return (
                <svg {...strokeProps}>
                    <path d="M6.8 17.8H17.5C19.8 17.8 21.5 16.1 21.5 13.9C21.5 11.9 20 10.3 18.1 10.1C17.5 7 14.8 4.8 11.6 4.8C8.3 4.8 5.6 7.3 5.2 10.5C3.5 11 2.5 12.4 2.5 14.1C2.5 16.2 4.4 17.8 6.8 17.8Z" fill={color} fillOpacity="0.22" />
                    <path d="M9.5 13.2L11.5 15L15 11" />
                </svg>
            );
        case 'hubspot':
            return (
                <svg {...strokeProps}>
                    <circle cx="13.5" cy="12" r="3.4" fill={color} fillOpacity="0.24" />
                    <circle cx="6" cy="8" r="1.6" fill={color} stroke="none" />
                    <circle cx="18.5" cy="6.5" r="1.6" fill={color} stroke="none" />
                    <circle cx="18.5" cy="17.5" r="1.6" fill={color} stroke="none" />
                    <path d="M7.5 8.8L10.4 10.4M15.8 9.4L17.6 7.6M15.8 14.6L17.6 16.4" />
                </svg>
            );
        case 'docker':
            return (
                <svg {...strokeProps}>
                    <rect x="5" y="10" width="3.2" height="3.2" rx="0.5" fill={color} fillOpacity="0.28" />
                    <rect x="9.2" y="10" width="3.2" height="3.2" rx="0.5" fill={color} fillOpacity="0.28" />
                    <rect x="13.4" y="10" width="3.2" height="3.2" rx="0.5" fill={color} fillOpacity="0.28" />
                    <rect x="9.2" y="5.8" width="3.2" height="3.2" rx="0.5" fill={color} fillOpacity="0.28" />
                    <path d="M3 14.5H21C20.4 18.2 17.2 20 12.5 20C7.2 20 3.6 18 3 14.5Z" fill={color} fillOpacity="0.2" />
                </svg>
            );
        case 'kubernetes':
            return (
                <svg {...strokeProps}>
                    <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" fill={color} fillOpacity="0.18" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 5V9M12 15V19M6 8.5L9.4 10.5M14.6 13.5L18 15.5M18 8.5L14.6 10.5M9.4 13.5L6 15.5" />
                </svg>
            );
        case 'python':
            return (
                <svg {...strokeProps}>
                    <path d="M12 4H9C7.3 4 6.5 5 6.5 6.6V10H12V11.2H5.5C4.2 11.2 3.5 12.3 3.5 14C3.5 15.7 4.2 16.8 5.5 16.8H7.5V14.2C7.5 12.7 8.7 12 10.2 12H14.5C15.9 12 16.5 11.1 16.5 9.8V6.6C16.5 5 15.1 4 12 4Z" fill={color} fillOpacity="0.24" />
                    <path d="M12 20H15C16.7 20 17.5 19 17.5 17.4V14H12V12.8H18.5C19.8 12.8 20.5 11.7 20.5 10C20.5 8.3 19.8 7.2 18.5 7.2H16.5" />
                    <circle cx="9.6" cy="7" r="0.9" fill={color} stroke="none" />
                    <circle cx="14.4" cy="17" r="0.9" fill={color} stroke="none" />
                </svg>
            );
        case 'nodejs':
        case 'node':
            return (
                <svg {...strokeProps}>
                    <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" fill={color} fillOpacity="0.22" />
                    <path d="M9.5 15V9.5L14.5 15V9.5" />
                </svg>
            );
        case 'shopify':
            return (
                <svg {...strokeProps}>
                    <path d="M6 7.5H18L19.2 19.5H4.8L6 7.5Z" fill={color} fillOpacity="0.22" />
                    <path d="M9.2 7.5V6.2A2.8 2.8 0 0 1 14.8 6.2V7.5" />
                    <path d="M14 11.5C13.2 10.8 11 10.8 10.5 12C10 13.2 14.2 13.5 13.8 15.2C13.4 16.6 11 16.8 9.8 15.8" />
                </svg>
            );
        case 'stripe':
            return (
                <svg {...strokeProps}>
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2.8" fill={color} fillOpacity="0.18" />
                    <path d="M3.5 10H20.5M8 14.8H12.5" />
                </svg>
            );
        case 'slack':
            return (
                <svg {...strokeProps}>
                    <path d="M9 4V20M15 4V20M4 9H20M4 15H20" />
                    <circle cx="9" cy="9" r="1.4" fill={color} stroke="none" />
                    <circle cx="15" cy="15" r="1.4" fill={color} stroke="none" />
                </svg>
            );
        case 'vue':
            return (
                <svg {...strokeProps}>
                    <path d="M3.5 5.5L12 19.5L20.5 5.5H16.5L12 13L7.5 5.5H3.5Z" fill={color} fillOpacity="0.22" />
                </svg>
            );
        case 'angular':
            return (
                <svg {...strokeProps}>
                    <path d="M12 3L19.5 6L18 16.5L12 20.5L6 16.5L4.5 6L12 3Z" fill={color} fillOpacity="0.2" />
                    <path d="M9.2 15L12 8L14.8 15M10.2 13H13.8" />
                </svg>
            );
        case 'nextjs':
        case 'next':
            return (
                <svg {...strokeProps}>
                    <circle cx="12" cy="12" r="8.5" fill={color} fillOpacity="0.16" />
                    <path d="M9 15.5V8.5L15.8 16.5M15 8.5V12.5" />
                </svg>
            );
        case 'cloudflare':
            return (
                <svg {...strokeProps}>
                    <path d="M6.5 17H18.2C20 17 21.2 15.6 21.2 13.8C21.2 12.1 19.9 10.8 18.2 10.8C17.6 8.2 15.3 6.5 12.5 6.5C9.7 6.5 7.4 8.5 7 11.2C5.2 11.4 3.8 12.8 3.8 14.5C3.8 15.9 5 17 6.5 17Z" fill={color} fillOpacity="0.24" />
                    <path d="M10 13.5H16" />
                </svg>
            );
        case 'hotjar':
            return (
                <svg {...strokeProps}>
                    <path d="M12.5 3.5C14.5 6.2 14.2 8.2 12.5 10.2C14.8 10 17 11.8 17 14.6C17 17.8 14.6 20 11.8 20C8.8 20 6.8 17.8 6.8 14.8C6.8 11.4 9.5 9.6 10.6 7.4C11.4 5.9 11.9 4.7 12.5 3.5Z" fill={color} fillOpacity="0.26" />
                </svg>
            );
        case 'redis':
            return (
                <svg {...strokeProps}>
                    <path d="M12 4.5L20 8.5L12 12.5L4 8.5L12 4.5Z" fill={color} fillOpacity="0.28" />
                    <path d="M4 12.5L12 16.5L20 12.5" />
                    <path d="M4 16L12 20L20 16" />
                </svg>
            );
        default:
            return getCategoryGlyph(category, color);
    }
}

interface TechToolLogoProps {
    techName: string;
    showCategory?: boolean;
    size?: 'sm' | 'md' | 'lg';
    onClick?: (info: TechToolInfo) => void;
}

export const TechToolLogo: React.FC<TechToolLogoProps> = ({
    techName,
    showCategory = false,
    size = 'md',
    onClick,
}) => {
    const normalized = techName.toLowerCase().replace(/[^a-z0-9]/g, '');
    const info: TechToolInfo = TECH_DATABASE[normalized] || {
        name: techName,
        category: 'Outros',
        color: '#2A9D8F',
        bgColor: 'rgba(42, 157, 143, 0.14)',
        borderColor: 'rgba(42, 157, 143, 0.38)',
        description: `Ferramenta ou tecnologia ${techName} detectada no stack da empresa.`,
    };

    const sizeClasses = {
        sm: 'px-2 py-0.5 text-[11px] gap-1.5',
        md: 'px-2.5 py-1 text-xs gap-2',
        lg: 'px-3.5 py-1.5 text-sm gap-2.5 font-medium',
    }[size];

    return (
        <button
            type="button"
            onClick={() => onClick?.(info)}
            title={`${info.name} (${info.category}) — ${info.description}`}
            className={`inline-flex items-center rounded-xl border font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5 shadow-xs hover:shadow-md cursor-pointer group select-none ${sizeClasses}`}
            style={{
                backgroundColor: info.bgColor,
                borderColor: info.borderColor,
                color: info.color,
            }}
        >
            <span className="flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                {getTechSvgIcon(normalized, info.category, info.color)}
            </span>
            <span className="tracking-tight text-[var(--color-title)] font-semibold">{info.name}</span>
            {showCategory && (
                <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-surface-2 text-[var(--color-subtitle)] ml-0.5 border border-line">
                    {info.category}
                </span>
            )}
        </button>
    );
};
