import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import migratedFeatures from '../../migratedFeatures.json';

const HOOK_FILE = /^use[A-Z]\w*\.tsx?$/;
const FORBIDDEN_SUFFIXES = ['Controller', 'Page'];

const hookFiles = (feature: string) => {
  const dir = join('src/features', feature, 'hooks');
  return existsSync(dir) ? readdirSync(dir).map((file) => ({ file, source: readFileSync(join(dir, file), 'utf8') })) : [];
};

describe.each(migratedFeatures)('hook naming in features/%s', (feature) => {
  const files = hookFiles(feature);
  const featurePrefix = `use${feature[0].toUpperCase()}${feature.slice(1)}`;

  it('uses one file per hook, named after the exported hook', () => {
    for (const { file, source } of files) {
      const name = file.replace(/\.tsx?$/, '');

      expect(file, file).toMatch(HOOK_FILE);
      expect(source, file).toMatch(new RegExp(`export (function|const) ${name}\\b`));
    }
  });

  it('does not repeat the feature name in the hook name', () => {
    const repeated = files.filter(({ file }) => file.startsWith(featurePrefix)).map(({ file }) => file);

    expect(repeated).toEqual([]);
  });

  it('does not use wrapper suffixes', () => {
    const wrappers = files
      .filter(({ file }) => FORBIDDEN_SUFFIXES.some((suffix) => file.replace(/\.tsx?$/, '').endsWith(suffix)))
      .map(({ file }) => file);

    expect(wrappers).toEqual([]);
  });
});
