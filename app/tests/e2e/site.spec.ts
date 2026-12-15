import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

type Entry = { file: string; bytes: number; sha256: string };
const manifest = JSON.parse(readFileSync('src/data/downloads.generated.json', 'utf8')) as Record<string, Entry>;

test('all six downloads return the right file, size and SHA-256, and the dialog shows the hash', async ({ page }) => {
  await page.goto('./');
  const links = page.locator('article a[download]');
  await expect(links).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    const link = links.nth(i);
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    const path = await download.path();
    const data = readFileSync(path);
    const entry = manifest[download.suggestedFilename()];
    expect(entry, download.suggestedFilename()).toBeDefined();
    expect(data.length).toBe(entry?.bytes);
    expect(createHash('sha256').update(data).digest('hex')).toBe(entry?.sha256);
    await expect(page.getByRole('dialog')).toContainText(entry?.sha256 ?? 'missing');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(link).toBeFocused();
  }
});

test('dialog traps focus', async ({ page }) => {
  await page.goto('./');
  await page.locator('article a[download]').first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]'))).toBe(true);
  }
});

test('selector, tabs and accordion work by keyboard', async ({ page }) => {
  await page.goto('./');
  const first = page.locator('[aria-labelledby=goal-label] button').first();
  await first.scrollIntoViewIfNeeded();
  await first.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Space');
  const count = (state: string) =>
    page.evaluate((s) => [...document.querySelectorAll('article')].filter((a) => a.dataset.state === s).length, state);
  await expect.poll(() => count('picked')).toBe(1);
  await expect.poll(() => count('dimmed')).toBe(2);

  const tabs = page.getByRole('tab');
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');

  const question = page.getByRole('button', { name: /Do I need Docker/ }).first();
  await question.scrollIntoViewIfNeeded();
  await question.focus();
  await page.keyboard.press('Enter');
  await expect(question).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Space');
  await expect(question).toHaveAttribute('aria-expanded', 'false');
});

test('theme persists after reload and is set before the script runs', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('radio', { name: 'Dark' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  // With the app bundle blocked, only the inline head script can have set the theme.
  const blocked = await page.context().newPage();
  await blocked.route('**/assets/*.js', (route) => route.abort());
  await blocked.goto('./');
  await expect(blocked.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('no pinning, no heading sweep, hero shows its final state', async ({ page }) => {
    await page.goto('./');
    await page.locator('#requirements').scrollIntoViewIfNeeded();
    await expect(page.locator('.pin-spacer')).toHaveCount(0);
    await expect(page.locator('.heading-mark.is-swept')).toHaveCount(0);
    await expect(page.locator('.passage.lit')).toHaveCount(2);
  });
});

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });
  test('plain page keeps all six downloads and the author links', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('a[download]')).toHaveCount(6);
    await expect(page.locator('a[href*="linkedin.com/in/"]')).toHaveCount(1);
  });
});

test('script failure falls back to plain downloads', async ({ page }) => {
  await page.route('**/assets/*.js', (route) => route.abort());
  await page.goto('./');
  await expect(page.locator('a[download]')).toHaveCount(6, { timeout: 8000 });
});

test('no horizontal scroll at 320, 375, 768, 1280 and 1920', async ({ page }) => {
  for (const width of [320, 375, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${width}px`).toBe(0);
  }
});

test('footer links are external, safe and the page has share tags', async ({ page }) => {
  await page.goto('./');
  const links = page.locator('footer a');
  await expect(links).toHaveCount(3);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link).toHaveAttribute('rel', /noreferrer/);
  }
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    /^Three assistants that answer with sources/,
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveCount(1);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', /favicon\.svg$/);
});

test('everything loads under the site base path with no 404', async ({ page }) => {
  const bad: string[] = [];
  page.on('response', (r) => {
    if (r.status() >= 400 && !r.url().includes('/_vercel/')) bad.push(`${r.status()} ${r.url()}`);
  });
  page.on('console', (m) => {
    if (m.type() === 'error' && !m.location().url.includes('/_vercel/')) bad.push(`console: ${m.text()}`);
  });
  await page.goto('./');
  await page.waitForLoadState('networkidle');
  const urls = await page.evaluate(() =>
    [...document.querySelectorAll('link[href], script[src]')].map(
      (e) => (e as HTMLLinkElement).href || (e as HTMLScriptElement).src,
    ),
  );
  expect(urls.some((u) => u.endsWith('favicon.svg'))).toBe(true);
  // /_vercel/insights/script.js only exists on Vercel, so it is skipped here
  for (const u of urls.filter((x) => !x.includes('/_vercel/')))
    expect((await page.request.get(u)).status(), u).toBe(200);
  const zips = await page.locator('a[download]').evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).href));
  expect(zips).toHaveLength(6);
  for (const u of zips) expect((await page.request.get(u)).status(), u).toBe(200);
  const fonts = await page.evaluate(() =>
    performance
      .getEntriesByType('resource')
      .map((r) => r.name)
      .filter((n) => n.endsWith('.woff2')),
  );
  expect(fonts.length).toBeGreaterThan(0);
  expect(bad).toEqual([]);
});

test('facts strip, comparison table and FAQ deep links', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#facts-title ~ dl > div')).toHaveCount(4);

  const compare = page.locator('details.compare');
  await compare.locator('summary').click();
  await expect(compare).toHaveAttribute('open', '');

  const items = page.locator('#questions [data-state]').filter({ has: page.getByRole('button') });
  await page.getByRole('button', { name: 'Expand all' }).click();
  await expect(page.getByRole('button', { name: 'Collapse all' })).toBeVisible();
  await expect(page.locator('#questions button[aria-expanded="true"]')).toHaveCount(7);
  await page.getByRole('button', { name: 'Collapse all' }).click();
  await expect(page.locator('#questions button[aria-expanded="true"]')).toHaveCount(0);
  expect(await items.count()).toBeGreaterThan(0);

  await page.goto('./#faq-docker');
  await expect(page.locator('#faq-docker button')).toHaveAttribute('aria-expanded', 'true');

  await page.goto('./');
  await page.locator('#requirements a[href="#faq-docker"]:visible').first().click();
  await expect(page.locator('#faq-docker button')).toHaveAttribute('aria-expanded', 'true');
});

test('the download dialog offers a check command with the real file name', async ({ page }) => {
  await page.goto('./');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('article a[download]').first().click(),
  ]);
  const file = download.suggestedFilename();
  await expect(page.getByRole('dialog')).toContainText(/shasum -a 256 |certutil -hashfile /);
  await expect(page.getByRole('dialog').locator('code', { hasText: /^(shasum|certutil)/ })).toContainText(file);
});
