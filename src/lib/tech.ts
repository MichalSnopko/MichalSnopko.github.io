import * as simpleIcons from 'simple-icons';

/** `icon`: simple-icons slug; `logo`: official logo file in src/assets (used when simple-icons has none). */
/** `logoScale`: render the logo file this much larger than the icon box (tall, narrow logos look tiny otherwise). */
type TechDef = { name: string; icon: string | null; logo?: string; mask?: boolean; logoScale?: number };

/**
 * Every technology the site can mention. Ids are lowercase kebab-case.
 * `icon` is a simple-icons slug (bundled at build time) or null → monogram fallback.
 */
export const TECH = {
  angular: { name: 'Angular', icon: 'angular', logo: 'tech/angular.svg' },
  angularjs: { name: 'AngularJS', icon: 'angular', logo: 'tech/angular.svg' },
  typescript: { name: 'TypeScript', icon: 'typescript' },
  javascript: { name: 'JavaScript', icon: 'javascript' },
  html: { name: 'HTML', icon: 'html5' },
  scss: { name: 'SCSS', icon: 'sass' },
  css: { name: 'CSS', icon: 'css' },
  rxjs: { name: 'RxJS', icon: 'reactivex' },
  ngrx: { name: 'NgRx', icon: 'ngrx' },
  signals: { name: 'Angular Signals', icon: 'angular', logo: 'tech/angular.svg' },
  nx: { name: 'Nx', icon: 'nx' },
  pnpm: { name: 'pnpm', icon: 'pnpm' },
  npm: { name: 'npm', icon: 'npm' },
  react: { name: 'React', icon: 'react' },
  redux: { name: 'Redux', icon: 'redux' },
  tailwind: { name: 'Tailwind CSS', icon: 'tailwindcss' },
  bootstrap: { name: 'Bootstrap', icon: 'bootstrap' },
  primeng: { name: 'PrimeNG', icon: 'primeng' },
  'taiga-ui': { name: 'Taiga UI', icon: null },
  storybook: { name: 'Storybook', icon: 'storybook' },
  cypress: { name: 'Cypress', icon: 'cypress' },
  playwright: { name: 'Playwright', icon: null, logo: 'tech/playwright.svg' },
  junit: { name: 'JUnit', icon: 'junit5' },
  mockito: { name: 'Mockito', icon: null },
  d3: { name: 'D3.js', icon: 'd3' },
  jquery: { name: 'jQuery', icon: 'jquery' },
  astro: { name: 'Astro', icon: 'astro' },
  pwa: { name: 'Progressive Web App', icon: 'pwa' },
  idsk: { name: 'ID-SK design system', icon: null },
  thymeleaf: { name: 'Thymeleaf', icon: 'thymeleaf' },
  freemarker: { name: 'FreeMarker', icon: null },
  markdown: { name: 'Markdown', icon: 'markdown' },
  figma: { name: 'Figma', icon: 'figma' },
  java: { name: 'Java', icon: 'openjdk', logo: 'tech/java.svg', logoScale: 1.3 },
  'spring-boot': { name: 'Spring Boot', icon: 'springboot' },
  'spring-security': { name: 'Spring Security', icon: 'springsecurity' },
  'spring-ai': { name: 'Spring AI', icon: 'spring' },
  quarkus: { name: 'Quarkus', icon: 'quarkus' },
  'apache-camel': { name: 'Apache Camel', icon: null },
  liferay: { name: 'Liferay', icon: null },
  hibernate: { name: 'Hibernate / JPA', icon: 'hibernate' },
  mapstruct: { name: 'MapStruct', icon: null },
  maven: { name: 'Maven', icon: 'apachemaven' },
  'rest-api': { name: 'REST API', icon: null },
  openapi: { name: 'OpenAPI', icon: 'openapiinitiative' },
  soap: { name: 'SOAP', icon: null },
  graphql: { name: 'GraphQL', icon: 'graphql' },
  websockets: { name: 'WebSockets', icon: 'socketdotio' },
  webrtc: { name: 'WebRTC', icon: 'webrtc' },
  kurento: { name: 'Kurento', icon: null },
  postgresql: { name: 'PostgreSQL', icon: 'postgresql' },
  mariadb: { name: 'MariaDB', icon: 'mariadb' },
  mongodb: { name: 'MongoDB', icon: 'mongodb' },
  neo4j: { name: 'Neo4j', icon: 'neo4j' },
  kafka: { name: 'Kafka', icon: 'apachekafka' },
  activemq: { name: 'ActiveMQ', icon: null },
  rabbitmq: { name: 'RabbitMQ', icon: 'rabbitmq' },
  keycloak: { name: 'Keycloak', icon: 'keycloak' },
  oauth2: { name: 'OAuth2', icon: null },
  'd-signer': { name: 'D.Signer', icon: null },
  'payment-gateway': { name: 'Payment gateway', icon: null },
  docker: { name: 'Docker', icon: 'docker' },
  'docker-swarm': { name: 'Docker Swarm', icon: 'docker' },
  'docker-compose': { name: 'Docker Compose', icon: 'docker' },
  kubernetes: { name: 'Kubernetes', icon: 'kubernetes' },
  'github-actions': { name: 'GitHub Actions', icon: 'githubactions' },
  'ci-cd': { name: 'CI/CD', icon: null },
  'self-hosting': { name: 'Self-hosting', icon: null },
  jenkins: { name: 'Jenkins', icon: 'jenkins' },
  sonarqube: { name: 'SonarQube', icon: 'sonar' },
  kibana: { name: 'Kibana', icon: 'kibana' },
  linux: { name: 'Linux', icon: 'linux' },
  git: { name: 'Git', icon: 'git' },
  jira: { name: 'Jira', icon: 'jira' },
  mercurial: { name: 'Mercurial', icon: 'mercurial' },
  ollama: { name: 'Ollama', icon: 'ollama' },
  'claude-code': { name: 'Claude Code', icon: 'claude' },
  // Monochrome logo used as a CSS mask so it takes the theme's text colour.
  codex: { name: 'Codex', icon: null, logo: 'tech/codex.png', mask: true },
  junie: { name: 'Junie', icon: null, logo: 'tech/junie.svg' },
  cursor: { name: 'Cursor', icon: 'cursor' },
} as const satisfies Record<string, TechDef>;

