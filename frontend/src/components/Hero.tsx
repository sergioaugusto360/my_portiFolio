import { useEffect, useState } from 'react';
import { profile, projects, stack } from '../data/profile';
import { Icon } from './Icon';

const roles = ['Desenvolvedor Full Stack', 'Front-end React & Vue', 'APIs Node.js + Express', 'PostgreSQL & MySQL'];

function useTypewriter(words: string[], speed = 70, pause = 1800) {
  const [text, setText] = useState(words[0] ?? '');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const word = words[i % words.length] ?? '';
    const done = !deleting && text === word;
    const empty = deleting && text === '';

    const t = setTimeout(
      () => {
        if (done) return setDeleting(true);
        if (empty) {
          setDeleting(false);
          setI((n) => n + 1);
          return;
        }
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      },
      done ? pause : deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

const techCount = stack.reduce((n, g) => n + g.items.length, 0);

export function Hero() {
  const role = useTypewriter(roles);

  return (
    <section id="inicio" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="badge">
            <span className="badge__dot" /> Disponível para novos projetos
          </p>
          <h1 className="hero__title">
            Olá, sou <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero__role" aria-label={profile.role}>
            <span className="mono">&gt;</span> {role}
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="hero__lead">{profile.headline} {profile.summary}</p>

          <div className="hero__cta">
            <a href="#projetos" className="btn btn--primary">
              Ver projetos <Icon name="arrow" size={18} />
            </a>
            <a href="#contato" className="btn btn--ghost">
              Entrar em contato
            </a>
          </div>

          <dl className="stats">
            <div>
              <dt>Anos de experiência</dt>
              <dd>{profile.yearsOfExperience}+</dd>
            </div>
            <div>
              <dt>Projetos em destaque</dt>
              <dd>{projects.length}</dd>
            </div>
            <div>
              <dt>Tecnologias</dt>
              <dd>{techCount}</dd>
            </div>
          </dl>
        </div>

        <figure className="code-card" aria-label="Exemplo de código: rota de API em TypeScript">
          <div className="code-card__bar">
            <span /> <span /> <span />
            <em>routes/contact.ts</em>
          </div>
          <pre>
            <code>
              <span className="tk-k">import</span> {'{ '}Router{' }'} <span className="tk-k">from</span>{' '}
              <span className="tk-s">'express'</span>;{'\n'}
              <span className="tk-k">import</span> {'{ '}z{' }'} <span className="tk-k">from</span>{' '}
              <span className="tk-s">'zod'</span>;{'\n\n'}
              <span className="tk-k">const</span> <span className="tk-v">schema</span> = z.<span className="tk-f">object</span>{'({'}{'\n'}
              {'  '}email: z.<span className="tk-f">string</span>().<span className="tk-f">email</span>(),{'\n'}
              {'  '}message: z.<span className="tk-f">string</span>().<span className="tk-f">min</span>(<span className="tk-n">10</span>),{'\n'}
              {'}'});{'\n\n'}
              router.<span className="tk-f">post</span>(<span className="tk-s">'/contact'</span>, <span className="tk-k">async</span> (req, res) =&gt; {'{'}{'\n'}
              {'  '}<span className="tk-k">const</span> data = schema.<span className="tk-f">parse</span>(req.body);{'\n'}
              {'  '}<span className="tk-k">await</span> db.<span className="tk-f">query</span>(<span className="tk-s">'INSERT INTO ...'</span>, [...]);{'\n'}
              {'  '}res.<span className="tk-f">status</span>(<span className="tk-n">201</span>).<span className="tk-f">json</span>({'{ '}ok: <span className="tk-n">true</span>{' }'});{'\n'}
              {'}'});
            </code>
          </pre>
          <figcaption>
            <span className="status-dot" /> 201 Created · <span className="mono">12ms</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
