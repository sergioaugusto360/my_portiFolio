import { env } from '../config/env.js';

export interface RepoSummary {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  stars: number;
  forks: number;
  primaryLanguage: string | null;
  languages: Record<string, number>;
  topics: string[];
  updatedAt: string;
}

interface GithubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
}

const TTL_MS = 10 * 60 * 1000; // 10 minutos: respeita o limite da API pública
let cache: { data: RepoSummary[]; expiresAt: number } | null = null;
let inflight: Promise<RepoSummary[]> | null = null;

async function gh<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-api',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (env.GITHUB_TOKEN) headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;

  const res = await fetch(`https://api.github.com${path}`, {
    headers,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub respondeu ${res.status} em ${path}`);
  return res.json() as Promise<T>;
}

async function load(): Promise<RepoSummary[]> {
  const repos = await gh<GithubRepo[]>(
    `/users/${encodeURIComponent(env.GITHUB_USER)}/repos?per_page=100&sort=pushed`,
  );

  const own = repos.filter((r) => !r.fork);
  const languages = await Promise.all(
    own.map((r) =>
      gh<Record<string, number>>(`/repos/${env.GITHUB_USER}/${r.name}/languages`).catch(() => ({})),
    ),
  );

  return own.map((r, i) => ({
    name: r.name,
    description: r.description,
    url: r.html_url,
    homepage: r.homepage || null,
    stars: r.stargazers_count,
    forks: r.forks_count,
    primaryLanguage: r.language,
    languages: languages[i] ?? {},
    topics: r.topics ?? [],
    updatedAt: r.pushed_at,
  }));
}

/**
 * Lista os repositórios públicos com cache em memória.
 * Se o GitHub falhar e houver cache antigo, devolve o cache (stale-if-error).
 */
export async function listRepos(): Promise<{ data: RepoSummary[]; cached: boolean }> {
  if (cache && cache.expiresAt > Date.now()) return { data: cache.data, cached: true };

  inflight ??= load().finally(() => {
    inflight = null;
  });

  try {
    const data = await inflight;
    cache = { data, expiresAt: Date.now() + TTL_MS };
    return { data, cached: false };
  } catch (err) {
    if (cache) return { data: cache.data, cached: true };
    throw err;
  }
}
