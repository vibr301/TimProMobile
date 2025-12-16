// services/database.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const DB_KEYS = {
  PROFILES: 'timpro_profiles',
  MATCHES: 'timpro_matches',
};

const database = {
  // ============================================
  // GESTION DES PROFILS CLIENTS
  // ============================================
  
  // Ajouter ou mettre à jour un profil client
  saveProfile: async (profile) => {
    try {
      const profiles = await database.getAllProfiles();
      
      // Vérifier si le profil existe déjà
      const existingIndex = profiles.findIndex(p => p.userId === profile.userId);
      
      if (existingIndex !== -1) {
        // Mettre à jour le profil existant
        profiles[existingIndex] = {
          ...profiles[existingIndex],
          ...profile,
          updatedAt: new Date().toISOString(),
        };
      } else {
        // Ajouter un nouveau profil
        profiles.push({
          ...profile,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
      
      await AsyncStorage.setItem(DB_KEYS.PROFILES, JSON.stringify(profiles));
      console.log('✅ Profil sauvegardé:', profile.username);
      return { success: true, profile: profiles[existingIndex] || profiles[profiles.length - 1] };
    } catch (error) {
      console.error('❌ Erreur sauvegarde profil:', error);
      return { success: false, error: error.message };
    }
  },

  // Récupérer tous les profils clients
  getAllProfiles: async () => {
    try {
      const data = await AsyncStorage.getItem(DB_KEYS.PROFILES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('❌ Erreur récupération profils:', error);
      return [];
    }
  },

  // Récupérer un profil par userId
  getProfileByUserId: async (userId) => {
    try {
      const profiles = await database.getAllProfiles();
      return profiles.find(p => p.userId === userId) || null;
    } catch (error) {
      console.error('❌ Erreur récupération profil:', error);
      return null;
    }
  },

  // Récupérer les profils par rôle (client ou entreprise)
  getProfilesByRole: async (role) => {
    try {
      const profiles = await database.getAllProfiles();
      return profiles.filter(p => p.role === role);
    } catch (error) {
      console.error('❌ Erreur récupération profils par rôle:', error);
      return [];
    }
  },

  // Supprimer un profil
  deleteProfile: async (userId) => {
    try {
      const profiles = await database.getAllProfiles();
      const filtered = profiles.filter(p => p.userId !== userId);
      await AsyncStorage.setItem(DB_KEYS.PROFILES, JSON.stringify(filtered));
      console.log('✅ Profil supprimé:', userId);
      return { success: true };
    } catch (error) {
      console.error('❌ Erreur suppression profil:', error);
      return { success: false, error: error.message };
    }
  },

  // ============================================
  // GESTION DES MATCHES
  // ============================================

  // Créer un match entre une entreprise et un client
  createMatch: async (entrepriseId, clientId) => {
    try {
      const matches = await database.getAllMatches();
      
      // Vérifier si le match existe déjà
      const exists = matches.find(
        m => m.entrepriseId === entrepriseId && m.clientId === clientId
      );
      
      if (exists) {
        console.log('ℹ️ Match déjà existant');
        return { success: true, match: exists };
      }
      
      const newMatch = {
        id: Date.now().toString(),
        entrepriseId,
        clientId,
        createdAt: new Date().toISOString(),
        status: 'pending', // pending, accepted, rejected
      };
      
      matches.push(newMatch);
      await AsyncStorage.setItem(DB_KEYS.MATCHES, JSON.stringify(matches));
      console.log('✅ Match créé');
      return { success: true, match: newMatch };
    } catch (error) {
      console.error('❌ Erreur création match:', error);
      return { success: false, error: error.message };
    }
  },

  // Récupérer tous les matches
  getAllMatches: async () => {
    try {
      const data = await AsyncStorage.getItem(DB_KEYS.MATCHES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('❌ Erreur récupération matches:', error);
      return [];
    }
  },

  // Récupérer les matches d'une entreprise
  getMatchesByEntreprise: async (entrepriseId) => {
    try {
      const matches = await database.getAllMatches();
      const entrepriseMatches = matches.filter(m => m.entrepriseId === entrepriseId);
      
      // Récupérer les profils des clients matchés
      const profiles = await database.getAllProfiles();
      return entrepriseMatches.map(match => {
        const clientProfile = profiles.find(p => p.userId === match.clientId);
        return {
          ...match,
          clientProfile,
        };
      });
    } catch (error) {
      console.error('❌ Erreur récupération matches entreprise:', error);
      return [];
    }
  },

  // Récupérer les matches d'un client
  getMatchesByClient: async (clientId) => {
    try {
      const matches = await database.getAllMatches();
      const clientMatches = matches.filter(m => m.clientId === clientId);
      
      // Récupérer les profils des entreprises matchées
      const profiles = await database.getAllProfiles();
      return clientMatches.map(match => {
        const entrepriseProfile = profiles.find(p => p.userId === match.entrepriseId);
        return {
          ...match,
          entrepriseProfile,
        };
      });
    } catch (error) {
      console.error('❌ Erreur récupération matches client:', error);
      return [];
    }
  },

  // Mettre à jour le statut d'un match
  updateMatchStatus: async (matchId, status) => {
    try {
      const matches = await database.getAllMatches();
      const index = matches.findIndex(m => m.id === matchId);
      
      if (index !== -1) {
        matches[index].status = status;
        matches[index].updatedAt = new Date().toISOString();
        await AsyncStorage.setItem(DB_KEYS.MATCHES, JSON.stringify(matches));
        console.log('✅ Statut match mis à jour:', status);
        return { success: true, match: matches[index] };
      }
      
      return { success: false, error: 'Match non trouvé' };
    } catch (error) {
      console.error('❌ Erreur mise à jour match:', error);
      return { success: false, error: error.message };
    }
  },

  // ============================================
  // UTILITAIRES
  // ============================================

  // Effacer toute la base de données (pour debug)
  clearAll: async () => {
    try {
      await AsyncStorage.removeItem(DB_KEYS.PROFILES);
      await AsyncStorage.removeItem(DB_KEYS.MATCHES);
      console.log('✅ Base de données effacée');
      return { success: true };
    } catch (error) {
      console.error('❌ Erreur effacement base:', error);
      return { success: false, error: error.message };
    }
  },

  // Afficher toutes les données (pour debug)
  debugPrint: async () => {
    try {
      const profiles = await database.getAllProfiles();
      const matches = await database.getAllMatches();
      console.log('📊 DEBUG DATABASE:');
      console.log('Profils:', profiles);
      console.log('Matches:', matches);
    } catch (error) {
      console.error('❌ Erreur debug:', error);
    }
  },
};

export default database;