import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Charge explicitement le .env du dossier backend (même si cwd diffère)
dotenv.config({ path: path.join(__dirname, '..', '.env') });
console.log('DB_PASSWORD=', process.env.DB_PASSWORD, 'type=', typeof process.env.DB_PASSWORD);
console.log('DB_PORT=', process.env.DB_PORT, 'type=', typeof process.env.DB_PORT);
console.log('DB_DIALECT=', process.env.DB_DIALECT);
