import js from '@eslint/js';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createNodeResolver, importX } from 'eslint-plugin-import-x';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const MIGRATED_FEATURES = JSON.parse(readFileSync('./migratedFeatures.json', 'utf8'));

const featureZones = (feature) => {
  const root = `./src/features/${feature}`;
  const pages = existsSync(`${root}/pages`)
    ? readdirSync(`${root}/pages`, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
    : [];
  const otherFeatures = readdirSync('./src/features', { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== feature)
    .map((entry) => `./src/features/${entry.name}`);

  return [
    ...pages.map((page) => ({
      target: `${root}/pages/${page}`,
      from: `${root}/pages`,
      except: [`./${page}`],
    })),
    { target: [`${root}/pages`, `${root}/components`], from: ['./src/repositories', './src/lib/supabase.ts'] },
    {
      target: `${root}/model`,
      from: [`${root}/hooks`, `${root}/components`, `${root}/pages`, `${root}/services`, './src/repositories', './src/queries'],
    },
    {
      target: ['./src/pages', './src/components', './src/routes', './src/queries', './src/repositories', './src/lib', './src/domain', './src/types', ...otherFeatures],
      from: root,
      except: ['./index.ts', './index.tsx', './pages'],
    },
  ];
};

export default tseslint.config(
  { ignores: ['build', 'dev-dist', 'node_modules', 'src/lib/database.generated.ts'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ['src/**/*.{ts,tsx}', 'tests/**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser } },
    plugins: { 'import-x': importX },
    rules: {
      'import-x/no-duplicates': 'error',
      'import-x/order': [
        'warn',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'ignore',
        },
      ],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: ['interface', 'typeAlias'],
          format: null,
          custom: { regex: '^Props$', match: false },
        },
        {
          selector: ['interface', 'typeAlias'],
          format: null,
          filter: { regex: 'Props$', match: true },
          custom: { regex: '^I[A-Z]\\w*Props$', match: true },
        },
      ],
      'react-hooks/incompatible-library': 'off',
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { 'import-x': importX },
    settings: { 'import-x/resolver-next': [createNodeResolver({ extensions: ['.ts', '.tsx', '.js', '.json'] })] },
    rules: {
      'import-x/no-restricted-paths': ['error', { zones: MIGRATED_FEATURES.flatMap(featureZones) }],
    },
  },
  {
    files: MIGRATED_FEATURES.map((feature) => `src/features/${feature}/**/*.{ts,tsx}`),
    rules: {
      'padding-line-between-statements': [
        'error',
        {
          blankLine: 'always',
          prev: '*',
          next: ['multiline-const', 'multiline-let', 'multiline-expression', 'multiline-block-like'],
        },
        {
          blankLine: 'always',
          prev: ['multiline-const', 'multiline-let', 'multiline-expression', 'multiline-block-like'],
          next: '*',
        },
      ],
    },
  },
  {
    files: ['tests/**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.node, ...globals.vitest } },
  },
);
