export interface IEnrichedLead {
  cnpj?: string;
  socialReason?: string;
  fantasyName?: string;
  cnaeMain?: string;
  size?: string;
  cadastralSituation?: string;
  city?: string;
  state?: string;
  employeesCount?: number | string;
  estimatedRevenue?: number | string;
  technologies?: string[];
  description?: string;
  website?: string;
  linkedin?: string;
  phones?: string[];
  emails?: string[];
}
