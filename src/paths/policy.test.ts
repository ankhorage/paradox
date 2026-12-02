import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, expect, test } from 'bun:test';

import type { ParadoxConfig } from '../types/config.js';
import {
  findParadoxConfigFile,
  loadParadoxConfig,
  resolveOutputRoot,
} from './policy.js';

const temporaryDirectories: string[] = [];

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((directory) => rm(directory, { force: true, recursive: true })),
  );
});

test('discovers and validates a JSON config with the complete supported shape', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.json');
  const config: ParadoxConfig = {
    $schema: 'https://unpkg.com/@ankhorage/paradox@latest/schema/paradox.config.schema.json',
    mode: 'write',
    collaborators: false,
    donation: { account: 'ankhorage' },
    docs: {
      title: 'Product docs',
      description: 'Product documentation',
      productSource: 'product-docs',
    },
    package: { root: '.', entrypoints: ['src/index.ts'] },
    output: { dir: 'docs' },
  };

  await writeFile(configPath, JSON.stringify(config));

  expect(await findParadoxConfigFile(target)).toBe(configPath);
  expect(await loadParadoxConfig(configPath)).toEqual(config);
});

test('reports strict JSON syntax errors with the config path', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.json');
  await writeFile(configPath, '{');

  await expect(loadParadoxConfig(configPath)).rejects.toThrow(
    'Invalid JSON in Paradox config "' + configPath + '"',
  );
});

test('rejects unknown root properties', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.json');
  await writeFile(configPath, JSON.stringify({ unknown: true }));

  await expect(loadParadoxConfig(configPath)).rejects.toThrow(configPath + '.unknown');
});

test('rejects unknown nested properties', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.json');
  await writeFile(configPath, JSON.stringify({ docs: { unknown: true } }));

  await expect(loadParadoxConfig(configPath)).rejects.toThrow(configPath + '.docs.unknown');
});

test('rejects values that do not match the config type', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.json');
  await writeFile(configPath, JSON.stringify({ output: { dir: 42 } }));

  await expect(loadParadoxConfig(configPath)).rejects.toThrow(configPath + '.output.dir');
});

test('rejects multiple config files in one directory', async () => {
  const target = await createTarget();
  await writeFile(join(target, 'paradox.config.json'), '{}');
  await writeFile(join(target, 'paradox.config.ts'), 'export default {};');

  await expect(findParadoxConfigFile(target)).rejects.toThrow('Multiple Paradox config files');
});

test('preserves existing TypeScript config loading', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.ts');
  await writeFile(configPath, "export default { mode: 'safe', output: { dir: 'docs' } };");

  expect(await loadParadoxConfig(configPath)).toEqual({
    mode: 'safe',
    output: { dir: 'docs' },
  });
});

test('preserves the existing default output directory when it is not configured', async () => {
  const target = await createTarget();

  expect(resolveOutputRoot({}, target)).toEqual({
    outputDir: 'paradox',
    outputRoot: join(target, 'paradox'),
  });
});

async function createTarget(): Promise<string> {
  const target = await mkdtemp(join(tmpdir(), 'paradox-config-'));
  temporaryDirectories.push(target);
  return target;
}
