import { githubRepo } from '../config';
import { draft } from './draft';
import type { Project } from './types';

export const projects: Project[] = [
  // ── Own projects ───────────────────────────────────────────────
  {
    id: 'ms-uikit',
    tier: 'own',
    name: 'ms-uikit',
    focus: 'frontend',
    period: { from: 2026, to: 'present' }, // TODO(michal): real start year
    domain: 'devtools',
    // TODO(michal): real description and screenshot (src/assets/projects/ms-uikit.png → image: 'projects/ms-uikit.png')
    summary: draft(
      'My own UI kit — reusable, accessible components I build and document in my free time.',
      'Môj vlastný UI kit — znovupoužiteľné a prístupné komponenty, ktoré vo voľnom čase vyvíjam a dokumentujem.',
    ),
    tech: ['angular', 'typescript', 'tailwind', 'html', 'scss', 'claude-code', 'codex', 'playwright'],
    links: { github: githubRepo('ms-uikit') }, // TODO(michal): confirm the repo name and that it is public
  },
  {
    id: 'hometogether',
    tier: 'own',
    name: 'HomeTogether',
    focus: 'fullstack',
    period: { from: 2026, to: 'present' }, // TODO(michal): real start year
    domain: 'personal-finance',
    // TODO(michal): real description, GitHub URL and screenshot (src/assets/projects/hometogether.png → image: 'projects/hometogether.png')
    summary: draft(
      'A household finance tracker — shared budgets and expenses for the whole family.',
      'Aplikácia na sledovanie financií domácnosti — spoločné rozpočty a výdavky pre celú rodinu.',
    ),
    // Ordered by importance: the first 8 are visible, the rest sit behind "+N".
    tech: [
      'angular', 'typescript', 'java', 'spring-boot', 'spring-ai', 'spring-security', 'ollama', 'claude-code',
      'mariadb', 'keycloak', 'docker', 'docker-swarm', 'docker-compose', 'kibana', 'openapi', 'rest-api',
      'codex', 'tailwind', 'html', 'scss',
    ],
    links: {},
  },

  // ── Selected work ──────────────────────────────────────────────
  {
    id: 'dacoside-assessment',
    tier: 'selected',
    name: 'DacoSiDe Assessment',
    focus: 'frontend',
    period: { from: 2025, to: 2026 },
    domain: 'education',
    summary: draft(
      'Platform for competency assessment, testing and surveys for companies, schools and individuals.',
      'Platforma na hodnotenie kompetencií, testovanie a prieskumy pre firmy, školy aj jednotlivcov.',
    ),
    role: draft('Frontend developer', 'Frontend developer'),
    bullets: [
      draft('Complex Angular application built with UX designers and the backend team.', 'Komplexná Angular aplikácia v spolupráci s UX dizajnérmi a backend tímom.'),
      draft('Integrations of external services (FinStat, Tatra banka payment gateway).', 'Integrácie externých služieb (FinStat, platobná brána Tatra banky).'),
      draft('Custom UI components and data visualisations with d3.js.', 'UI komponenty na mieru a vizualizácie dát v d3.js.'),
    ],
    tech: ['angular', 'signals', 'ngrx', 'typescript', 'bootstrap', 'd3', 'openapi', 'freemarker', 'keycloak', 'payment-gateway', 'docker', 'figma', 'cursor', 'codex'],
    // TODO(michal): add links.site + image if the platform is public
  },
  {
    id: 'eduq',
    tier: 'selected',
    name: 'EduQ',
    focus: 'frontend',
    period: { from: 2021, to: 2026 },
    domain: 'education',
    summary: draft(
      'Platform for teaching, competency assessment, testing and surveys for schools.',
      'Platforma na výučbu, hodnotenie kompetencií, testovanie a prieskumy pre školy.',
    ),
    role: draft('Frontend team lead', 'Vedúci frontend tímu'),
    bullets: [
      draft('Led a small frontend team — mentoring and code reviews.', 'Vedenie malého frontend tímu — mentoring a code review.'),
      draft('Design and implementation of custom UI components.', 'Návrh a implementácia UI komponentov na mieru.'),
    ],
    tech: ['angular', 'typescript', 'bootstrap', 'openapi', 'rest-api', 'keycloak'],
    // TODO(michal): add links.site + image if the platform is public
  },
  {
    id: 'docuart-signer',
    tier: 'selected',
    name: 'DocuArt Signer',
    focus: 'frontend',
    period: { from: 2025, to: 2025 },
    domain: 'documents',
    summary: draft(
      'Document management system with role management and digital signing.',
      'Systém na správu dokumentov so správou rolí a digitálnym podpisovaním.',
    ),
    role: draft('Frontend developer', 'Frontend developer'),
    bullets: [
      draft('Modern Angular 19 app with Signals, NgRx and an Nx monorepo.', 'Moderná Angular 19 aplikácia so Signals, NgRx a Nx monorepom.'),
      draft('Custom UI components documented in Storybook.', 'UI komponenty na mieru zdokumentované v Storybooku.'),
    ],
    tech: ['angular', 'signals', 'ngrx', 'typescript', 'tailwind', 'nx', 'pnpm', 'storybook', 'primeng', 'taiga-ui', 'openapi', 'keycloak', 'docker', 'figma'],
  },
  {
    id: 'central-integration-platform',
    tier: 'selected',
    name: 'Central Integration Platform',
    focus: 'frontend',
    period: { from: 2023, to: 2023 },
    domain: 'egov',
    summary: draft(
      'Platform integrating public authorities with CSRU services within the public sector.',
      'Platforma na integráciu orgánov verejnej moci so službami CSRU vo verejnom sektore.',
    ),
    role: draft('Frontend team lead', 'Vedúci frontend tímu'),
    bullets: [
      draft('React e-government application built on the ID-SK design system.', 'E-government aplikácia v Reacte postavená na dizajn systéme ID-SK.'),
      draft('Storybook documentation for existing custom UI components.', 'Dokumentácia existujúcich UI komponentov v Storybooku.'),
    ],
    tech: ['react', 'redux', 'storybook', 'idsk', 'rest-api', 'keycloak'],
  },
  {
    id: 'banking-platform',
    tier: 'selected',
    name: 'Banking Platform',
    focus: 'fullstack',
    period: { from: 2026, to: 'present' },
    domain: 'fintech',
    summary: draft(
      'Multiple Spring Boot microservices and Angular applications across banking systems.',
      'Viaceré Spring Boot mikroslužby a Angular aplikácie naprieč bankovými systémami.',
    ),
    role: draft('Fullstack developer', 'Fullstack developer'),
    tech: ['angular', 'java', 'spring-boot', 'mongodb', 'kafka', 'kibana', 'rest-api', 'openapi', 'docker-swarm'],
  },
  {
    id: 'pyjamas-academy',
    tier: 'selected',
    name: 'Pyjamas Academy',
    focus: 'fullstack',
    period: { from: 2017, to: 2019 },
    domain: 'education',
    summary: draft(
      'E-learning platform with real-time teaching between student and teacher via chat and video.',
      'E-learningová platforma s výučbou v reálnom čase medzi študentom a učiteľom cez chat a video.',
    ),
    role: draft('Fullstack developer', 'Fullstack developer'),
    bullets: [
      draft('Complex AngularJS application with WebRTC video and WebSocket chat.', 'Komplexná AngularJS aplikácia s WebRTC videom a WebSocket chatom.'),
      draft('Spring Boot microservices.', 'Mikroslužby v Spring Boote.'),
    ],
    tech: ['angularjs', 'javascript', 'jquery', 'websockets', 'webrtc', 'kurento', 'postgresql', 'bootstrap', 'java', 'spring-boot'],
    // TODO(michal): add links.site + image if the platform is public
  },

  // ── More projects ──────────────────────────────────────────────
  {
    id: 'digital-coalition',
    tier: 'more',
    name: 'Digital Coalition',
    focus: 'frontend',
    period: { from: 2024, to: 2026 },
    domain: 'education',
    summary: draft('Competency assessment, testing and surveys for companies; legacy frontend modernisation.', 'Hodnotenie kompetencií, testovanie a prieskumy pre firmy; modernizácia staršieho frontendu.'),
    tech: ['angular', 'bootstrap', 'typescript', 'markdown', 'keycloak'],
  },
  {
    id: 'cess',
    tier: 'more',
    name: 'Central Economic System of Social Security',
    focus: 'frontend',
    period: { from: 2023, to: 2024 },
    domain: 'egov',
    summary: draft('E-government system tracking social security for customs officers; frontend team lead.', 'E-government systém sociálneho zabezpečenia colníkov; vedenie frontend tímu.'),
    tech: ['angular', 'bootstrap', 'openapi', 'rest-api', 'keycloak'],
  },
  {
    id: 'attendance-system',
    tier: 'more',
    name: 'Internal Attendance and Tracking System',
    focus: 'frontend',
    period: { from: 2020, to: 2020 },
    domain: 'internal',
    summary: draft('Internal Angular app for attendance and company processes.', 'Interná Angular aplikácia na dochádzku a firemné procesy.'),
    tech: ['angular', 'typescript', 'bootstrap'],
  },
  {
    id: 'personal-data-management',
    tier: 'more',
    name: 'Personal Data Management',
    focus: 'backend',
    period: { from: 2021, to: 2021 },
    domain: 'egov',
    summary: draft('GDPR-compliant personal data management: SOAP integrations, Spring Boot microservices and Apache Camel routes.', 'Správa osobných údajov podľa GDPR: SOAP integrácie, Spring Boot mikroslužby a Apache Camel routy.'),
    tech: ['java', 'spring-boot', 'quarkus', 'apache-camel', 'thymeleaf', 'kafka', 'kubernetes', 'docker', 'soap', 'rest-api'],
  },
  {
    id: 'military-social-security',
    tier: 'more',
    name: 'Military Social Security System',
    focus: 'fullstack',
    period: { from: 2021, to: 2021 },
    domain: 'egov',
    summary: draft('Social security platform for the Slovak military; Angular development and REST/OpenAPI design.', 'Platforma sociálneho zabezpečenia pre slovenskú armádu; vývoj v Angulari a návrh REST/OpenAPI.'),
    tech: ['java', 'spring-boot', 'thymeleaf', 'kafka', 'kubernetes', 'docker', 'angular', 'rest-api', 'openapi'],
  },
  {
    id: 'business-register-demo',
    tier: 'more',
    name: 'Business Register Demo',
    focus: 'fullstack',
    period: { from: 2020, to: 2021 },
    domain: 'egov',
    summary: {
      en: 'Proof of concept of a new Slovak Business Register as a progressive web app.',
      sk: 'Proof of concept nového slovenského Obchodného registra vo forme progresívnej webovej aplikácie (PWA).',
    },
    tech: ['java', 'spring-boot', 'angular', 'bootstrap', 'mongodb', 'neo4j', 'activemq', 'pwa'],
  },
  {
    id: 'guaranteed-conversion-register',
    tier: 'more',
    name: 'Register of Records of Guaranteed Conversion',
    focus: 'fullstack',
    period: { from: 2019, to: 2020 },
    domain: 'egov',
    summary: draft('Portal for uploading records and generating evidence numbers, with eID signing via D.Signer.', 'Portál na nahrávanie záznamov a generovanie evidenčných čísel s podpisom cez eID (D.Signer).'),
    tech: ['java', 'spring-boot', 'angular', 'bootstrap', 'soap', 'rest-api', 'd-signer', 'idsk'],
  },
  {
    id: 'healthcare-provider-portal',
    tier: 'more',
    name: 'Healthcare provider portal',
    focus: 'fullstack',
    period: { from: 2019, to: 2019 },
    domain: 'healthcare',
    summary: {
      en: 'Dashboard and electronic mailbox for healthcare providers of a health insurance company (Liferay portlets).',
      sk: 'Dashboard a elektronická schránka zdravotnej poisťovne pre poskytovateľov zdravotnej starostlivosti (Liferay portlety).',
    },
    tech: ['liferay', 'java', 'angular', 'bootstrap', 'rest-api'],
  },
];
