// Structure rule: screens, layouts and pages never call the Supabase client. Only the
// modules in src/lib do, so a renamed table or function is fixed in one place.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const KOREN = join(import.meta.dirname, '..');

function fajlovi(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true, recursive: true })
    .filter((f) => f.isFile() && /\.(svelte|astro)$/.test(f.name))
    .map((f) => join(f.parentPath, f.name));
}

describe('struktura', () => {
  it('ekrani, rasporedi i stranice ne zovu Supabase klijent', () => {
    const prekrsaji = ['components', 'layouts', 'pages']
      .flatMap((folder) => fajlovi(join(KOREN, folder)))
      .filter((putanja) => /\bsupabase\(\)|@supabase\/supabase-js/.test(readFileSync(putanja, 'utf8')))
      .map((putanja) => putanja.slice(KOREN.length + 1));
    expect(prekrsaji).toEqual([]);
  });
});
