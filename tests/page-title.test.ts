import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('page title', () => {
  it('names the maker after the written title', () => {
    const layout = readFileSync('app/layout.tsx', 'utf8');
    expect(layout).toMatch(/\n  title: 'Grand Coulee Dam Today \| Tours, Laser Show & Conditions \| Chris Izworski',\n/);
    // The social title stays as written.
    expect(layout).toMatch(/openGraph: \{\n    title: 'Grand Coulee Dam Today \| Tours, Laser Show & Conditions',/);
  });
});
