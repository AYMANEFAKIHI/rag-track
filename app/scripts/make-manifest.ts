import { fileURLToPath } from 'node:url';
import { writeManifest } from './manifest';

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));
const entries = writeManifest(
  at('../../downloads'),
  at('../public/downloads'),
  at('../src/data/downloads.generated.json'),
);
for (const e of entries) console.log(`${e.file}  ${e.bytes} B  ${e.sha256}`);
