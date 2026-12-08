import type { TechId } from '../lib/tech';
import type { Project } from './types';

/** Techs offered as filter chips above the projects, in this order. Any other tech still works via `?tech=`. */
export const projectFilters: TechId[] = ['angular', 'typescript', 'react', 'java', 'spring-boot', 'quarkus'];

export const projects: Project[] = [
  // ── Own projects ───────────────────────────────────────────────
  {
    id: 'ms-uikit',
    tier: 'own',
    name: 'ms-uikit',
    focus: 'frontend',
    period: { from: 2026, to: 'present' },
    domain: 'devtools',
    summary: { en: 'A personal UI kit featuring reusable, accessible components, developed and documented in my free time.', sk: 'Vlastná knižnica UI komponentov s dôrazom na znovupoužiteľnosť a prístupnosť, ktorú vyvíjam a dokumentujem vo voľnom čase.' },
    tech: ['angular', 'typescript', 'tailwind', 'html', 'scss', 'claude-code', 'codex', 'playwright', 'git'],
    // GitHub link hidden until the library is ready.
    // TODO(michal): when ms-uikit is ready and its repo is public, restore
    // `links: { github: githubRepo('ms-uikit') },` and the `githubRepo` import from '../config'.
    // Screenshots of the components from the UI kit docs.
    gallery: [
      {
        image: 'projects/ms-uikit-calendar.png',
        caption: { en: 'Calendar component: month view with multi-day and timed events', sk: 'Komponent kalendára: mesačný pohľad s viacdňovými aj časovanými udalosťami', skDraft: true },
      },
      {
        image: 'projects/ms-uikit-ai-chat.png',
        caption: { en: 'AI chat components: message list, formatted answers and prompt input', sk: 'Komponenty AI chatu: zoznam správ, formátované odpovede a pole na otázku', skDraft: true },
      },
      {
        image: 'projects/ms-uikit-date-range.png',
        caption: { en: 'Date range picker with the selected period highlighted', sk: 'Výber obdobia so zvýrazneným zvoleným rozsahom', skDraft: true },
      },
    ],
  },
  {
    id: 'hometogether',
    tier: 'own',
    name: 'HomeTogether',
    focus: 'fullstack',
    period: { from: 2026, to: 'present' },
    domain: 'family',
    // TODO(michal): add the GitHub link (links.github)
    summary: { en: 'An all-in-one family management system for coordinating everyday life, from shared events and finances to household tasks, reminders and vehicle management.', sk: 'Komplexný systém na správu rodinného života – od spoločných udalostí a financií až po rozdeľovanie domácich úloh, pripomienky a správu vozidiel.' },
    // Ordered by importance: the first 8 are visible, the rest sit behind "+N".
    tech: [
      'angular', 'typescript', 'java', 'spring-boot', 'spring-ai', 'spring-security', 'ollama', 'claude-code',
      'mariadb', 'keycloak', 'docker', 'docker-swarm', 'docker-compose', 'kibana', 'openapi', 'rest-api',
      'codex', 'tailwind', 'html', 'scss', 'git',
    ],
    links: {},
    // Screenshots of the running app with demo data; names are anonymised (John Doe, Jane Roe).
    gallery: [
      {
        image: 'projects/hometogether-finance.png',
        caption: { en: 'Financial overview: monthly balance and spending per household member', sk: 'Prehľad financií: mesačná bilancia a výdavky podľa členov domácnosti', skDraft: true },
      },
      {
        image: 'projects/hometogether-categories.png',
        caption: { en: 'Expenses and income by category', sk: 'Výdavky a príjmy podľa kategórií', skDraft: true },
      },
      {
        image: 'projects/hometogether-ai-chat.png',
        caption: { en: 'AI assistant answering questions from the household data (Spring AI + Ollama)', sk: 'AI asistent odpovedá na otázky z dát domácnosti (Spring AI + Ollama)', skDraft: true },
      },
    ],
  },

  // ── Selected work ──────────────────────────────────────────────
  // Order is tuned for the two-column masonry on desktop (columns fill top to bottom):
  // left = EduQ, DocuArt, CESS; right = DacoSiDe, Banking, Digital Coalition. Keeps both columns equally tall.
  {
    id: 'eduq',
    tier: 'selected',
    name: 'EduQ',
    focus: 'frontend',
    period: { from: 2021, to: 2026 },
    domain: 'education',
    summary: { en: 'An educational platform for teaching, competency assessment and testing in schools.', sk: 'Vzdelávacia platforma pre školy zameraná na výučbu, hodnotenie kompetencií a testovanie.' },
    role: { en: 'Frontend Team Lead', sk: 'Vedúci frontend tímu' },
    bullets: [
      { en: 'Led a small frontend team, focusing on mentoring and code reviews.', sk: 'Vedenie menšieho frontendového tímu so zameraním na mentoring a code review.' },
      { en: 'Designed and implemented custom UI components.', sk: 'Návrh a implementácia UI komponentov na mieru.' },
    ],
    tech: ['angular', 'typescript', 'bootstrap', 'openapi', 'rest-api', 'keycloak', 'git', 'jira'],
    links: { site: 'https://eduq.sk/' },
  },
  {
    id: 'docuart-signer',
    tier: 'selected',
    name: 'DocuArt Signer',
    focus: 'frontend',
    period: { from: 2025, to: 2025 },
    domain: 'documents',
    summary: { en: 'A document management system featuring role-based access management and digital signatures.', sk: 'Systém na správu dokumentov s riadením prístupových práv a podporou digitálneho podpisovania.' },
    role: { en: 'Frontend Developer', sk: 'Frontend developer' },
    bullets: [
      { en: 'Developed a modern Angular 19 application using Signals, NgRx and an Nx monorepo architecture.', sk: 'Vývoj modernej aplikácie v Angulari 19 s využitím Signals, NgRx a architektúry Nx monorepa.' },
      { en: 'Created custom UI components and documented them in Storybook.', sk: 'Tvorba vlastných UI komponentov a ich dokumentácia v Storybooku.' },
    ],
    tech: ['angular', 'signals', 'ngrx', 'typescript', 'tailwind', 'nx', 'pnpm', 'storybook', 'primeng', 'taiga-ui', 'openapi', 'rest-api', 'freemarker', 'keycloak', 'docker', 'figma', 'git', 'jira'],
  },
  {
    id: 'cess',
    tier: 'selected',
    name: 'Central Economic System of Social Security',
    focus: 'frontend',
    period: { from: 2023, to: 2024 },
    domain: 'egov',
    summary: { en: 'An e-government system for managing social security for customs officers, with frontend team leadership.', sk: 'E-government systém na správu sociálneho zabezpečenia colníkov, vrátane vedenia frontendového tímu.' },
    tech: ['angular', 'bootstrap', 'openapi', 'rest-api', 'keycloak', 'git', 'jira'],
  },
  {
    id: 'dacoside-assessment',
    tier: 'selected',
    name: 'DacoSiDe Assessment',
    focus: 'frontend',
    period: { from: 2025, to: 2026 },
    domain: 'education',
    summary: { en: 'A platform for competency assessment, testing and surveys, designed for businesses, schools and individuals.', sk: 'Platforma na hodnotenie kompetencií, testovanie a tvorbu prieskumov pre firmy, školy aj jednotlivcov.' },
    role: { en: 'Frontend Developer', sk: 'Frontend developer' },
    bullets: [
      { en: 'Developed a complex Angular application in close collaboration with UX designers and the backend team.', sk: 'Vývoj komplexnej Angular aplikácie v úzkej spolupráci s UX dizajnérmi a backend tímom.' },
      { en: "Integrated external services, including FinStat and Tatra banka's payment gateway.", sk: 'Integrácia externých služieb vrátane FinStatu a platobnej brány Tatra banky.' },
      { en: 'Built custom UI components and interactive data visualisations using D3.js.', sk: 'Vývoj vlastných UI komponentov a interaktívnych vizualizácií dát pomocou D3.js.' },
    ],
    tech: ['angular', 'signals', 'ngrx', 'typescript', 'javascript', 'bootstrap', 'd3', 'openapi', 'freemarker', 'keycloak', 'payment-gateway', 'docker', 'figma', 'cursor', 'codex', 'git', 'jira'],
    links: { site: 'https://dacoside.sk/' },
  },
  {
    id: 'banking-platform',
    tier: 'selected',
    name: 'Banking Platform',
    focus: 'fullstack',
    period: { from: 2026, to: 'present' },
    domain: 'fintech',
    summary: { en: 'Developing Spring Boot microservices within a large-scale banking system.', sk: 'Vývoj Spring Boot mikroslužieb v rámci rozsiahleho bankového systému.' },
    role: { en: 'Fullstack Developer', sk: 'Fullstack developer' },
    tech: ['angular', 'java', 'spring-boot', 'mongodb', 'kafka', 'kibana', 'rest-api', 'openapi', 'docker-swarm', 'git', 'jira'],
  },
  {
    id: 'digital-coalition',
    tier: 'selected',
    name: 'Digital Coalition',
    focus: 'frontend',
    period: { from: 2024, to: 2026 },
    domain: 'education',
    summary: { en: 'A platform for competency assessment, testing and surveys for businesses, alongside legacy frontend modernisation.', sk: 'Platforma na hodnotenie kompetencií, testovanie a prieskumy pre firmy vrátane modernizácie starších frontendových riešení.' },
    tech: ['angular', 'bootstrap', 'typescript', 'markdown', 'keycloak', 'git', 'jira'],
  },

  // ── More projects ──────────────────────────────────────────────
  {
    id: 'central-integration-platform',
    tier: 'more',
    name: 'Central Integration Platform',
    focus: 'frontend',
    period: { from: 2023, to: 2023 },
    domain: 'egov',
    summary: { en: 'An integration platform connecting public authorities with CSRU services across the public sector.', sk: 'Integračná platforma prepájajúca orgány verejnej moci so službami CSRU vo verejnom sektore.' },
    role: { en: 'Frontend Team Lead', sk: 'Vedúci frontend tímu' },
    bullets: [
      { en: 'Developed an e-government application in React, built on the ID-SK design system.', sk: 'Vývoj e-government aplikácie v Reacte postavenej na dizajnovom systéme ID-SK.' },
      { en: 'Documented existing custom UI components in Storybook.', sk: 'Dokumentácia existujúcich vlastných UI komponentov v Storybooku.' },
    ],
    tech: ['react', 'redux', 'storybook', 'idsk', 'rest-api', 'keycloak', 'git', 'jira'],
  },
  {
    id: 'attendance-system',
    tier: 'more',
    name: 'Internal Attendance and Tracking System',
    focus: 'frontend',
    period: { from: 2020, to: 2020 },
    domain: 'internal',
    summary: { en: 'An internal Angular application for employee attendance tracking and company processes.', sk: 'Interná Angular aplikácia na evidenciu dochádzky a podporu firemných procesov.' },
    tech: ['angular', 'typescript', 'bootstrap', 'git', 'jira'],
  },
  {
    id: 'personal-data-management',
    tier: 'more',
    name: 'Personal Data Management',
    focus: 'backend',
    period: { from: 2021, to: 2021 },
    domain: 'egov',
    summary: { en: 'A GDPR-compliant personal data management system featuring SOAP integrations, Spring Boot microservices and Apache Camel routes.', sk: 'Systém na správu osobných údajov v súlade s GDPR, využívajúci SOAP integrácie, Spring Boot mikroslužby a routy Apache Camel.' },
    tech: ['java', 'spring-boot', 'quarkus', 'apache-camel', 'thymeleaf', 'kafka', 'kubernetes', 'docker', 'soap', 'rest-api', 'git', 'jira'],
  },
  {
    id: 'military-social-security',
    tier: 'more',
    name: 'Military Social Security System',
    focus: 'fullstack',
    period: { from: 2021, to: 2021 },
    domain: 'egov',
    summary: { en: 'A social security platform for the Slovak Armed Forces, involving Angular development and REST/OpenAPI design.', sk: 'Platforma sociálneho zabezpečenia pre Ozbrojené sily SR so zameraním na vývoj v Angulari a návrh REST API a OpenAPI špecifikácií.' },
    tech: ['java', 'spring-boot', 'thymeleaf', 'kafka', 'kubernetes', 'docker', 'angular', 'rest-api', 'openapi', 'git', 'jira'],
  },
  {
    id: 'business-register-demo',
    tier: 'more',
    name: 'Business Register Demo',
    focus: 'fullstack',
    period: { from: 2020, to: 2021 },
    domain: 'egov',
    summary: {
      en: 'A proof of concept for a new Slovak Business Register, built as a progressive web application (PWA).',
      sk: 'Proof of concept nového slovenského Obchodného registra vytvorený ako progresívna webová aplikácia (PWA).',
    },
    tech: ['java', 'spring-boot', 'angular', 'bootstrap', 'mongodb', 'neo4j', 'activemq', 'pwa', 'git', 'jira'],
  },
  {
    id: 'guaranteed-conversion-register',
    tier: 'more',
    name: 'Register of Records of Guaranteed Conversion',
    focus: 'fullstack',
    period: { from: 2019, to: 2020 },
    domain: 'egov',
    summary: { en: 'A portal for uploading records and generating reference numbers, with eID-based signing through D.Signer.', sk: 'Portál na nahrávanie záznamov a generovanie evidenčných čísel s možnosťou elektronického podpisovania cez eID pomocou D.Signer.' },
    tech: ['java', 'spring-boot', 'angular', 'bootstrap', 'soap', 'rest-api', 'd-signer', 'idsk', 'git', 'jira'],
  },
  {
    id: 'healthcare-provider-portal',
    tier: 'more',
    name: 'Healthcare provider portal',
    focus: 'fullstack',
    period: { from: 2019, to: 2019 },
    domain: 'healthcare',
    summary: {
      en: 'A dashboard and electronic mailbox for healthcare providers, developed for a health insurance company using Liferay portlets.',
      sk: 'Dashboard a elektronická schránka pre poskytovateľov zdravotnej starostlivosti, vyvinuté pre zdravotnú poisťovňu pomocou Liferay portletov.',
    },
    tech: ['liferay', 'java', 'angular', 'bootstrap', 'rest-api', 'git', 'mercurial', 'jira'],
  },
  {
    id: 'pyjamas-academy',
    tier: 'more',
    name: 'Pyjamas Academy',
    focus: 'fullstack',
    period: { from: 2017, to: 2019 },
    domain: 'education',
    summary: { en: 'An e-learning platform enabling real-time interaction between students and teachers through video and chat.', sk: 'E-learningová platforma umožňujúca interakciu medzi študentmi a učiteľmi v reálnom čase prostredníctvom videa a chatu.' },
    role: { en: 'Fullstack Developer', sk: 'Fullstack developer' },
    bullets: [
      { en: 'Developed a complex AngularJS application with WebRTC video streaming and WebSocket-based chat.', sk: 'Vývoj komplexnej aplikácie v AngularJS s videokomunikáciou cez WebRTC a chatom postaveným na WebSocketoch.' },
      { en: 'Developed backend microservices using Spring Boot.', sk: 'Vývoj backendových mikroslužieb pomocou Spring Bootu.' },
    ],
    tech: ['angularjs', 'javascript', 'jquery', 'websockets', 'webrtc', 'kurento', 'postgresql', 'bootstrap', 'java', 'spring-boot', 'git', 'jira'],
  },
];