export type TechId = keyof typeof TECH;

export function isTechId(x: string): x is TechId {
  return Object.prototype.hasOwnProperty.call(TECH, x);
}

export function techName(id: TechId): string {
  return TECH[id].name;
}

/** Official logo file (src/assets/…) for techs that simple-icons doesn't cover, else null. */
export function techLogoFile(id: TechId): string | null {
  const def: TechDef = TECH[id];
  return def.logo ?? null;
}

/** How much larger than the box a logo file is drawn (1 = same size). */
export function techLogoScale(id: TechId): number {
  const def: TechDef = TECH[id];
  return def.logoScale ?? 1;
}

/** True when the logo file is a monochrome mask that should be tinted with the text colour. */
export function techLogoMask(id: TechId): boolean {
  const def: TechDef = TECH[id];
  return !!def.mask;
}

const bySlug = new Map<string, { path: string; hex: string }>();
for (const icon of Object.values(simpleIcons) as Array<{ slug?: string; path?: string; hex?: string }>) {
  if (icon && icon.slug && icon.path && icon.hex) bySlug.set(icon.slug, { path: icon.path, hex: icon.hex });
}

/** Brand SVG path (24×24 viewBox) and hex colour, or null when no logo exists. */
export function techIcon(id: TechId): { svgPath: string; hex: string } | null {
  const slug = TECH[id].icon;
  if (!slug) return null;
  const icon = bySlug.get(slug);
  return icon ? { svgPath: icon.path, hex: `#${icon.hex}` } : null;
}
