import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

async function main() {
  const host = process.env.DB_HOST || 'localhost';
  const port = parseInt(process.env.DB_PORT || '5432', 10);
  const user = process.env.DB_USER || 'postgres';
  const password = process.env.DB_PASSWORD || '';
  const dbName = process.env.DB_NAME || 'tenex';

  const client = new Client({ host, port, user, password, database: 'postgres' });
  try {
    await client.connect();
    console.log('Connecté à Postgres, vérification de la base...');
    const r = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName]);
    if (r.rowCount === 0) {
      console.log(`Base '${dbName}' introuvable — création en cours...`);
      await client.query(`CREATE DATABASE \"${dbName}\"`);
      console.log(`Base '${dbName}' créée.`);
    } else {
      console.log(`Base '${dbName}' existe déjà.`);
    }
    await client.end();
    process.exit(0);
  } catch (e) {
    console.error('Erreur lors de la création de la base :', e.message || e);
    try { await client.end(); } catch (er) {}
    process.exit(1);
  }
}

main();
