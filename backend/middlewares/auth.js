import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export async function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    // console.log("🔐 Auth Middleware: Checking token...", token ? "Present" : "Missing");

    if (!token) return res.status(401).json({ error: 'Token manquant' });

    try {
        const payload = jwt.verify(token, JWT_SECRET);
        // console.log("🔐 Auth Middleware: Token Valid. Payload:", payload);

        // attache l'utilisateur minimal
        const user = await User.findByPk(payload.id);

        if (!user) {
            console.error("🔐 Auth Middleware: User not found for ID", payload.id);
            return res.status(401).json({ error: 'Utilisateur introuvable' });
        }

        req.user = { id: user.id, username: user.username, role: user.role };
        // console.log("🔐 Auth Middleware: User attached:", req.user.username);
        next();
    } catch (e) {
        console.error("🔐 Auth Middleware: Verification Failed:", e.message);
        return res.status(403).json({ error: 'Token invalide' });
    }
}

export function isAdmin(req, res, next) {
    if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Accès refusé - Admin uniquement' });
    next();
}
