import type { SkillGroups } from './types';

export const skills: SkillGroups = {
  // Periods of *active* use. Java/Spring: 2017–2021 (Java & fullstack dev) and again from 2026 (PSS).
  // TODO(michal): confirm Angular/TypeScript start year (estimated from the CV)
  core: [
    { tech: 'angular', periods: [{ from: 2019, to: 'present' }] },
    { tech: 'typescript', periods: [{ from: 2019, to: 'present' }] },
    { tech: 'java', periods: [{ from: 2017, to: 2021 }, { from: 2026, to: 'present' }] },
    { tech: 'spring-boot', periods: [{ from: 2017, to: 2021 }, { from: 2026, to: 'present' }] },
  ],
  also: [
    { id: 'ui', title: { en: 'UI & styling', sk: 'Používateľské rozhranie a štýlovanie' }, tech: ['html', 'css', 'javascript', 'tailwind', 'bootstrap', 'jquery', 'figma'] },
    { id: 'backend', title: { en: 'Backend', sk: 'Backend' }, tech: ['spring-security', 'hibernate', 'quarkus', 'openapi', 'graphql', 'keycloak', 'thymeleaf', 'freemarker'] },
    { id: 'data', title: { en: 'Data & messaging', sk: 'Dáta a messaging' }, tech: ['postgresql', 'mongodb', 'mariadb', 'kafka', 'rabbitmq'] },
    { id: 'testing', title: { en: 'Testing & documentation', sk: 'Testovanie a dokumentácia' }, tech: ['junit', 'mockito', 'cypress', 'storybook'] },
    { id: 'tools', title: { en: 'Tools & infrastructure', sk: 'Nástroje a infraštruktúra' }, tech: ['nx', 'npm', 'maven', 'docker', 'git', 'jenkins', 'sonarqube'] },
    { id: 'other', title: { en: 'Other frameworks', sk: 'Ďalšie frameworky' }, tech: ['angularjs', 'react', 'redux', 'astro'] },
  ],
  learning: ['github-actions', 'ci-cd', 'kubernetes', 'self-hosting'],
};
