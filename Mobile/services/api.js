// services/api.js
import AsyncStorage from '@react-native-async-storage/async-storage';


const API_URL = "http://10.2.157.122:3000/api";

class API {
  constructor() {
    this.baseURL = API_URL;
  }

  async getToken() {
    try {
      return await AsyncStorage.getItem('timpro_token');
    } catch (error) {
      console.error('Erreur récupération token:', error);
      return null;
    }
  }

  async getHeaders() {
    const token = await this.getToken();
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    };
  }

  // AUTHENTIFICATION
  async register(data) {
    try {
      const response = await fetch(`${this.baseURL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Erreur lors de l\'inscription');
      }

      // Sauvegarder le token
      if (result.token) {
        await AsyncStorage.setItem('timpro_token', result.token);
        await AsyncStorage.setItem('timpro_user', JSON.stringify(result.user));
      }

      return result;
    } catch (error) {
      console.error('Erreur register:', error);
      throw error;
    }
  }

  async login(data) {
    try {
      const response = await fetch(`${this.baseURL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const text = await response.text();
      try {
        const result = JSON.parse(text);
        if (!response.ok) {
          throw new Error(result.error || 'Erreur lors de la connexion');
        }

        // Sauvegarder le token
        if (result.token) {
          await AsyncStorage.setItem('timpro_token', result.token);
          await AsyncStorage.setItem('timpro_user', JSON.stringify(result.user));
        }

        return result;
      } catch (e) {
        console.error("API Response was not JSON:", text);
        throw new Error("Erreur serveur (réponse invalide): " + text.substring(0, 50));
      }
    } catch (error) {
      console.error('Erreur login:', error);
      throw error;
    }
  }

  // PROFILS
  async saveProfile(profileData) {
    try {
      const headers = await this.getHeaders();
      const response = await fetch(`${this.baseURL}/profiles`, {
        method: 'POST',
        headers,
        body: JSON.stringify(profileData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Erreur lors de la sauvegarde du profil');
      }

      return result;
    } catch (error) {
      console.error('Erreur saveProfile:', error);
      throw error;
    }
  }

  async getProfile(userId) {
    try {
      const headers = await this.getHeaders();
      const response = await fetch(`${this.baseURL}/profiles/${userId}`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la récupération du profil');
      }

      return await response.json();
    } catch (error) {
      console.error('Erreur getProfile:', error);
      throw error;
    }
  }

  async getAllProfiles(role = 'client') {
    try {
      // Si je suis une entreprise, je veux voir les clients
      // Si je suis un client, je ne vois rien (ou les entreprises)
      const headers = await this.getHeaders();
      const response = await fetch(`${this.baseURL}/profiles?role=${role}`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la récupération des profils');
      }

      return await response.json();
    } catch (error) {
      console.error('Erreur getAllProfiles:', error);
      throw error;
    }
  }

  async uploadCV(file) {
    try {
      const headers = await this.getHeaders();
      // Remove Content-Type header to let browser/fetch set it with boundary
      delete headers['Content-Type'];

      const formData = new FormData();
      formData.append('cv', {
        uri: file.uri,
        name: file.name || 'cv.pdf',
        type: file.mimeType || 'application/pdf',
      });

      const response = await fetch(`${this.baseURL}/profiles/upload-cv`, {
        method: 'POST',
        headers,
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'upload du CV');
      }

      return await response.json();
    } catch (error) {
      console.error('Erreur uploadCV:', error);
      throw error;
    }
  }

  // MATCHES
  async createMatch(clientId) {
    try {
      const headers = await this.getHeaders();
      const response = await fetch(`${this.baseURL}/matches`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ clientId }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Erreur lors de la création du match');
      }

      return result;
    } catch (error) {
      console.error('Erreur createMatch:', error);
      throw error;
    }
  }

  async getEntrepriseMatches() {
    try {
      const headers = await this.getHeaders();
      const response = await fetch(`${this.baseURL}/matches/entreprise`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la récupération des matches');
      }

      return await response.json();
    } catch (error) {
      console.error('Erreur getEntrepriseMatches:', error);
      throw error;
    }
  }

  async getClientMatches() {
    try {
      const headers = await this.getHeaders();
      const response = await fetch(`${this.baseURL}/matches/client`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la récupération des matches');
      }

      return await response.json();
    } catch (error) {
      console.error('Erreur getClientMatches:', error);
      throw error;
    }
  }

  // ENTREPRISE STATS
  async getCompanyStats() {
    try {
      const headers = await this.getHeaders();
      // Backend mounts companyRoutes at '/company', NOT '/api/company'
      // We need to strip '/api' from baseURL or just replace it.
      const rootURL = this.baseURL.replace('/api', '');

      console.log(`Fetching stats from: ${rootURL}/company/me/stats`);

      const response = await fetch(`${rootURL}/company/me/stats`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        console.warn('Stats endpoint returned ' + response.status);
        return { offers: 0, views: 0, recruits: 0 };
      }

      return await response.json();
    } catch (error) {
      console.error('Erreur getCompanyStats:', error);
      return { offers: 0, views: 0, recruits: 0 };
    }
  }
}

export default new API();