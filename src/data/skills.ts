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
    'rxjs', 'ngrx', 'signals', 'react', 'redux', 'html', 'css', 'tailwind', 'bootstrap',
    'storybook', 'cypress', 'nx', 'figma', 'openapi', 'spring-security', 'hibernate', 'quarkus',
    'postgresql', 'mongodb', 'mariadb', 'kafka', 'keycloak', 'graphql', 'docker', 'git', 'jenkins', 'sonarqube',
  ],
  learning: ['github-actions', 'ci-cd', 'kubernetes', 'self-hosting'],
};
