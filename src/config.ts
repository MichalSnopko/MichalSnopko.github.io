/**
 * Single source of site-wide settings.
 * Real personal contact data must NOT be written here by agents — Michal fills it in.
 */
export const SITE = {
  /** Absolute site URL, no trailing slash. TODO(michal): set to https://<username>.github.io or custom domain. */
  url: 'https://username.github.io',
  links: {
    github: 'https://github.com/username', // TODO(michal)
    linkedin: 'https://www.linkedin.com/in/username', // TODO(michal)
    medium: '', // TODO(michal): set when the Medium profile exists
  },
  email: 'hello@example.com', // TODO(michal)
} as const;

/** Public GitHub repo URL built from the profile link, so the username lives in one place. */
export const githubRepo = (repo: string) => `${SITE.links.github}/${repo}`;
