import { access, readFile } from 'node:fs/promises';
import { dirname, isAbsolute, join, normalize, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

import { isRecord } from '@ankhorage/utility/object';
import { toPortablePath } from '@ankhorage/utility/node/path';

import type { ParadoxConfig } from '../types/config.js';

const CONFIG_FILENAMES = [
  'paradox.config.json',
  'paradox.config.ts',
  'paradox.config.js',
  'paradox.config.mjs',
  'paradox.config.cjs',
] as const;

/***
 * Searches upward from a start directory until it finds one supported Paradox config file.
 */
export async function findParadoxConfigFile(startDir: string): Promise<string | null> {
  const current = resolve(startDir);
  const configFile = await findConfigInDirectoryAsync(current);
  if (configFile !== null) return configFile;

  const parent = dirname(current);
  return parent === current ? null : await findParadoxConfigFile(parent);
}

/***
 * Finds the single supported config file in one directory and rejects ambiguous configuration.
 */
async function findConfigInDirectoryAsync(directory: string): Promise<string | null> {
  const matches = (
    await Promise.all(
      CONFIG_FILENAMES.map(async (filename) => {
        const candidate = join(directory, filename);
        return (await pathExists(candidate)) ? candidate : null;
      }),
    )
  ).filter((candidate): candidate is string => candidate !== null);

  if (matches.length > 1) {
    throw new Error(
      'Multiple Paradox config files found in "' +
        directory +
        '": ' +
        matches.join(', ') +
        '. Keep exactly one config file.',
    );
  }

  return matches[0] ?? null;
}

/***
 * Loads a JSON config with validation or a module config through its existing default export.
 */
export async function loadParadoxConfig(configFilePath: string): Promise<ParadoxConfig> {
  if (configFilePath.endsWith('.json')) {
    const parsed = parseJsonConfiguration(await readFile(configFilePath, 'utf8'), configFilePath);
    assertValidJsonParadoxConfig(parsed, configFilePath);
    return parsed;
  }

  const url = pathToFileURL(configFilePath).href;
  const mod = (await import(url)) as { default?: ParadoxConfig };
  return mod.default ?? {};
}

/***
 * Parses strict JSON and includes the config path in syntax errors.
 */
function parseJsonConfiguration(contents: string, configFilePath: string): unknown {
  try {
    return JSON.parse(contents) as unknown;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error('Invalid JSON in Paradox config "' + configFilePath + '": ' + message);
  }
}

/***
 * Validates every supported JSON config field and rejects unknown properties.
 */
function assertValidJsonParadoxConfig(
  value: unknown,
  configFilePath: string,
): asserts value is ParadoxConfig {
  assertConfigRecord(
    value,
    ['$schema', 'mode', 'collaborators', 'donation', 'docs', 'package', 'output'],
    configFilePath,
  );
  assertOptionalString(value, '$schema', configFilePath);

  if (value.mode !== undefined && value.mode !== 'safe' && value.mode !== 'write') {
    throw new Error(
      'Invalid Paradox config "' +
        configFilePath +
        '.mode": expected "safe" or "write".',
    );
  }
  if (value.collaborators !== undefined && typeof value.collaborators !== 'boolean') {
    throw new Error(
      'Invalid Paradox config "' + configFilePath + '.collaborators": expected a boolean.',
    );
  }

  const donation = value.donation;
  if (donation !== undefined && donation !== false) {
    assertConfigRecord(donation, ['account'], configFilePath + '.donation');
    if (typeof donation.account !== 'string') {
      throw new Error(
        'Invalid Paradox config "' + configFilePath + '.donation.account": expected a string.',
      );
    }
  }

  const docs = value.docs;
  if (docs !== undefined) {
    assertConfigRecord(docs, ['title', 'description', 'productSource'], configFilePath + '.docs');
    assertOptionalString(docs, 'title', configFilePath + '.docs');
    assertOptionalString(docs, 'description', configFilePath + '.docs');
    assertOptionalString(docs, 'productSource', configFilePath + '.docs');
  }

  const packageConfig = value.package;
  if (packageConfig !== undefined) {
    assertConfigRecord(packageConfig, ['root', 'entrypoints'], configFilePath + '.package');
    assertOptionalString(packageConfig, 'root', configFilePath + '.package');
    assertOptionalStringArray(packageConfig, 'entrypoints', configFilePath + '.package');
  }

  const output = value.output;
  if (output !== undefined) {
    assertConfigRecord(output, ['dir'], configFilePath + '.output');
    assertOptionalString(output, 'dir', configFilePath + '.output');
  }
}

/***
 * Narrows a config object and reports unsupported properties at their exact path.
 */
function assertConfigRecord(
  value: unknown,
  allowedKeys: readonly string[],
  configPath: string,
): asserts value is Record<string, unknown> {
  if (!isRecord(value)) {
    throw new Error('Invalid Paradox config "' + configPath + '": expected an object.');
  }

  const unknownProperty = Object.keys(value).find((property) => !allowedKeys.includes(property));
  if (unknownProperty !== undefined) {
    throw new Error(
      'Invalid Paradox config "' +
        configPath +
        '.' +
        unknownProperty +
        '": unknown property.',
    );
  }
}

/***
 * Validates an optional string property in a JSON config object.
 */
function assertOptionalString(
  record: Record<string, unknown>,
  property: string,
  configPath: string,
): void {
  if (record[property] !== undefined && typeof record[property] !== 'string') {
    throw new Error(
      'Invalid Paradox config "' + configPath + '.' + property + '": expected a string.',
    );
  }
}

/***
 * Validates an optional array containing only string values.
 */
function assertOptionalStringArray(
  record: Record<string, unknown>,
  property: string,
  configPath: string,
): void {
  const value = record[property];
  if (
    value !== undefined &&
    (!Array.isArray(value) || value.some((entry) => typeof entry !== 'string'))
  ) {
    throw new Error(
      'Invalid Paradox config "' +
        configPath +
        '.' +
        property +
        '": expected an array of strings.',
    );
  }
}

/***
 * Resolves and validates the package root from config and config directory.
 */
export async function resolvePackageRoot(
  config: ParadoxConfig,
  configDir: string,
): Promise<string> {
  const configuredRoot = config.package?.root;
  const resolvedRoot = configuredRoot
    ? isAbsolute(configuredRoot)
      ? configuredRoot
      : resolve(configDir, configuredRoot)
    : resolve(configDir);

  await assertPathExists(
    join(resolvedRoot, 'package.json'),
    `Unable to find package.json at resolved package root: ${resolvedRoot}`,
  );

  return resolvedRoot;
}

/***
 * Resolves the configured output directory and enforces that it stays inside the package root.
 */
export function resolveOutputRoot(
  config: ParadoxConfig,
  packageRoot: string,
): { outputDir: string; outputRoot: string } {
  const outputDir = config.output?.dir ?? 'paradox';
  validateOutputDir(outputDir);

  const outputRoot = resolve(packageRoot, outputDir);
  assertWithinRoot(
    outputRoot,
    packageRoot,
    `Resolved output directory escapes package root: ${outputRoot}`,
  );

  return { outputDir, outputRoot };
}

/***
 * Checks whether a filesystem path can be accessed.
 */
async function pathExists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

/***
 * Throws a supplied error message when a required path does not exist.
 */
async function assertPathExists(path: string, message: string): Promise<void> {
  if (!(await pathExists(path))) {
    throw new Error(message);
  }
}

/***
 * Validates an output directory string before resolving it against the package root.
 */
function validateOutputDir(outputDir: string): void {
  const trimmed = outputDir.trim();
  if (trimmed.length === 0) {
    throw new Error('Invalid output.dir: must be a non-empty string.');
  }

  const normalized = normalize(trimmed);
  if (normalized === '.' || normalized === '') {
    throw new Error('Invalid output.dir: must not be ".".');
  }

  if (isAbsolute(normalized)) {
    throw new Error(
      'Invalid output.dir: must be a relative path inside the package root (absolute paths are not allowed).',
    );
  }

  for (const segment of splitPathSegments(trimmed)) {
    if (segment === '..') {
      throw new Error('Invalid output.dir: must not contain ".." path segments.');
    }
  }
}

/***
 * Splits a configured path into normalized non-empty path segments.
 */
function splitPathSegments(path: string): string[] {
  const normalized = toPortablePath(path);
  return normalized.split('/').filter((segment) => segment.length > 0 && segment !== '.');
}

/***
 * Throws when a resolved path is outside the expected package root.
 */
function assertWithinRoot(resolvedPath: string, root: string, message: string): void {
  const rel = relative(root, resolvedPath);
  if (rel === '') return;
  if (rel === '..' || rel.startsWith(`..${sep}`)) {
    throw new Error(message);
  }
}
