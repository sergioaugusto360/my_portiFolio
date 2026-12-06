import { pool } from '../db/pool.js';

export interface NewContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  ipHash: string | null;
  userAgent: string | null;
}

export interface StoredContactMessage {
  id: number;
  createdAt: string;
}

export interface ContactRepository {
  create(data: NewContactMessage): Promise<StoredContactMessage>;
}

/** Persistência em PostgreSQL. */
class PgContactRepository implements ContactRepository {
  async create(data: NewContactMessage): Promise<StoredContactMessage> {
    const { rows } = await pool!.query<{ id: string; created_at: Date }>(
      `INSERT INTO contact_messages (name, email, subject, message, ip_hash, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, created_at`,
      [data.name, data.email, data.subject, data.message, data.ipHash, data.userAgent],
    );
    const row = rows[0]!;
    return { id: Number(row.id), createdAt: row.created_at.toISOString() };
  }
}

/** Fallback para desenvolvimento sem banco: guarda as mensagens em memória. */
class InMemoryContactRepository implements ContactRepository {
  private items: (NewContactMessage & StoredContactMessage)[] = [];

  async create(data: NewContactMessage): Promise<StoredContactMessage> {
    const stored = { id: this.items.length + 1, createdAt: new Date().toISOString() };
    this.items.push({ ...data, ...stored });
    console.info(`[contact] mensagem #${stored.id} de ${data.name} (memória — sem DATABASE_URL)`);
    return stored;
  }
}

export const contactRepository: ContactRepository = pool
  ? new PgContactRepository()
  : new InMemoryContactRepository();
