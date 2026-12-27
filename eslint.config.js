// ESLint: the recommended rule sets of ESLint, typescript-eslint, eslint-plugin-svelte and
// eslint-plugin-astro. Types are checked by `npm run check` (astro check, svelte-check), so
// the rules here are the ones that need no type information.
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import ts from 'typescript-eslint';
import svelteConfig from './svelte.config.js';

export default defineConfig(
  // Build output, Astro's generated types, the generated database types and the notebook page.
  globalIgnores(['dist/', '.astro/', 'src/lib/generated/', 'docs/', 'supabase/.temp/', 'supabase/.branches/']),
  js.configs.recommended,
  ts.configs.recommended,
  svelte.configs.recommended,
  astro.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
  {
    rules: {
      // A leading underscore marks a name that is taken apart or received and left unused on purpose.
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts'],
    languageOptions: {
      parserOptions: { parser: ts.parser, svelteConfig },
    },
  },
  {
    // The smoke tests and this file run in Node.
    files: ['scripts/**', '*.config.js', '*.config.mjs'],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    // The Edge Function runs in Deno.
    files: ['supabase/functions/**'],
    languageOptions: { globals: { Deno: 'readonly' } },
  },
);
