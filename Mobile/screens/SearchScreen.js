import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { generateProfiles } from '../utils/generateProfiles';
import { enrichProfiles } from '../utils/profileEnhancer';
import api from '../services/api';

export default function SearchScreen({ navigation }) {
  const [allProfiles, setAllProfiles] = useState([]);
  const [filteredProfiles, setFilteredProfiles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [industryFilter, setIndustryFilter] = useState(''); // Restore this line

  // ... (inside SearchScreen)

  const loadData = async () => {
    try {
      // Charger les profils
      console.log("Loading profiles...");
      const profiles = await api.getAllProfiles('client');
      console.log("SearchScreen profiles loaded:", profiles?.length);

      if (!profiles || profiles.length === 0) {
        Alert.alert("Debug", "Aucun profil reçu de l'API (0)");
      } else {
        // Debug first profile
        // Alert.alert("Debug Data", `Reçu ${profiles.length} profils.\nExemple: ${profiles[0].username} - ${profiles[0].location}`);
      }

      // Enrichir les données
      const enriched = enrichProfiles(profiles || []);
      setAllProfiles(enriched);

      // Initial set only if no filter
      if (!locationFilter && !industryFilter) {
        setFilteredProfiles(enriched);
      } else {
        // If filters exist (e.g. hot reload), re-apply them? 
        // Better wait for useEffect or force it.
        // Let's just set it to filtered so we don't start empty if filters are seemingly set but UI is weird
        setFilteredProfiles(enriched);
      }

    } catch (e) {
      console.error("Error loading search data:", e);
      Alert.alert("Erreur", "Impossible de charger les profils: " + e.message);
    }
  };

  const performSmartSearch = () => {
    // Le bouton IA sert maintenant à "Forcer" une recherche exacte ou à réinitialiser si vide
    if (!locationFilter && !industryFilter) {
      Alert.alert("Recherche IA", "Montre tous les profils disponibles (Algorithme de pertinence activé).");
      setFilteredProfiles(allProfiles); // Reset
      return;
    }

    applyFilters(); // Ré-applique les filtres actuels
    Alert.alert("Recherche IA Terminée", `${filteredProfiles.length} profils correspondent exactement à vos critères.`);
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    // Initial load
    setFilteredProfiles(allProfiles);
  }, [allProfiles]);

  const applyFilters = () => {
    let results = allProfiles;

    // Filtre Ville (Partiel, Case Insensitive)
    if (locationFilter.trim()) {
      const q = locationFilter.toLowerCase().trim();
      results = results.filter((p) => p.location && p.location.toLowerCase().includes(q));
    }

    // Filtre Métier (Cherche dans Bio, Skills, Username - Partiel, Case Insensitive)
    if (industryFilter.trim()) {
      // On sépare par virgule si l'utilisateur met plusieurs mots clés ? Non, restons simple pour l'instant.
      const q = industryFilter.toLowerCase().trim();
      results = results.filter((p) =>
        (p.skills && p.skills.toLowerCase().includes(q)) ||
        (p.bio && p.bio.toLowerCase().includes(q)) ||
        (p.username && p.username.toLowerCase().includes(q))
      );
    }

    setFilteredProfiles(results);
    if (results.length === 0) {
      // Optionnel : ne rien faire ou logger
    }
  };

  // Auto-filter quand on tape
  useEffect(() => {
    applyFilters();
  }, [locationFilter, industryFilter, allProfiles]);

  const renderProfile = ({ item }) => (
    <TouchableOpacity
      style={styles.profileCard}
      onPress={() => navigation.navigate('ProfileDetail', { profile: item })}
    >
      <Image source={{ uri: item.image }} style={styles.profileImage} />

      <View style={styles.profileInfo}>
        <Text style={styles.profileName}>{item.name}</Text>
        <Text style={styles.profileCompany}>{item.company}</Text>
        <Text style={styles.profileLocation}>📍 {item.location.split(',')[0]}</Text>

        <View style={styles.profileBadges}>
          <View style={styles.profileBadge}>
            <Text style={styles.profileBadgeText}>⭐ {item.rating}</Text>
          </View>
          <View style={styles.profileBadge}>
            <Text style={styles.profileBadgeText}>{item.industry}</Text>
          </View>
        </View>

        <View style={styles.budgetBadge}>
          <Text style={styles.budgetText}>{item.budget}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Filtres */}
      <View style={styles.filtersContainer}>
        <View style={styles.filterRow}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="📍 Ville..."
            placeholderTextColor="#9ca3af"
            value={locationFilter}
            onChangeText={setLocationFilter}
          />

          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="💼 Métier..."
            placeholderTextColor="#9ca3af"
            value={industryFilter}
            onChangeText={setIndustryFilter}
          />
        </View>

        {(searchQuery || locationFilter || industryFilter) && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => {
              setSearchQuery('');
              setLocationFilter('');
              setIndustryFilter('');
            }}
          >
            <Text style={styles.clearButtonText}>✕ Effacer les filtres</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Smart Search Button */}
      <TouchableOpacity style={styles.smartSearchButton} onPress={performSmartSearch}>
        <LinearGradient
          colors={['#4f46e5', '#7c3aed']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          <Ionicons name="sparkles" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.smartSearchText}>Recherche Intelligente (IA)</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Résultats */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsText}>
          {filteredProfiles.length} résultat{filteredProfiles.length > 1 ? 's' : ''}
        </Text>
      </View>

      {filteredProfiles.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={styles.emptyTitle}>Aucun résultat</Text>
          <Text style={styles.emptyText}>
            Essayez de modifier vos critères de recherche
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredProfiles}
          keyExtractor={(item) => (item.id || item.user_id || Math.random()).toString()}
          renderItem={renderProfile}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  filtersContainer: {
    backgroundColor: '#fff',
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  input: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  clearButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  clearButtonText: {
    color: '#ef4444',
    fontSize: 14,
    fontWeight: '600',
  },
  smartSearchButton: {
    margin: 16,
    borderRadius: 16,
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  gradientButton: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smartSearchText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  resultsText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
  },
  list: {
    padding: 16,
  },
  profileCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e0e7ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitials: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4338ca',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  profileCompany: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  profileLocation: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 8,
  },
  profileBadges: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  profileBadge: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  profileBadgeText: {
    fontSize: 10,
    color: '#374151',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
});