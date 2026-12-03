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
    { id: 'angular', title: { en: 'Angular', sk: 'Angular' }, tech: ['rxjs', 'ngrx', 'signals'] },
    { id: 'ui', title: { en: 'UI & styling', sk: 'UI a štýly' }, tech: ['html', 'css', 'javascript', 'tailwind', 'bootstrap', 'jquery', 'figma'] },
    { id: 'testing', title: { en: 'Testing & docs', sk: 'Testovanie a dokumentácia' }, tech: ['cypress', 'storybook'] },
    { id: 'backend', title: { en: 'Backend', sk: 'Backend' }, tech: ['spring-security', 'hibernate', 'quarkus', 'openapi', 'graphql', 'keycloak', 'thymeleaf', 'freemarker'] },
    { id: 'data', title: { en: 'Data & messaging', sk: 'Dáta a messaging' }, tech: ['postgresql', 'mongodb', 'mariadb', 'kafka', 'rabbitmq'] },
    { id: 'tools', title: { en: 'Tools & infrastructure', sk: 'Nástroje a infraštruktúra' }, tech: ['nx', 'docker', 'git', 'jenkins', 'sonarqube'] },
    { id: 'other', title: { en: 'Other frameworks', sk: 'Ďalšie frameworky' }, tech: ['angularjs', 'react', 'redux', 'astro'] },
  ],
  learning: ['github-actions', 'ci-cd', 'kubernetes', 'self-hosting'],
};
