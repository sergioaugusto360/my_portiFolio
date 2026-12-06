import { profile } from '../data/profile';
import { Icon } from './Icon';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Feito com React, TypeScript, Node.js e PostgreSQL.
        </p>
        <div className="footer__links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Icon name="github" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="E-mail">
            <Icon name="mail" />
          </a>
          <a href="#inicio" className="footer__top">
            Voltar ao topo ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
