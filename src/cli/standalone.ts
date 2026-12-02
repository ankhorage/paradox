#!/usr/bin/env bun
import { dirname } from 'node:path';

import type { RuleSeverity } from '@ankhorage/rules';

import { analyze } from '../analyze/analyze.js';
import { readGitHubContributorsAsync } from '../features/contributors/adapters/readGitHubContributorsAsync.js';
import { buildModel } from '../model/buildModel.js';
import {
  findParadoxConfigFile,
  loadParadoxConfig,
  resolveOutputRoot,
  resolvePackageRoot,
} from '../paths/policy.js';
import { render } from '../render/render.js';
import { write } from '../write/write.js';

/***
 * Runs the Paradox CLI.
 *
 * The command discovers the nearest Paradox config, resolves the package and output roots,
 * analyzes the package, builds the documentation model, renders all documentation artifacts,
 * and writes them to the configured output directory.
 */
async function main(): Promise<void> {
  const cwd = process.cwd();
  const configFilePath = await findParadoxConfigFile(cwd);
  if (!configFilePath) {
    throw new Error(
      `Unable to find Paradox config. Looked for paradox.config.{json,ts,js,mjs,cjs} by searching upward from: ${cwd}`,
    );
  }

  const configDir = dirname(configFilePath);
  const config = await loadParadoxConfig(configFilePath);

  const packageRoot = await resolvePackageRoot(config, configDir);
  const { outputDir, outputRoot } = resolveOutputRoot(config, packageRoot);

  const analysis = await analyze(config, { packageRoot });
  assertNoDocumentationErrors(analysis.findings);
  const model = buildModel(analysis);
  const contributorResult =
    model.collaborators !== null && config.mode === 'write'
      ? await readGitHubContributorsAsync(packageRoot, {
          snapshotRoot: outputRoot,
          token: process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN,
        })
      : { contributors: [], source: 'none' as const };
  if (contributorResult.diagnostic !== undefined) console.warn(contributorResult.diagnostic);
  const result = render(model, { outputDir, contributors: contributorResult.contributors });

  await write(result, config, {
    packageRoot,
    outputRoot,
    contributorSnapshot:
      contributorResult.source === 'github' ? contributorResult.contributors : undefined,
  });
}

/***
 * Refuses to write generated artifacts when canonical documentation Rules contains errors.
 */
function assertNoDocumentationErrors(
  findings: readonly { severity: RuleSeverity; ruleId: string; message: string }[],
): void {
  const errors = findings.filter((finding) => finding.severity === 'error');
  if (errors.length === 0) return;

  const details = errors.map((finding) => `- [${finding.ruleId}] ${finding.message}`).join('\n');
  throw new Error(`Paradox documentation Rules is invalid:\n${details}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
