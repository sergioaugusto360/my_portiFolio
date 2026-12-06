import { stack } from '../data/profile';
import { Section } from './Section';

export function Stack() {
  return (
    <Section
      id="stack"
      eyebrow="02 · Stack"
      title="Ferramentas que uso no dia a dia"
      intro="TypeScript de ponta a ponta: o mesmo tipo que valida o formulário no navegador descreve o dado que chega na API e a linha gravada no banco."
    >
      <div className="stack">
        {stack.map((group, gi) => (
          <article key={group.title} className="card stack__group" data-reveal data-delay={gi}>
            <h3>{group.title}</h3>
            <p className="muted">{group.description}</p>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item.name} className={`chip ${item.level === 'avançado' ? 'chip--strong' : ''}`}>
                  {item.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="legend" data-reveal>
        <span className="chip chip--strong">avançado</span>
        <span className="chip">sólido</span>
      </p>
    </Section>
  );
}
