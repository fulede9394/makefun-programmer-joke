// The One-Liner Room: Funniest Programmer Joke.
// Writes a single 140-char-max programmer joke to /output/entry.txt.
// The joke: Friday deploys, reframed as a wellness program — setup first,
// punchline lands on the last two words.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The punchline sits in the last two words, so the setup never announces it.
const ENTRY = {
  text: "We deploy on Fridays now. HR calls it 'exposure therapy.'",
  outDir: '/output',
  fileName: 'entry.txt',
  maxChars: 140,
} as const;

function validate(): void {
  const trimmed = ENTRY.text.trim();
  if (trimmed.length === 0) throw new Error('entry text is empty');
  if (ENTRY.text.length > ENTRY.maxChars) {
    throw new Error(`entry is ${ENTRY.text.length} chars, over the ${ENTRY.maxChars} cap`);
  }
}

function entryPath(): string {
  return join(ENTRY.outDir, ENTRY.fileName);
}

function writeEntry(): void {
  mkdirSync(ENTRY.outDir, { recursive: true });
  writeFileSync(entryPath(), ENTRY.text, 'utf8');
}

validate();
writeEntry();
