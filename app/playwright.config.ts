import { defineConfig } from '@playwright/test';

// CHROME_PATH lets you point at an installed Chrome or Chromium when Playwright's own browser is not downloaded.
const base = process.env.VITE_BASE ?? '/';
const root = `http://localhost:4173${base}`;

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: root,
    launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  },
  webServer: {
    command: 'npm run build && npx vite preview --port 4173 --strictPort',
    url: root,
    reuseExistingServer: true,
    timeout: 180_000,
  },
});
