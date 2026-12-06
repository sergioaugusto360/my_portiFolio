import { createHash } from 'node:crypto';
import { z } from 'zod';
import { env } from '../config/env.js';
import { contactRepository } from '../repositories/contactRepository.js';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Informe seu nome').max(120),
  email: z.string().trim().toLowerCase().email('E-mail inválido').max(254),
  subject: z.string().trim().min(3, 'Informe o assunto').max(160),
  message: z.string().trim().min(10, 'A mensagem precisa ter ao menos 10 caracteres').max(5000),
  // Honeypot: campo invisível no formulário. Robôs costumam preenchê-lo.
  // Aceita qualquer valor aqui; a rota descarta a mensagem em silêncio se vier preenchido.
  website: z.string().max(500).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

interface RequestMeta {
  ip?: string;
  userAgent?: string;
}

function hashIp(ip?: string): string | null {
  if (!ip) return null;
  return createHash('sha256').update(`${env.IP_HASH_SALT}:${ip}`).digest('hex');
}

export async function submitContact(input: ContactInput, meta: RequestMeta) {
  return contactRepository.create({
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    ipHash: hashIp(meta.ip),
    userAgent: meta.userAgent?.slice(0, 300) ?? null,
  });
}
