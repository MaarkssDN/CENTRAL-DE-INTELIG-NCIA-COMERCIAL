import { container } from './container.js';
import { PrismaActivityRepository } from '../../features/activities/infra/PrismaActivityRepository.js';
import { ActivityUseCases } from '../../features/activities/application/ActivityUseCases.js';
import { ActivityController } from '../../features/activities/presentation/ActivityController.js';

import { PrismaAnalyticsRepository } from '../../features/analytics/infra/PrismaAnalyticsRepository.js';
import { AnalyticsUseCases } from '../../features/analytics/application/AnalyticsUseCases.js';
import { AnalyticsController } from '../../features/analytics/presentation/AnalyticsController.js';

import { PrismaAutomationRepository } from '../../features/automations/infra/PrismaAutomationRepository.js';
import { AutomationUseCases } from '../../features/automations/application/AutomationUseCases.js';
import { AutomationController } from '../../features/automations/presentation/AutomationController.js';

import { PrismaCommercialIntelligenceRepository } from '../../features/commercial-intelligence/infra/PrismaCommercialIntelligenceRepository.js';
import { CommercialIntelligenceUseCases } from '../../features/commercial-intelligence/application/CommercialIntelligenceUseCases.js';
import { CommercialIntelligenceAiService } from '../../features/commercial-intelligence/infra/CommercialIntelligenceAiService.js';
import { CommercialIntelligenceController } from '../../features/commercial-intelligence/presentation/CommercialIntelligenceController.js';

import { PrismaCompanyRepository } from '../../features/companies/infra/PrismaCompanyRepository.js';
import { CompanyUseCases } from '../../features/companies/application/CompanyUseCases.js';
import { CompanyController } from '../../features/companies/presentation/CompanyController.js';

import { PrismaContactRepository } from '../../features/contacts/infra/PrismaContactRepository.js';
import { ContactUseCases } from '../../features/contacts/application/ContactUseCases.js';
import { ContactController } from '../../features/contacts/presentation/ContactController.js';

import { PrismaLeadRepository } from '../../features/crm/infra/PrismaLeadRepository.js';
import { LeadUseCases } from '../../features/crm/application/LeadUseCases.js';
import { LeadController } from '../../features/crm/presentation/LeadController.js';

import { PrismaCrm360Repository } from '../../features/crm360/infra/PrismaCrm360Repository.js';
import { Crm360UseCases } from '../../features/crm360/application/Crm360UseCases.js';
import { Crm360Controller } from '../../features/crm360/presentation/Crm360Controller.js';

import { PrismaNoteRepository } from '../../features/notes/infra/PrismaNoteRepository.js';
import { NoteUseCases } from '../../features/notes/application/NoteUseCases.js';
import { NoteController } from '../../features/notes/presentation/NoteController.js';

export function setupDI(): void {
  const activityRepo = new PrismaActivityRepository();
  const activityUseCases = new ActivityUseCases(activityRepo);
  container.register('ActivityController', new ActivityController(activityUseCases));

  const analyticsRepo = new PrismaAnalyticsRepository();
  const analyticsUseCases = new AnalyticsUseCases(analyticsRepo);
  container.register('AnalyticsController', new AnalyticsController(analyticsUseCases));

  const automationRepo = new PrismaAutomationRepository();
  const automationUseCases = new AutomationUseCases(automationRepo);
  container.register('AutomationController', new AutomationController(automationUseCases));

  const ciRepo = new PrismaCommercialIntelligenceRepository();
  const ciUseCases = new CommercialIntelligenceUseCases(ciRepo);
  const ciAiService = new CommercialIntelligenceAiService();
  container.register('CommercialIntelligenceController', new CommercialIntelligenceController(ciUseCases, ciAiService));

  const companyRepo = new PrismaCompanyRepository();
  const companyUseCases = new CompanyUseCases(companyRepo);
  container.register('CompanyController', new CompanyController(companyUseCases));

  const contactRepo = new PrismaContactRepository();
  const contactUseCases = new ContactUseCases(contactRepo);
  container.register('ContactController', new ContactController(contactUseCases));

  const leadRepo = new PrismaLeadRepository();
  const leadUseCases = new LeadUseCases(leadRepo);
  container.register('LeadController', new LeadController(leadUseCases));

  const crm360Repo = new PrismaCrm360Repository();
  const crm360UseCases = new Crm360UseCases(crm360Repo);
  container.register('Crm360Controller', new Crm360Controller(crm360UseCases));

  const noteRepo = new PrismaNoteRepository();
  const noteUseCases = new NoteUseCases(noteRepo);
  container.register('NoteController', new NoteController(noteUseCases));
}
