import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, expect, test } from 'bun:test';

import type { ParadoxConfig } from '../types/config.js';
import { findParadoxConfigFile, loadParadoxConfig, resolveOutputRoot } from './policy.js';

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

  await expectRejectedWithAsync(
    loadParadoxConfig(configPath),
    'Invalid JSON in Paradox config "' + configPath + '"',
  );
});

test('rejects unknown root properties', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.json');
  await writeFile(configPath, JSON.stringify({ unknown: true }));

  await expectRejectedWithAsync(loadParadoxConfig(configPath), configPath + '.unknown');
});

test('rejects unknown nested properties', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.json');
  await writeFile(configPath, JSON.stringify({ docs: { unknown: true } }));

  await expectRejectedWithAsync(loadParadoxConfig(configPath), configPath + '.docs.unknown');
});

test('rejects values that do not match the config type', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.json');
  await writeFile(configPath, JSON.stringify({ output: { dir: 42 } }));

  await expectRejectedWithAsync(loadParadoxConfig(configPath), configPath + '.output.dir');
});

test('rejects non-string package entrypoints', async () => {
  const target = await createTarget();
  const configPath = join(target, 'paradox.config.json');
  await writeFile(configPath, JSON.stringify({ package: { entrypoints: ['src/index.ts', 42] } }));

  await expectRejectedWithAsync(loadParadoxConfig(configPath), configPath + '.package.entrypoints');
});

test('rejects multiple config files in one directory', async () => {
  const target = await createTarget();
  await writeFile(join(target, 'paradox.config.json'), '{}');
  await writeFile(join(target, 'paradox.config.ts'), 'export default {};');

  await expectRejectedWithAsync(findParadoxConfigFile(target), 'Multiple Paradox config files');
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

/*** Asserts that an asynchronous operation rejects with a message containing the expected text. */
async function expectRejectedWithAsync(
  operation: Promise<unknown>,
  expectedMessage: string,
): Promise<void> {
  const rejection = await operation.then(
    () => null,
    (error: unknown) => error,
  );
  expect(rejection).toBeInstanceOf(Error);
  if (!(rejection instanceof Error)) throw new Error('Expected the operation to reject.');
  expect(rejection.message).toContain(expectedMessage);
}

async function createTarget(): Promise<string> {
  const target = await mkdtemp(join(tmpdir(), 'paradox-config-'));
  temporaryDirectories.push(target);
  return target;
}
