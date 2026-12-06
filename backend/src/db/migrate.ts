import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pool } from './pool.js';

const schemaPath = fileURLToPath(new URL('../../../database/schema.sql', import.meta.url));

async function migrate() {
  if (!pool) {
    console.error('DATABASE_URL não definida. Configure o arquivo backend/.env.');
    process.exit(1);
  }
  const sql = await readFile(schemaPath, 'utf8');
  await pool.query(sql);
  console.log('Schema aplicado com sucesso.');
  await pool.end();
}

migrate().catch((err) => {
  console.error('Falha na migração:', err);
  process.exit(1);
});
