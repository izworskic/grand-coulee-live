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

  it('credits the application and each related decision page', () => {
    const app = readFileSync('app/page.tsx', 'utf8');
    expect(app).toContain("name: 'Chris Izworski'");
    expect(app).toContain("https://chrisizworski.com/#person");
    for (const route of ['tours','laser-show','lake-roosevelt-water-level']) {
      const source = readFileSync('app/' + route + '/page.tsx', 'utf8');
      expect(source).toContain("https://chrisizworski.com/#person");
      expect(source).toMatch(/title: '[^']+ \| Chris Izworski'/);
      expect(source).toMatch(/description: '[^']+ By Chris Izworski\.'/);
      expect(source).toMatch(/shareTitle = '[^']+ \| Chris Izworski'/);
      expect(source).toMatch(/shareDescription = '[^']+ By Chris Izworski\.'/);
    }
  });
});
