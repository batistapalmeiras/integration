import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import migratedFeatures from '../../migratedFeatures.json';

const listFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listFiles(join(dir, entry.name)) : [join(dir, entry.name)],
  );

describe.each(migratedFeatures)('file layout in features/%s', (feature) => {
  const files = listFiles(join('src/features', feature));

  it('uses .tsx for every source file', () => {
    expect(files.filter((file) => /\.ts$/.test(file) && !file.endsWith('.d.ts'))).toEqual([]);
  });

  it('keeps styles in a styles/ folder, never in a styles file', () => {
    expect(files.filter((file) => /\/styles\.tsx?$/.test(file))).toEqual([]);
  });

  it('only has styles/ folders at a page root or the feature root', () => {
    const nested = files.filter((file) => /\/components\/.*\/styles\//.test(file) || /\/components\/styles\//.test(file));

    expect(nested).toEqual([]);
  });

  it('names every styles/ file after its component or index', () => {
    const stylesFiles = files.filter((file) => file.includes('/styles/'));

    expect(stylesFiles.filter((file) => !/\/styles\/(index|[A-Z]\w*)\.tsx$/.test(file))).toEqual([]);
  });
});

describe.each(migratedFeatures)('model layout in features/%s', (feature) => {
  const dir = join('src/features', feature, 'model');
  const files = existsSync(dir) ? readdirSync(dir) : [];
  const read = (file: string) => readFileSync(join(dir, file), 'utf8');
  const exportsOf = (source: string) => source.match(/^export (?:const|function|async function|interface|type|enum) .*/gm) ?? [];
  const isFunctionConst = (line: string) => /^export const \w+(?:: [^=]+)? = (?:async )?(?:\(|<|\w+ =>)/.test(line);

  it('keeps only interfaces and types in types.tsx', () => {
    const offenders = files.includes('types.tsx')
      ? exportsOf(read('types.tsx')).filter((line) => !/^export (interface|type) /.test(line))
      : [];

    expect(offenders).toEqual([]);
  });

  it('keeps only constants in constants.tsx', () => {
    const offenders = files.includes('constants.tsx')
      ? exportsOf(read('constants.tsx')).filter((line) => !/^export const /.test(line) || isFunctionConst(line))
      : [];

    expect(offenders).toEqual([]);
  });

  it('keeps only enums in enums.tsx', () => {
    const offenders = files.includes('enums.tsx')
      ? exportsOf(read('enums.tsx')).filter((line) => !/^export (const )?enum /.test(line))
      : [];

    expect(offenders).toEqual([]);
  });

  it('keeps types, constants and enums out of the logic files', () => {
    const logicFiles = files.filter((file) => !['types.tsx', 'constants.tsx', 'enums.tsx', 'schemas.tsx'].includes(file));
    const offenders = logicFiles.flatMap((file) =>
      exportsOf(read(file))
        .filter((line) => /^export (interface|type|enum|const enum) /.test(line) || (/^export const /.test(line) && !isFunctionConst(line)))
        .map((line) => `${file}: ${line}`),
    );

    expect(offenders).toEqual([]);
  });
});
