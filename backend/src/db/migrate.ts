import { pool } from './pool.js';
import { applySchema } from './schema.js';

async function migrate() {
  if (!pool) {
    console.error('DATABASE_URL não definida. Configure o arquivo backend/.env.');
    process.exit(1);
  }
  await applySchema(pool);
  console.log('Schema aplicado com sucesso.');
  await pool.end();
}

migrate().catch((err) => {
  console.error('Falha na migração:', err);
  process.exit(1);
});
