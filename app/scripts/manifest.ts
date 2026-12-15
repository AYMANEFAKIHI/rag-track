import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SLUGS = ['rag-1-knowledge-assistant', 'rag-2-research-papers', 'rag-3-agentic'] as const;
export const SYSTEMS = ['macos', 'windows'] as const;

export interface Entry {
  file: string;
  bytes: number;
  sha256: string;
}

/** Reads the six real zips. Throws if one is missing or empty. */
export function readZips(dir: string): Entry[] {
  return SLUGS.flatMap((slug) =>
    SYSTEMS.map((system) => {
      const file = `${slug}-${system}.zip`;
      const path = join(dir, file);
      if (!existsSync(path)) throw new Error(`Missing download: ${path}`);
      const data = readFileSync(path);
      if (data.length === 0) throw new Error(`Empty download: ${path}`);
      return { file, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') };
    }),
  );
}

export function writeManifest(source: string, publicDir: string, output: string) {
  const entries = readZips(source);
  mkdirSync(publicDir, { recursive: true });
  for (const e of entries) copyFileSync(join(source, e.file), join(publicDir, e.file));
  writeFileSync(output, JSON.stringify(Object.fromEntries(entries.map((e) => [e.file, e])), null, 2) + '\n');
  return entries;
}
