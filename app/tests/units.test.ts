// @vitest-environment node
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readZips, SLUGS, SYSTEMS } from '../scripts/manifest';
import { download, projects } from '../src/data/projects';
import { detectOS } from '../src/hooks/useOS';
import { formatSize } from '../src/lib/format';

describe('detectOS', () => {
  it.each([
    ['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 0, 'macos'],
    ['Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 0, 'windows'],
    ['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5, 'unknown'],
    ['Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)', 5, 'unknown'],
    ['Mozilla/5.0 (X11; Linux x86_64)', 0, 'unknown'],
    ['something else', 0, 'unknown'],
  ])('%s (%i touch points) is %s', (userAgent, maxTouchPoints, expected) => {
    expect(detectOS({ userAgent, maxTouchPoints })).toBe(expected);
  });
});

it('formats sizes', () => {
  expect(formatSize(59_334)).toBe('59 KB');
  expect(formatSize(3_676_580)).toBe('3.7 MB');
});

it('fails when a zip is missing or empty', () => {
  const dir = mkdtempSync(join(tmpdir(), 'zips-'));
  expect(() => readZips(dir)).toThrow('Missing');
  for (const s of SLUGS) for (const os of SYSTEMS) writeFileSync(join(dir, `${s}-${os}.zip`), 'x');
  expect(readZips(dir)).toHaveLength(6);
  writeFileSync(join(dir, `${SLUGS[0]}-macos.zip`), '');
  expect(() => readZips(dir)).toThrow('Empty');
});

it('describes three projects whose downloads match the manifest', () => {
  expect(projects.map((p) => p.number)).toEqual(['01', '02', '03']);
  for (const p of projects) expect(SLUGS.some((s) => download(p, 'macos') === `${s}-macos.zip`)).toBe(true);
});

describe('facts and comparison', () => {
  it('only state counts that the project copy supports', async () => {
    const { apiKeys, compare, facts, questions } = await import('../src/data/content');
    expect(facts[0]?.n).toBe(String(projects.length));
    const types = projects[0]?.capabilities[0]?.replace(/^Reads | files$/g, '').split(/, | and /);
    expect(String(types?.length)).toBe(facts[1]?.n);
    expect(projects[1]?.capabilities.some((c) => c.includes(`${facts[2]?.n} papers`))).toBe(true);
    expect(String(apiKeys.providers.length)).toBe(facts[3]?.n);
    for (const r of compare) expect(r.cells).toHaveLength(projects.length);
    const ids = questions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain('docker');
  });
});
