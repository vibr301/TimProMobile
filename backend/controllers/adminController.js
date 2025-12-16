import { User, Profile, Match } from '../models/index.js';

export const RegisterAdmin = async (req, res) => {
  return res.status(501).json({ message: 'RegisterAdmin non implémenté' });
};

export const LoginAdmin = async (req, res) => {
  return res.status(501).json({ message: 'LoginAdmin non implémenté' });
};

export const getStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalClients = await User.count({ where: { role: 'client' } });
    const totalEntreprises = await User.count({ where: { role: 'entreprise' } });
    const totalProfiles = await Profile.count();
    const totalMatches = await Match.count();
    res.json({ totalUsers, totalClients, totalEntreprises, totalProfiles, totalMatches });
  } catch (e) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const listUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: ['id','username','email','role','gender','age','created_at'], order: [['created_at','DESC']] });
    res.json(users);
  } catch (e) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const listProfiles = async (req, res) => {
  try {
    // joindre user
    const profiles = await Profile.findAll({ include: [{ model: User, as: 'user', attributes: ['username','email','role'] }], order: [['created_at','DESC']] });
    // format proche de timpro admin UI
    const formatted = profiles.map(p => ({ id: p.id, full_name: p.full_name, username: p.user?.username, phone: p.phone, location: p.location, skills: p.skills, created_at: p.created_at }));
    res.json(formatted);
  } catch (e) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const listMatches = async (req, res) => {
  try {
    const matches = await Match.findAll({ order: [['created_at','DESC']] });
    // enrichir avec infos entreprises/clients
    const enriched = await Promise.all(matches.map(async m => {
      const entreprise = await User.findByPk(m.entrepriseId);
      const client = await User.findByPk(m.clientId);
      const profile = await Profile.findOne({ where: { userId: m.clientId } });
      return {
        id: m.id,
        entreprise_username: entreprise?.username,
        entreprise_email: entreprise?.email,
        client_username: client?.username,
        client_email: client?.email,
        client_name: profile?.full_name,
        status: m.status,
        created_at: m.created_at
      };
    }));
    res.json(enriched);
  } catch (e) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const deleteUser = async (req, res) => {
  const id = req.params.id;
  try {
    const u = await User.findByPk(id);
    if (!u) return res.status(404).json({ error: 'Utilisateur introuvable' });
    if (u.role === 'admin') return res.status(403).json({ error: 'Impossible de supprimer un admin' });
    await u.destroy();
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Erreur suppression' });
  }
};
