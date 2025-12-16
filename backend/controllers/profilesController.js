import { Profile, User } from '../models/index.js';

export async function upsertProfile(req, res) {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Authentification requise' });

    const { fullName, phone, location, bio, skills, experience, availability } = req.body;
    if (!fullName || !phone || !location) return res.status(400).json({ error: 'Nom, téléphone et localisation requis' });

    try {
        const [profile, created] = await Profile.upsert({ userId, full_name: fullName, phone, location, bio, skills, experience, availability }, { returning: true });
        res.json({ success: true, message: created ? 'Profil créé' : 'Profil mis à jour' });
    } catch (e) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
}

export async function getProfile(req, res) {
    let userId = req.params.userId;
    if (userId === 'me') {
        userId = req.user?.id;
    }
    if (!userId) return res.status(401).json({ error: 'Non authentifié' });

    try {
        const profile = await Profile.findOne({ where: { userId }, include: [{ model: User, as: 'user', attributes: ['username', 'email', 'role'] }] });
        res.json(profile || null);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Erreur serveur' });
    }
}

export async function listProfiles(req, res) {
    const role = req.query.role || 'client';
    try {
        const profiles = await Profile.findAll({ include: [{ model: User, as: 'user', where: { role }, attributes: ['username', 'email', 'role', 'gender', 'age'] }], order: [['created_at', 'DESC']] });
        res.json(profiles);
    } catch (e) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
}
export async function uploadCV(req, res) {
    const userId = req.user?.id;
    if (!req.file) return res.status(400).json({ error: 'Aucun fichier reçu' });

    try {
        const cvUrl = req.file.path.replace(/\\/g, '/'); // Normalize path
        const [profile] = await Profile.upsert({ userId, cv_url: cvUrl }, { returning: true });
        res.json({ success: true, cv_url: cvUrl });
    } catch (e) {
        console.error("Upload CV Error:", e);
        res.status(500).json({ error: 'Erreur lors de la sauvegarde du CV' });
    }
}
