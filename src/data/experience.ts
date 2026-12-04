import { draft } from './draft';
import type { Job } from './types';

export const jobs: Job[] = [
  {
    period: { from: 2026, to: 'present' },
    role: draft('Fullstack Developer / Analyst', 'Fullstack developer / analytik'),
    companyId: 'pss',
    bullets: [
      draft('Migration of enterprise Angular applications to newer versions.', 'Migrácia podnikových Angular aplikácií na novšie verzie.'),
      draft('Development and maintenance of large-scale fintech applications with Spring Boot and Angular.', 'Vývoj a údržba rozsiahlych fintech aplikácií v Spring Boote a Angulari.'),
      draft('New features, bug fixes and refactoring in cross-functional agile teams.', 'Nové funkcionality, opravy chýb a refaktoring v cross-funkčných agilných tímoch.'),
    ],
    tech: ['angular', 'java', 'spring-boot', 'mongodb', 'kafka', 'openapi', 'docker-swarm', 'kibana'],
  },
  {
    period: { from: 2021, to: 2026 },
    role: draft('Frontend Developer · Team Lead', 'Frontend developer · team lead'),
    companyId: 'coreteq',
    bullets: [
      draft('Development of large-scale Angular applications in an agile environment.', 'Vývoj rozsiahlych Angular aplikácií v agilnom prostredí.'),
      draft('Design and implementation of reusable, custom UI components.', 'Návrh a implementácia znovupoužiteľných UI komponentov na mieru.'),
      draft('Team lead of a small frontend team — mentoring, code reviews, task coordination.', 'Vedenie malého frontendového tímu — mentoring, code review, koordinácia úloh.'),
      draft('Close collaboration with UX designers and backend teams on complex features.', 'Úzka spolupráca s UX dizajnérmi a backend tímami na zložitých funkcionalitách.'),
    ],
    tech: ['angular', 'typescript', 'rxjs', 'ngrx', 'signals', 'storybook', 'tailwind', 'bootstrap', 'keycloak'],
  },
  {
    period: { from: 2019, to: 2021 },
    role: draft('Fullstack Developer', 'Fullstack developer'),
    companyId: 'coreteq',
    bullets: [
      draft('Angular frontends and Spring Boot backend services.', 'Angular frontendy a backendové služby v Spring Boote.'),
      draft('Design of REST APIs and OpenAPI (Swagger) specifications.', 'Návrh REST API a OpenAPI (Swagger) špecifikácií.'),
      draft('Frontend–backend integration and data modelling.', 'Integrácia frontendu s backendom a dátové modelovanie.'),
    ],
    tech: ['angular', 'typescript', 'java', 'spring-boot', 'openapi', 'rest-api'],
  },
  {
    period: { from: 2017, to: 2019 },
    role: draft('Java Developer', 'Java developer'),
    companyId: 'coreteq',
    bullets: [
      draft('Backend development in Java and Spring Boot with REST-based integrations.', 'Backendový vývoj v Jave a Spring Boote s integráciami cez REST.'),
      draft('Design of data models and DTO structures for API communication.', 'Návrh dátových modelov a DTO štruktúr pre komunikáciu cez API.'),
    ],
    tech: ['java', 'spring-boot', 'rest-api', 'postgresql'],
  },
];

/** First year of the career (earliest job start). */
export const careerStart = Math.min(...jobs.map((j) => j.period.from));
