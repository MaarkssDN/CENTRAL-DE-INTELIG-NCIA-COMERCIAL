import { prisma } from '../../lib/prisma.js';
import { logger } from '../../lib/logger.js';

export interface EraseDataSubjectInput {
  organizationId: string;
  contactId?: string;
  leadId?: string;
  reason?: string;
}

export async function eraseDataSubject(input: EraseDataSubjectInput) {
  const { organizationId, contactId, leadId } = input;
  const anonymizedSuffix = Date.now().toString(36);

  if (contactId) {
    await prisma.contact.updateMany({
      where: { id: contactId, organizationId },
      data: {
        name: `Titular Anonimizado #${anonymizedSuffix}`,
        email: null,
        phone: null,
        whatsapp: null,
        linkedin: null,
        birthDate: null,
        observations: 'Dados pessoais anonimizados via solicitação LGPD.',
      },
    });
  }

  if (leadId) {
    await prisma.lead.updateMany({
      where: { id: leadId, organizationId },
      data: {
        title: `Lead Anonimizado #${anonymizedSuffix}`,
        customFields: {},
      },
    });
  }

  logger.info({ organizationId, contactId, leadId }, '[LGPD] Anonimização de titular concluída');
  return { erased: true, organizationId, contactId, leadId, timestamp: new Date().toISOString() };
}
