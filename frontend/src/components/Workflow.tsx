import { workflow } from '../data/profile';
import { Section } from './Section';

export function Workflow() {
  return (
    <Section id="processo" eyebrow="04 · Processo" title="Como conduzo um projeto">
      <ol className="workflow">
        {workflow.map((s, i) => (
          <li key={s.step} className="workflow__item" data-reveal data-delay={i}>
            <span className="workflow__step mono">{s.step}</span>
            <h3>{s.title}</h3>
            <p className="muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
