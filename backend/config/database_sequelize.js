import { Sequelize } from "@sequelize/core";
import dotenv from "dotenv";
import * as fs from "node:fs";
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Charge explicitement le .env du dossier backend
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const DB_NAME = process.env.DB_NAME;
const DB_USER = process.env.DB_USER;
let DB_PASSWORD = process.env.DB_PASSWORD;
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_PORT = process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432;
const DIALECT = process.env.DB_DIALECT || 'postgres';

if (DB_PASSWORD == null) DB_PASSWORD = '';
if (typeof DB_PASSWORD !== 'string') DB_PASSWORD = String(DB_PASSWORD);
if (!DB_PASSWORD) console.warn('⚠️ DB_PASSWORD vide — vérifiez votre .env');

const connectionUri = `${DIALECT}://${encodeURIComponent(DB_USER || '')}:${encodeURIComponent(DB_PASSWORD)}@${DB_HOST}:${DB_PORT}/${DB_NAME}`;

const sequelize = new Sequelize({
    url: connectionUri,
    dialect: DIALECT,
    logging: console.log,
    // ssl: { rejectUnauthorized: false }, // activer si nécessaire
});

export default sequelize;
