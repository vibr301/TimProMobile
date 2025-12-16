import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { Op } from '@sequelize/core';

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

export async function register(req, res) {
    const { username, email, password, role, gender, age } = req.body;
    if (!username || !email || !password || !role) return res.status(400).json({ error: 'Champs requis manquants' });

    try {
        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({ username, email, password: hash, role, gender, age });
        const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '30d' });
        res.status(201).json({ success: true, token, user: { id: user.id, username: user.username, email: user.email, role: user.role } });
    } catch (e) {
        if (e.name === 'SequelizeUniqueConstraintError') return res.status(400).json({ error: 'Username ou email déjà utilisé' });
        res.status(500).json({ error: 'Erreur création compte' });
    }
}

export async function login(req, res) {
    const { usernameOrEmail, password } = req.body;
    if (!usernameOrEmail || !password) return res.status(400).json({ error: 'Champs requis manquants' });

    try {
        const user = await User.findOne({ where: { [Op.or]: [{ username: usernameOrEmail }, { email: usernameOrEmail }] } });
        if (!user) return res.status(401).json({ error: 'Identifiants incorrects' });

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ error: 'Identifiants incorrects' });

        const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '30d' });
        res.json({ success: true, token, user: { id: user.id, username: user.username, email: user.email, role: user.role, gender: user.gender, age: user.age } });
    } catch (e) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
}
