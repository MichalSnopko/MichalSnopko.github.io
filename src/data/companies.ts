export type Company = {
  name: string;
  /** Logo in src/assets, e.g. 'companies/pss.png'. Without it the timeline shows initials. */
  logo?: string;
  url?: string;
};

/** Add a new id here and an entry below. Typed as Company so logo/url stay optional for every entry. */
export type CompanyId = 'pss' | 'coreteq';

export const COMPANIES: Record<CompanyId, Company> = {
  pss: { name: 'Prvá stavebná sporiteľňa', logo: 'companies/pss.png', url: 'https://www.pss.sk' },
  coreteq: { name: 'CoreTEQ Technology s.r.o.', logo: 'companies/coreteq.png', url: 'https://coreteq.sk' },
};
