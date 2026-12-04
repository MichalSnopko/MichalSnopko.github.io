import type { Job } from './types';

export const jobs: Job[] = [
  {
    period: { from: 2026, to: 'present' },
    role: { en: 'Fullstack Developer / Analyst', sk: 'Fullstack developer / analytik' },
    companyId: 'pss',
    bullets: [
      { en: 'Migrating enterprise Angular applications to modern versions.', sk: 'Migrácia podnikových Angular aplikácií na novšie verzie.' },
      { en: 'Developing and maintaining large-scale fintech applications using Spring Boot and Angular.', sk: 'Vývoj a údržba rozsiahlych fintech aplikácií pomocou Spring Bootu a Angularu.' },
      { en: 'Developing new features, fixing bugs and improving code quality as part of an agile team.', sk: 'Vývoj nových funkcionalít, opravy chýb a zvyšovanie kvality kódu v rámci agilného tímu.' },
    ],
    tech: ['angular', 'java', 'spring-boot', 'mongodb', 'kafka', 'openapi', 'docker-swarm', 'kibana'],
  },
  {
    period: { from: 2021, to: 2026 },
    role: { en: 'Frontend Developer / Team Lead', sk: 'Frontend developer / team lead' },
    companyId: 'coreteq',
    bullets: [
      { en: 'Developing large-scale Angular applications in an agile environment.', sk: 'Vývoj rozsiahlych Angular aplikácií v agilnom prostredí.' },
      { en: 'Designing and implementing reusable, custom UI components.', sk: 'Návrh a implementácia vlastných znovupoužiteľných UI komponentov.' },
      { en: 'Team lead of a small frontend team — mentoring, code reviews, task coordination.', sk: 'Vedenie malého frontendového tímu — mentoring, code review, koordinácia úloh.' },
      { en: 'Working closely with UX designers and backend teams to deliver complex features.', sk: 'Úzka spolupráca s UX dizajnérmi a backend tímami pri vývoji komplexných funkcionalít.' },
    ],
    tech: ['angular', 'typescript', 'rxjs', 'ngrx', 'signals', 'storybook', 'tailwind', 'bootstrap', 'keycloak'],
  },
  {
    period: { from: 2019, to: 2021 },
    role: { en: 'Fullstack Developer', sk: 'Fullstack developer' },
    companyId: 'coreteq',
    bullets: [
      { en: 'Building Angular frontends and Spring Boot backend services.', sk: 'Vývoj frontendových aplikácií v Angulari a backendových služieb v Spring Boote.' },
      { en: 'Designing REST APIs and defining OpenAPI (Swagger) specifications.', sk: 'Návrh REST API a tvorba OpenAPI (Swagger) špecifikácií.' },
      { en: 'Integrating frontend applications with backend services and designing data models.', sk: 'Integrácia frontendových aplikácií s backendovými službami a návrh dátových modelov.' },
    ],
    tech: ['angular', 'typescript', 'java', 'spring-boot', 'openapi', 'rest-api'],
  },
  {
    period: { from: 2017, to: 2019 },
    role: { en: 'Java Developer', sk: 'Java developer' },
    companyId: 'coreteq',
    bullets: [
      { en: 'Developing Java and Spring Boot backends with REST-based integrations.', sk: 'Vývoj backendových riešení v Jave a Spring Boote vrátane integrácií prostredníctvom REST API.' },
      { en: 'Designing data models and DTOs for API communication.', sk: 'Návrh dátových modelov a DTO objektov na komunikáciu prostredníctvom API.' },
    ],
    tech: ['java', 'spring-boot', 'rest-api', 'postgresql'],
  },
];

/** First year of the career (earliest job start). */
export const careerStart = Math.min(...jobs.map((j) => j.period.from));
