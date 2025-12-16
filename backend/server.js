import express from 'express';
import cors from 'cors';
import { sequelize, User } from "./models/index.js";
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import reportsRouter from './routes/reports.js';
import authRoutes from './routes/authRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import matchesRoutes from './routes/matchesRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import path from 'node:path';
import os from 'os';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, 'public');
console.log('ℹ️ publicDir =', publicDir);


dotenv.config();
const app = express();
let adminWasCreated = false;

app.use(cors());
app.use(express.json());

// Démarrage propre: on attend la sync/auth, on crée l'admin si besoin,
// puis on lance le serveur et affiche les messages demandés.
async function start() {
    try {
        await sequelize.sync({ alter: true }); // ⚠️ adapte les tables
        console.log("✅ Synchronisation réussie !");

        await sequelize.authenticate();
        const dialect = sequelize.getDialect ? sequelize.getDialect() : 'database';
        if (dialect === 'sqlite') {
            console.log('✅ Connecté à la base de données SQLite');
        } else {
            console.log(`✅ Connecté à la base de données ${dialect}`);
        }

        // Crée un admin par défaut si absent
        const adminEmail = 'admin@timpro.com';
        const adminPassword = 'admin123';
        try {
            const existing = await User.findOne({ where: { email: adminEmail } });
            if (!existing) {
                const hash = await bcrypt.hash(adminPassword, 10);
                await User.create({ email: adminEmail, password: hash, role: 'admin', username: 'admin' });
                adminWasCreated = true;
                console.log(`✅ Admin créé: ${adminEmail} / ${adminPassword}`);
            } else {
                console.log(`ℹ️ Admin déjà présent: ${adminEmail}`);
            }
        } catch (e) {
            console.error('⚠️ Impossible de vérifier/créer l\'admin :', e.message || e);
        }

    } catch (err) {
        console.error("❌ Erreur lors de l'initialisation de la base :", err);
    }
}

start();


// création de mission -> call utils/t4s_request.js

import techniciensRoutes from "./routes/techniciansRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";
import advertisementRoutes from "./routes/advertisementRoutes.js";
import initProfileAutoDeletion, { runProfileCleanup } from "./jobs/autoDeleteProfiles.js";

app.use('/people', techniciensRoutes);
app.use('/company',companyRoutes);
app.use('/advertisement',advertisementRoutes);
app.use('/admin',adminRoutes);
app.use('/reports', reportsRouter);
// API routes portées depuis timpro-backend
app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/matches', matchesRoutes);
// Serve static public (admin UI)
app.use(express.static(publicDir));
app.get('/admin-panel', (req, res) => {
    res.sendFile(path.join(publicDir, 'admin.html'));
});
// Raccourci vers l'UI admin demandé par l'équipe
app.get('/admin', (req, res) => {
    res.sendFile(path.join(publicDir, 'admin.html'));
});

// --- Auto suppression profils (≥ 2 ans) ---
initProfileAutoDeletion();
app.post('/admin/maintenance/cleanup-profiles', async (req, res) => {
    try {
        const result = await runProfileCleanup();
        res.json({ ok: true, ...result });
    } catch (e) {
        res.status(500).json({ ok: false, error: e.message });
    }
});
// -------------------------------------------

const PORT = process.env.PORT || 3000;
// bind explicitement sur toutes les interfaces et afficher IPs locales pour debug
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Serveur démarré sur http://0.0.0.0:${PORT}`);
    console.log(`🔐 Panneau admin: http://0.0.0.0:${PORT}/admin`);
    const dialect = sequelize.getDialect ? sequelize.getDialect() : 'database';
    if (dialect === 'sqlite') {
        console.log('✅ Connecté à la base de données SQLite');
    } else {
        console.log(`✅ Connecté à la base de données ${dialect}`);
    }
    if (adminWasCreated) {
        console.log('✅ Admin créé: admin@timpro.com / admin123');
    } else {
        console.log('ℹ️ Admin présent ou création non confirmée');
    }

    // Afficher les adresses IP locales pour aider à vérifier l'accessibilité réseau
    const nets = os.networkInterfaces();
    const results = {};
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            // skip over non-ipv4 and internal (i.e. 127.0.0.1) addresses
            if (net.family === 'IPv4' && !net.internal) {
                if (!results[name]) results[name] = [];
                results[name].push(net.address);
            }
        }
    }
    console.log('🌐 Adresses réseau détectées (interfaces externes):', results);
});
// Lancement du serveur sur le port dédié

