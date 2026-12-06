import { about, profile } from '../data/profile';
import { Icon } from './Icon';
import { Section } from './Section';

export function About() {
  return (
    <Section id="sobre" eyebrow="01 · Sobre" title="Do layout à consulta SQL">
      <div className="about">
        <div className="about__text" data-reveal>
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <aside className="card about__card" data-reveal>
          <img
            className="avatar"
            src={`https://avatars.githubusercontent.com/${profile.githubUser}?s=240`}
            alt={`Foto de ${profile.name}`}
            width={96}
            height={96}
            loading="lazy"
          />
          <h3>{profile.name}</h3>
          <p className="muted">{profile.role}</p>
          <ul className="about__facts">
            <li>
              <Icon name="pin" size={16} /> {profile.location}
            </li>
            <li>
              <Icon name="check" size={16} /> {profile.yearsOfExperience} anos de atuação
            </li>
            <li>
              <Icon name="check" size={16} /> Freelancer · projetos de ponta a ponta
            </li>
          </ul>
          <a className="btn btn--ghost btn--block" href={profile.github} target="_blank" rel="noreferrer">
            <Icon name="github" size={18} /> github.com/{profile.githubUser}
          </a>
        </aside>
      </div>
    </Section>
  );
}
