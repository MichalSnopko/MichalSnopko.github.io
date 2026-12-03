import type { CompanyId } from '../data/companies';
import type { Job } from '../data/types';

export type CompanyGroup = { companyId: CompanyId; from: number; to: number | 'present'; jobs: Job[] };

/** Groups consecutive jobs at the same company (jobs are newest first). Order is preserved. */
export function groupJobsByCompany(jobs: Job[]): CompanyGroup[] {
  const groups: CompanyGroup[] = [];
  for (const job of jobs) {
    const last = groups[groups.length - 1];
    if (last && last.companyId === job.companyId) {
      last.jobs.push(job);
      last.from = Math.min(last.from, job.period.from);
    } else {
      groups.push({ companyId: job.companyId, from: job.period.from, to: job.period.to, jobs: [job] });
    }
  }
  return groups;
}

/** Up to two initials from the first two words: 'CoreTEQ Technology s.r.o.' → 'CT'. */
export function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
}
