import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { isRecord } from '@ankhorage/utility/object';

import type { Contributor } from '../../../types/contributors.js';

/***
 * Reads real GitHub contributors for the declared package repository.
 * Missing or non-GitHub repository metadata is not a contributor source.
 * Provider failures stop generation instead of publishing an empty snapshot.
 */
export async function readGitHubContributorsAsync(
  packageRoot: string,
  options: {
    token?: string;
    fetchPage?: (url: string, init: RequestInit) => Promise<Response>;
    snapshotRoot?: string;
  } = {},
): Promise<GitHubContributorsResult> {
  const metadata: unknown = JSON.parse(await readFile(join(packageRoot, 'package.json'), 'utf8'));
  const repository = resolveGitHubRepository(metadata);
  if (repository === null) return { contributors: [], source: 'none' };

  const fetchPage = options.fetchPage ?? fetch;
  const contributors = new Map<number, Contributor>();
  try {
    // Pagination is an external I/O boundary; the accumulator is local to this request.
    for (let page = 1; ; page += 1) {
      const records = await fetchContributorsPageAsync(repository, page, fetchPage, options.token);
      for (const record of records) {
        const contributor = parseContributor(record);
        if (contributor !== null) contributors.set(contributor.id, contributor);
      }
      if (records.length < 100) {
        return { contributors: [...contributors.values()], source: 'github' };
      }
    }
  } catch (error) {
    const snapshot = await readContributorSnapshotAsync(options.snapshotRoot);
    const fallback = snapshot ?? [];
    return {
      contributors: fallback,
      diagnostic: formatUnavailableDiagnostic(error, snapshot !== null),
      source: snapshot === null ? 'none' : 'snapshot',
    };
  }
}

interface GitHubContributorsResult {
  contributors: readonly Contributor[];
  diagnostic?: string;
  source: 'github' | 'none' | 'snapshot';
}

/*** Resolves only explicitly declared GitHub repositories, never arbitrary API destinations. */
function resolveGitHubRepository(metadata: unknown): string | null {
  if (!isRecord(metadata)) return null;
  const { repository } = metadata;
  const url = isRecord(repository) ? repository.url : repository;
  if (typeof url !== 'string') return null;

  const match =
    /^(?:git\+)?(?:https:\/\/github\.com\/|ssh:\/\/git@github\.com\/|git@github\.com:|github:)([a-z\d-]+)\/([a-z\d_.-]+?)(?:\.git)?\/?$/iu.exec(
      url,
    );
  const owner = match?.[1];
  const name = match?.[2];
  if (!owner || !name || name === '.' || name === '..') return null;
  return `${owner}/${name}`;
}

/*** Fetches one page from the fixed GitHub API origin and rejects incomplete responses. */
async function fetchContributorsPageAsync(
  repository: string,
  page: number,
  fetchPage: (url: string, init: RequestInit) => Promise<Response>,
  token?: string,
): Promise<readonly unknown[]> {
  const response = await fetchPage(
    `https://api.github.com/repos/${repository}/contributors?per_page=100&page=${page}`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      redirect: 'error',
      signal: AbortSignal.timeout(15_000),
    },
  );
  if (response.status === 204) return [];
  if (!response.ok) throw new GitHubContributorsRequestError(response);
  const records: unknown = await response.json();
  if (!Array.isArray(records)) throw new Error('Invalid GitHub contributors response.');
  return records.map((record: unknown) => record);
}

/*** Maps supported GitHub account records to safe, canonical profile and avatar identifiers. */
function parseContributor(record: unknown): Contributor | null {
  if (!isRecord(record)) throw new Error('Invalid GitHub contributor record.');
  if (record.type !== 'User' && record.type !== 'Bot') return null;
  return parseContributorIdentity(record);
}

/*** Validates the canonical identity fields shared by API records and persisted snapshots. */
function parseContributorIdentity(record: Record<string, unknown>): Contributor {
  const { login, id } = record;
  if (
    typeof login !== 'string' ||
    !/^(?=.{1,39}$)[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\[bot\])?$/iu.test(login) ||
    typeof id !== 'number' ||
    !Number.isSafeInteger(id) ||
    id <= 0
  ) {
    throw new Error('Invalid GitHub contributor identity.');
  }
  return { login, id };
}

/*** Reads a prior generated snapshot only when every stored identity remains valid. */
async function readContributorSnapshotAsync(
  snapshotRoot: string | undefined,
): Promise<readonly Contributor[] | null> {
  if (snapshotRoot === undefined) return null;
  try {
    const content: unknown = JSON.parse(
      await readFile(join(snapshotRoot, 'contributors.json'), 'utf8'),
    );
    if (!isRecord(content) || !Array.isArray(content.contributors)) return null;
    return content.contributors.map((contributor) => {
      if (!isRecord(contributor)) throw new Error('Invalid contributor snapshot.');
      return parseContributorIdentity(contributor);
    });
  } catch {
    return null;
  }
}

/*** Produces a credential-free warning that explains whether a verified snapshot was retained. */
function formatUnavailableDiagnostic(error: unknown, hasSnapshot: boolean): string {
  const retry = error instanceof GitHubContributorsRequestError ? error.retry : null;
  const retrySuffix = retry === null ? '' : ` ${retry}`;
  const preservation = hasSnapshot
    ? 'Preserved the last verified contributor snapshot.'
    : 'No verified contributor snapshot exists; omitted contributor enrichment.';
  return `GitHub contributor enrichment is unavailable.${retrySuffix} ${preservation}`;
}

class GitHubContributorsRequestError extends Error {
  readonly retry: string | null;

  constructor(response: Response) {
    super(`GitHub contributors request failed (HTTP ${response.status}).`);
    this.retry = formatRetryWindow(response.headers);
  }
}

/*** Converts GitHub retry headers into an actionable delay without exposing credentials. */
function formatRetryWindow(headers: Headers): string | null {
  const retryAfter = headers.get('retry-after');
  if (retryAfter !== null) return `Retry after ${retryAfter} seconds.`;
  if (headers.get('x-ratelimit-remaining') !== '0') return null;
  const reset = Number(headers.get('x-ratelimit-reset'));
  if (!Number.isSafeInteger(reset) || reset <= 0) return 'GitHub rate limit is exhausted.';
  return `GitHub rate limit resets at ${new Date(reset * 1000).toISOString()}.`;
}
