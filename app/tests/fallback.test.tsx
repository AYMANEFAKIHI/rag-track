import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { ErrorBoundary } from '../src/components/ErrorBoundary';
import { PlainDownloads } from '../src/components/PlainDownloads';

function Broken(): never {
  throw new Error('boom');
}

test('a render failure still offers the six zips', () => {
  const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
  render(
    <ErrorBoundary fallback={<PlainDownloads />}>
      <Broken />
    </ErrorBoundary>,
  );
  const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
  expect(hrefs).toHaveLength(6);
  expect(hrefs.every((h) => h?.endsWith('.zip'))).toBe(true);
  quiet.mockRestore();
});
