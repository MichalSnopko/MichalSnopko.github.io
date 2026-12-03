import { expect, test } from 'vitest';
import { assetImage } from '../../src/lib/images';

test('resolves an image from src/assets', () => {
  expect(assetImage('hobbies/running-placeholder.svg')).toBeTruthy();
});

test('missing image fails loudly at build time', () => {
  expect(() => assetImage('projects/does-not-exist.png')).toThrow(/not found/);
});
