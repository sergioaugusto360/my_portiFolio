import { projects, type Project } from '../data/profile';
import { useRepos } from '../hooks/useRepos';
import type { RepoSummary } from '../lib/api';
import { Icon } from './Icon';
import { Section } from './Section';

const dateFmt = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });

function LanguageBar({ languages }: { languages: Record<string, number> }) {
  const total = Object.values(languages).reduce((a, b) => a + b, 0);
  if (!total) return null;
  const entries = Object.entries(languages).sort((a, b) => b[1] - a[1]);

  return (
    <div className="langs">
      <div className="langs__bar" role="img" aria-label="Distribuição de linguagens do repositório">
        {entries.map(([lang, bytes]) => (
          <span
            key={lang}
            className={`langs__seg lang-${lang.toLowerCase()}`}
            style={{ flexGrow: bytes }}
          />
        ))}
      </div>
      <ul className="langs__legend">
        {entries.map(([lang, bytes]) => (
          <li key={lang}>
            <span className={`langs__dot lang-${lang.toLowerCase()}`} />
            {lang} <span className="muted">{((bytes / total) * 100).toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project, repo, loading, index }: {
  project: Project;
  repo?: RepoSummary;
  loading: boolean;
  index: number;
}) {
  const done = project.status === 'Concluído';

  return (
    <article className="project card" data-reveal data-delay={index}>
      <div className="project__top">
        <span className={`tag ${done ? 'tag--ok' : 'tag--wip'}`}>{project.status}</span>
        <span className="project__repo mono">/{project.repo}</span>
      </div>

      <h3 className="project__title">{project.title}</h3>
      <p className="project__tagline">{project.tagline}</p>
      <p>{project.description}</p>

      <ul className="project__highlights">
        {project.highlights.map((h) => (
          <li key={h}>
            <Icon name="check" size={16} />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <ul className="chips chips--sm" aria-label="Tecnologias">
        {project.tech.map((t) => (
          <li key={t} className="chip">{t}</li>
        ))}
      </ul>

      {loading ? (
        <div className="skeleton" aria-hidden="true" />
      ) : (
        repo && <LanguageBar languages={repo.languages} />
      )}

      <footer className="project__footer">
        {repo && (
          <p className="project__meta muted">
            <span>
              <Icon name="star" size={14} /> {repo.stars}
            </span>
            <span>Atualizado em {dateFmt.format(new Date(repo.updatedAt))}</span>
          </p>
        )}
        <div className="project__links">
          {repo?.homepage && (
            <a className="btn btn--ghost btn--sm" href={repo.homepage} target="_blank" rel="noreferrer">
              Demo <Icon name="external" size={16} />
            </a>
          )}
          <a className="btn btn--primary btn--sm" href={project.url} target="_blank" rel="noreferrer">
            <Icon name="github" size={16} /> Ver código
          </a>
        </div>
      </footer>
    </article>
  );
}

export function Projects() {
  const { repos, loading } = useRepos();

  return (
    <Section
      id="projetos"
      eyebrow="03 · Projetos"
      title="Projetos em destaque"
      intro="Código aberto no GitHub. Linguagens, estrelas e data de atualização vêm em tempo real da API do GitHub, pelo back-end deste portfólio."
    >
      <div className="projects">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.repo}
            project={p}
            repo={repos[p.repo.toLowerCase()]}
            loading={loading}
            index={i}
          />
        ))}
      </div>
    </Section>
  );
}
