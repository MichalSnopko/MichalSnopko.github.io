import type { SkillGroups } from './types';

export const skills: SkillGroups = {
  // Periods of *active* use. Java/Spring: 2017–2021 (Java & fullstack dev) and again from 2026 (PSS).
  core: [
    { tech: 'angular', periods: [{ from: 2018, to: 'present' }] },
    { tech: 'typescript', periods: [{ from: 2018, to: 'present' }] },
    { tech: 'java', periods: [{ from: 2017, to: 2021 }, { from: 2026, to: 'present' }] },
    { tech: 'spring-boot', periods: [{ from: 2017, to: 2021 }, { from: 2026, to: 'present' }] },
  ],
  also: [
    // Row 1 on desktop: three long groups; row 2: two short groups at half width each (see TechStack.astro).
    { id: 'frontend', title: { en: 'Frontend', sk: 'Frontend' }, tech: ['html', 'css', 'javascript', 'tailwind', 'bootstrap', 'jquery', 'figma', 'angularjs', 'react', 'redux', 'astro'] },
    { id: 'backend', title: { en: 'Backend', sk: 'Backend' }, tech: ['spring-security', 'hibernate', 'quarkus', 'rest-api', 'openapi', 'soap', 'graphql', 'mapstruct', 'keycloak', 'oauth2', 'thymeleaf', 'freemarker'] },
    { id: 'tools', title: { en: 'Tools & infrastructure', sk: 'Nástroje a infraštruktúra' }, tech: ['nx', 'npm', 'pnpm', 'maven', 'docker', 'kubernetes', 'git', 'jira', 'jenkins', 'sonarqube', 'kibana', 'linux'] },
    { id: 'data', title: { en: 'Data & messaging', sk: 'Dáta a messaging' }, tech: ['postgresql', 'mongodb', 'mariadb', 'kafka', 'rabbitmq'] },
    { id: 'testing', title: { en: 'Testing & documentation', sk: 'Testovanie a dokumentácia' }, tech: ['junit', 'mockito', 'cypress', 'storybook'] },
  ],
  learning: ['github-actions', 'ci-cd', 'self-hosting', 'ollama'],
};
