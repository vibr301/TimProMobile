import { Match, Profile, User } from '../models/index.js';

export async function createMatch(req, res) {
    const entrepriseId = req.user?.id;
    if (req.user?.role !== 'entreprise') return res.status(403).json({ error: 'Seules les entreprises peuvent créer des matches' });
    const { clientId } = req.body;
    try {
        const m = await Match.create({ entrepriseId, clientId });
        res.status(201).json({ success: true, matchId: m.id });
    } catch (e) {
        if (e.name === 'SequelizeUniqueConstraintError') return res.status(400).json({ error: 'Match déjà existant' });
        res.status(500).json({ error: 'Erreur création match' });
    }
}

export async function getMatchesForEntreprise(req, res) {
    const entrepriseId = req.user?.id;
    try {
        const matches = await Match.findAll({ where: { entrepriseId }, include: [{ model: User, as: 'client', attributes: ['username','email'] }] });
        res.json(matches);
    } catch (e) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
}

export async function getMatchesForClient(req, res) {
    const clientId = req.user?.id;
    try {
        const matches = await Match.findAll({ where: { clientId }, include: [{ model: User, as: 'entreprise', attributes: ['username','email'] }] });
        res.json(matches);
    } catch (e) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
}
