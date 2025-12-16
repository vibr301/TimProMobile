
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Image,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import { enrichProfiles } from '../utils/profileEnhancer';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ onLogout }) {
  const [profiles, setProfiles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const clientProfiles = await api.getAllProfiles('client');
      // Enrichir (photos, bios si vides)
      const enriched = enrichProfiles(clientProfiles || []);

      const myMatches = await api.getEntrepriseMatches();
      setMatches(myMatches || []);

      // Filtrer ceux déjà matchés
      // On compare toujours les User IDs
      const alreadyMatchedUserIds = new Set(myMatches.map(m => m.clientId || (m.client && m.client.id)));

      const available = enriched.filter(p => {
        // Le profil a un userId (foreign key) ou si c'est un User object, son id.
        // On évite d'utiliser p.id si c'est l'ID du profil distinct de l'ID User.
        const profileUserId = p.userId || p.user_id || (p.user && p.user.id);
        return profileUserId && !alreadyMatchedUserIds.has(profileUserId);
      });

      setProfiles(available);
      setCurrentIndex(0);

    } catch (error) {
      console.error('Erreur chargement données:', error);
      Alert.alert('Erreur', 'Impossible de charger les candidats');
    } finally {
      setLoading(false);
    }
  };

  const handleSwipe = async (direction) => {
    if (currentIndex >= profiles.length) return;

    const currentProfile = profiles[currentIndex];

    if (direction === 'like') {
      const targetId = currentProfile.userId || currentProfile.user_id || (currentProfile.user && currentProfile.user.id) || currentProfile.id;
      try {
        await api.createMatch(targetId);
        // Petit feedback visuel ou juste on passe au suivant
      } catch (e) {
        if (e.message && (e.message.includes('déjà existant') || e.message.includes('already exists'))) {
          console.log("Match déjà existant, on ignore.");
        } else {
          console.error("Erreur match", e);
        }
      }
    }

    // Passer au suivant
    setCurrentIndex(prev => prev + 1);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6366f1" />
        <Text style={{ marginTop: 10, color: '#666' }}>Recherche de talents...</Text>
      </View>
    );
  }

  // Si plus de profils
  if (currentIndex >= profiles.length) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>TimPro</Text>
          <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={24} color="#ef4444" />
          </TouchableOpacity>
        </View>
        <View style={styles.emptyContainer}>
          <View style={[styles.avatar, { backgroundColor: '#e5e7eb' }]}>
            <Ionicons name="search" size={40} color="#9ca3af" />
          </View>
          <Text style={styles.emptyText}>Plus de profils disponibles pour le moment.</Text>
          <TouchableOpacity style={styles.refreshButton} onPress={loadData}>
            <Text style={styles.refreshButtonText}>Recharger</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const profile = profiles[currentIndex];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TimPro</Text>
        <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color="#ef4444" />
        </TouchableOpacity>
      </View>

      <View style={styles.deckContainer}>
        {/* Carte Principale */}
        <View style={styles.card}>
          <Image
            source={{ uri: profile.image }}
            style={styles.cardImage}
            resizeMode="cover"
          />

          <View style={styles.cardOverlay}>
            <View style={styles.cardTextContainer}>
              <Text style={styles.cardName}>{profile.username}, {profile.age || 25}</Text>
              <Text style={styles.cardJob}>{profile.bio?.split('.')[0] || "Candidat"}</Text>
              <Text style={styles.cardLocation}>📍 {profile.location}</Text>
            </View>

            <View style={styles.skillsContainer}>
              {profile.skills?.split(',').slice(0, 3).map((skill, index) => (
                <View key={index} style={styles.skillTag}>
                  <Text style={styles.skillText}>{skill.trim()}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Boutons d'action style Tinder */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={[styles.actionButton, styles.passButton]} onPress={() => handleSwipe('pass')}>
            <Ionicons name="close" size={40} color="#ef4444" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.likeButton]} onPress={() => handleSwipe('like')}>
            <Ionicons name="heart" size={40} color="#10b981" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 10,
    paddingHorizontal: 20,
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#6366f1' }, // Style plus moderne
  logoutButton: { padding: 8, backgroundColor: '#fff', borderRadius: 20, shadowColor: '#000', shadowOpacity: 0.1, elevation: 2 },

  deckContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -20, // Remonter un peu la carte
  },
  card: {
    width: width * 0.9,
    height: height * 0.65,
    borderRadius: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 20,
    paddingBottom: 30, // Espace pour le bas
    backgroundColor: 'rgba(0,0,0,0.4)', // Dégradé sombre pour lisibilité
  },
  cardTextContainer: { marginBottom: 10 },
  cardName: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 4, textShadowColor: 'rgba(0,0,0,0.75)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3 },
  cardJob: { fontSize: 18, color: '#e5e7eb', marginBottom: 4, fontWeight: '500' },
  cardLocation: { fontSize: 14, color: '#d1d5db' },

  skillsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  skillTag: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  skillText: { color: '#fff', fontSize: 12, fontWeight: '600' },

  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    gap: 40,
  },
  actionButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  passButton: { borderWidth: 1, borderColor: '#fee2e2' },
  likeButton: { borderWidth: 1, borderColor: '#d1fae5' },

  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  avatar: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  emptyText: { fontSize: 16, color: '#4b5563', marginBottom: 20 },
  refreshButton: { backgroundColor: '#6366f1', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  refreshButtonText: { color: '#fff', fontWeight: 'bold' },
});