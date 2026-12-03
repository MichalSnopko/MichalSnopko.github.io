import { expect, test } from 'vitest';
import { displayHandle, socialLinks } from '../../src/lib/social';

test('displayHandle shows a short, readable address', () => {
  expect(displayHandle('mailto:hello@example.com')).toBe('hello@example.com');
  expect(displayHandle('https://www.linkedin.com/in/username')).toBe('linkedin.com/in/username');
  expect(displayHandle('https://github.com/username/')).toBe('github.com/username');
});

test('socialLinks omits empty links and can drop the e-mail', () => {
  const names = (o?: { email?: boolean }) => socialLinks(o).map((l) => l.name);
  expect(names()).toEqual(['GitHub', 'LinkedIn', 'E-mail']); // Medium is empty for now
  expect(names({ email: false })).toEqual(['GitHub', 'LinkedIn']);
});
