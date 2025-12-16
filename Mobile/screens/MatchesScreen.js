
import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Image, TouchableOpacity, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import api from '../services/api';
import { enrichProfile } from '../utils/profileEnhancer';
import { Ionicons } from '@expo/vector-icons';

export default function MatchesScreen({ navigation }) {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadMatches();
    }, [])
  );

  const loadMatches = async () => {
    try {
      const data = await api.getEntrepriseMatches();

      const processed = (data || []).map(m => {
        // Si le backend renvoie m.client (objet) ou juste des champs à plat
        let clientData = m.client || {};
        // Si le backend a renvoyé des ID au lieu d'objets, ou structure différente, on sécurise
        if (!clientData.id && !clientData.username && m.clientId) {
          // Fallback si on a juste l'ID (on pourrait fetcher le profil ici si besoin, 
          // mais pour l'instant on mock/enrichit ce qu'on a)
          clientData = { id: m.clientId, username: "Candidat", email: "..." };
        }

        return {
          ...m,
          client: enrichProfile(clientData)
        };
      });

      setMatches(processed);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMatches();
  };

  const openProfile = (client) => {
    if (!client) return;
    // On navigue vers le détail
    navigation.navigate('ProfileDetail', { profile: client });
  };

  const renderMatch = ({ item }) => {
    const client = item.client;
    if (!client) return null;

    return (
      <TouchableOpacity style={styles.card} onPress={() => openProfile(client)}>
        <Image
          source={{ uri: client.image }}
          style={styles.avatar}
        />
        <View style={styles.info}>
          <Text style={styles.name}>{client.username}</Text>
          <Text style={styles.subtext}>{client.bio?.substring(0, 50)}...</Text>
          <Text style={styles.status}>Matché le {new Date(item.created_at || item.createdAt || Date.now()).toLocaleDateString()}</Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#ccc" />
      </TouchableOpacity>
    );
  };

  if (loading && !refreshing) {
    return <View style={styles.loadingContainer}><ActivityIndicator size="large" color="#6366f1" /></View>;
  }

  return (
    <View style={styles.container}>
      {/* Header simple intégré */}
      <View style={styles.header}>
        <Text style={styles.title}>Mes Matches ({matches.length})</Text>
      </View>

      <FlatList
        data={matches}
        keyExtractor={(item) => (item.id || Math.random()).toString()}
        renderItem={renderMatch}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="heart-dislike-outline" size={50} color="#9ca3af" />
            <Text style={styles.emptyText}>Aucun match pour le moment.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: {
    paddingTop: 60,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1f2937' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 16 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, elevation: 2
  },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 15, backgroundColor: '#e0e7ff' },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#1f2937' },
  subtext: { fontSize: 14, color: '#6b7280' },
  status: { fontSize: 12, color: '#9ca3af', marginTop: 4 },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  emptyText: { marginTop: 10, color: '#6b7280', fontSize: 16 }
});