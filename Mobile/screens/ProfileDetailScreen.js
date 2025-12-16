
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileDetailScreen({ route, navigation }) {
  const { profile } = route.params || {};

  if (!profile) return null;

  const contactEmail = () => {
    if (profile.email) Linking.openURL(`mailto:${profile.email}`);
  };

  const contactPhone = () => {
    if (profile.phone) Linking.openURL(`tel:${profile.phone}`);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: profile.image }} style={styles.profileImage} />
          <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.name}>{profile.username || "Candidat"}</Text>
          <Text style={styles.job}>{profile.bio?.split('.')[0] || "Aucun titre"}</Text>

          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={16} color="#6b7280" />
            <Text style={styles.location}>{profile.location || "Non renseigné"}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>À propos</Text>
            <Text style={styles.sectionText}>
              {profile.bio || "Aucune description disponible pour ce candidat."}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Compétences</Text>
            <View style={styles.skillsContainer}>
              {(profile.skills || profile.competences || "").split(',').map((skill, i) => (
                <View key={i} style={styles.skillBadge}>
                  <Text style={styles.skillText}>{skill.trim()}</Text>
                </View>
              ))}
            </View>
          </View>

          {profile.experiences && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Expérience</Text>
              <Text style={styles.sectionText}>{profile.experiences}</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.footer}>
        <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]} onPress={contactEmail}>
          <Ionicons name="mail-outline" size={20} color="#6366f1" />
          <Text style={styles.secondaryButtonText}>Email</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.primaryButton]} onPress={contactPhone}>
          <LinearGradient
            colors={['#6366f1', '#4f46e5']}
            style={styles.gradient}
          >
            <Ionicons name="call-outline" size={20} color="#fff" />
            <Text style={styles.primaryButtonText}>Appeler</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingBottom: 100 },
  imageContainer: {
    height: 300,
    width: '100%',
    backgroundColor: '#e0e7ff',
  },
  profileImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 8,
    borderRadius: 20,
  },
  infoContainer: {
    padding: 24,
    marginTop: -20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  name: { fontSize: 28, fontWeight: 'bold', color: '#1f2937', marginBottom: 4 },
  job: { fontSize: 18, color: '#4f46e5', fontWeight: '600', marginBottom: 8 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  location: { color: '#6b7280', marginLeft: 4 },
  divider: { height: 1, backgroundColor: '#f3f4f6', marginBottom: 20 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1f2937', marginBottom: 12 },
  sectionText: { fontSize: 16, color: '#4b5563', lineHeight: 24 },
  skillsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  skillBadge: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  skillText: { color: '#374151', fontSize: 14, fontWeight: '500' },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    padding: 16,
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  secondaryButton: {
    backgroundColor: '#e0e7ff',
  },
  secondaryButtonText: { color: '#6366f1', fontWeight: 'bold', marginLeft: 8 },
  primaryButton: {
    overflow: 'hidden',
  },
  gradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  primaryButtonText: { color: '#fff', fontWeight: 'bold', marginLeft: 8 },
});