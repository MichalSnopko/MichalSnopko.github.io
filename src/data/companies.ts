export type Company = {
  name: string;
  /** Logo in src/assets, e.g. 'companies/pss.png'. Without it the timeline shows initials. */
  logo?: string;
  url?: string;
};

export const COMPANIES = {
  pss: { name: 'Prvá stavebná sporiteľňa', logo: 'companies/pss.png', url: 'https://www.pss.sk' },
  coreteq: { name: 'CoreTEQ Technology s.r.o.', logo: 'companies/coreteq.png', url: 'https://coreteq.sk' },
} satisfies Record<string, Company>;

export type CompanyId = keyof typeof COMPANIES;
