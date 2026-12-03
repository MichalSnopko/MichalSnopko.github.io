import type { SkillGroups } from './types';

export const skills: SkillGroups = {
  // TODO(michal): confirm the start years (estimated from the CV)
  core: [
    { tech: 'angular', since: 2019 },
    { tech: 'typescript', since: 2019 },
    { tech: 'java', since: 2017 },
    { tech: 'spring-boot', since: 2017 },
  ],
  also: [
    'rxjs', 'ngrx', 'signals', 'react', 'redux', 'html', 'css', 'tailwind', 'bootstrap',
    'storybook', 'cypress', 'nx', 'figma', 'openapi', 'spring-security', 'hibernate', 'quarkus',
    'postgresql', 'mongodb', 'mariadb', 'kafka', 'keycloak', 'graphql', 'docker', 'git', 'jenkins', 'sonarqube',
  ],
  learning: ['github-actions', 'ci-cd', 'kubernetes', 'self-hosting'],
};
