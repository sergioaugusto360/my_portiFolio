const BASE = import.meta.env.VITE_API_URL ?? '/api';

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

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public fields?: Record<string, string[] | undefined>,
  ) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
    });
  } catch {
    throw new ApiError('Servidor indisponível', 0);
  }

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(body.error ?? 'Erro inesperado', res.status, body.fields);
  }
  return body as T;
}

export const api = {
  repos: (signal?: AbortSignal) =>
    request<{ data: RepoSummary[] }>('/github/repos', { signal }).then((r) => r.data),
  contact: (payload: ContactPayload) =>
    request<{ ok: true; id?: number }>('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
