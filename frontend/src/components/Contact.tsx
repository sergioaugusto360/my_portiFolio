import { useState, type ChangeEvent, type FormEvent } from 'react';
import { profile } from '../data/profile';
import { api, ApiError, type ContactPayload } from '../lib/api';
import { Icon } from './Icon';
import { Section } from './Section';

type Field = 'name' | 'email' | 'subject' | 'message';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error' | 'offline';

const empty: ContactPayload = { name: '', email: '', subject: '', message: '', website: '' };

function validate(v: ContactPayload): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Informe seu nome';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'E-mail inválido';
  if (v.subject.trim().length < 3) e.subject = 'Informe o assunto';
  if (v.message.trim().length < 10) e.message = 'A mensagem precisa ter ao menos 10 caracteres';
  return e;
}

function mailtoHref(v: ContactPayload) {
  const body = `${v.message}\n\n— ${v.name} (${v.email})`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact() {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMsg, setServerMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const set = (field: keyof ContactPayload) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (field in errors) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      await api.contact(values);
      setStatus('success');
      setValues(empty);
    } catch (err) {
      if (err instanceof ApiError && err.status === 0) {
        setStatus('offline');
        return;
      }
      if (err instanceof ApiError && err.fields) {
        const fe: Errors = {};
        for (const [k, msgs] of Object.entries(err.fields)) {
          if (msgs?.[0]) fe[k as Field] = msgs[0];
        }
        setErrors(fe);
      }
      setServerMsg(err instanceof Error ? err.message : 'Erro inesperado');
      setStatus('error');
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* navegador sem permissão de clipboard: o link de e-mail continua disponível */
    }
  }

  const fieldProps = (field: Field) => ({
    id: `f-${field}`,
    name: field,
    value: values[field],
    onChange: set(field),
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `f-${field}-err` : undefined,
  });

  const fieldError = (field: Field) =>
    errors[field] && (
      <span id={`f-${field}-err`} className="field__error">
        {errors[field]}
      </span>
    );

  return (
    <Section
      id="contato"
      eyebrow="05 · Contato"
      title="Vamos tirar seu projeto do papel?"
      intro="Conte o que você precisa: um sistema novo, uma API, a evolução de um front-end existente. Respondo em até 24 horas úteis."
    >
      <div className="contact">
        <div className="contact__side" data-reveal>
          <a className="contact__link card" href={`mailto:${profile.email}`}>
            <Icon name="mail" size={22} />
            <span>
              <small className="muted">E-mail</small>
              {profile.email}
            </span>
          </a>
          <button type="button" className="btn btn--ghost btn--sm" onClick={copyEmail}>
            <Icon name={copied ? 'check' : 'copy'} size={16} /> {copied ? 'Copiado!' : 'Copiar e-mail'}
          </button>
          <a className="contact__link card" href={profile.github} target="_blank" rel="noreferrer">
            <Icon name="github" size={22} />
            <span>
              <small className="muted">GitHub</small>
              github.com/{profile.githubUser}
            </span>
          </a>
        </div>

        <form className="form card" onSubmit={onSubmit} noValidate data-reveal>
          <div className="form__row">
            <label className="field">
              <span>Nome</span>
              <input type="text" autoComplete="name" maxLength={120} {...fieldProps('name')} />
              {fieldError('name')}
            </label>
            <label className="field">
              <span>E-mail</span>
              <input type="email" autoComplete="email" maxLength={254} {...fieldProps('email')} />
              {fieldError('email')}
            </label>
          </div>
          <label className="field">
            <span>Assunto</span>
            <input type="text" maxLength={160} {...fieldProps('subject')} />
            {fieldError('subject')}
          </label>
          <label className="field">
            <span>Mensagem</span>
            <textarea rows={6} maxLength={5000} {...fieldProps('message')} />
            {fieldError('message')}
          </label>

          {/* Honeypot: invisível para pessoas, atrativo para robôs */}
          <div className="hp" aria-hidden="true">
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
            </label>
          </div>

          <button className="btn btn--primary btn--block" disabled={status === 'sending'}>
            {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
            {status !== 'sending' && <Icon name="arrow" size={18} />}
          </button>

          <div role="status" aria-live="polite" className="form__status">
            {status === 'success' && (
              <p className="alert alert--ok">Mensagem enviada! Retorno em breve.</p>
            )}
            {status === 'error' && <p className="alert alert--err">{serverMsg}</p>}
            {status === 'offline' && (
              <p className="alert alert--err">
                Não consegui falar com o servidor agora.{' '}
                <a href={mailtoHref(values)}>Enviar pelo seu aplicativo de e-mail</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
}
