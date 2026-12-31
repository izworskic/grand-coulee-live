import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('page title', () => {
  it('names the maker after the written title', () => {
    const layout = readFileSync('app/layout.tsx', 'utf8');
    expect(layout).toMatch(/\n  title: 'Grand Coulee Dam Today \| Tours, Laser Show & Conditions \| Chris Izworski',\n/);
    // The Open Graph and Twitter titles also carry the byline.
    expect(layout).toMatch(/openGraph: \{\n    title: 'Grand Coulee Dam Today \| Tours, Laser Show & Conditions \| Chris Izworski',/);
    expect(layout).toContain("title: 'Grand Coulee Dam Today | Chris Izworski'");
  });
});
