import { cpSync, mkdirSync, writeFileSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// Aetherium's complete offline cabinet is the artifact; no compilation or network is needed.
const source = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const captures = readdirSync(join(source, 'screenshots')).filter(name => !name.startsWith('.'));
if (captures.length !== 4 || captures.some(name => statSync(join(source, 'screenshots', name)).size >= 245 * 1024)) {
  throw new Error('Package requires four original browser captures, each smaller than 245 KiB.');
}
mkdirSync(destination, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(source, folder), join(destination, folder), { recursive: true });
}
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 250879 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
const dossierPath = join(destination, 'dossier.json');
writeFileSync(dossierPath, dossier);
if (statSync(dossierPath).size > 1572864) {
  throw new Error('The Observatory dossier exceeds the official 1.5 MiB limit.');
}
