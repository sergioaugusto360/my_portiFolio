import { useEffect, useState } from 'react';
import { api, type RepoSummary } from '../lib/api';

/** Busca metadados dos repositórios via API. Falhas são silenciosas: os cards usam os dados estáticos. */
export function useRepos() {
  const [repos, setRepos] = useState<Record<string, RepoSummary>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ctrl = new AbortController();
    api
      .repos(ctrl.signal)
      .then((list) => setRepos(Object.fromEntries(list.map((r) => [r.name.toLowerCase(), r]))))
      .catch(() => {})
      .finally(() => {
        if (!ctrl.signal.aborted) setLoading(false);
      });
    return () => ctrl.abort();
  }, []);

  return { repos, loading };
}
