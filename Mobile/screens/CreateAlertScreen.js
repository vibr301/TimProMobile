import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

export default function CreateAlertScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [industry, setIndustry] = useState('');

  const handleCreateAlert = () => {
    if (!email.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer votre email');
      return;
    }

    Alert.alert(
      '🔔 Alerte créée !',
      `Vous recevrez des notifications sur ${email} quand de nouveaux profils correspondront à vos critères.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Créer une alerte</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Card principale */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🔔</Text>
          </View>

          <Text style={styles.cardTitle}>Restez informé</Text>
          <Text style={styles.cardDescription}>
            Recevez une notification par email dès qu'un nouveau profil correspond
            à vos critères
          </Text>

          {/* Formulaire */}
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email *</Text>
              <TextInput
                style={styles.input}
                placeholder="email@exemple.fr"
                placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Localisation</Text>
              <TextInput
                style={styles.input}
                placeholder="Paris, Lyon, Marseille..."
                placeholderTextColor="#9ca3af"
                value={location}
                onChangeText={setLocation}
              />
              <Text style={styles.hint}>
                Laissez vide pour recevoir tous les profils
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Métier</Text>
              <View style={styles.pickerContainer}>
                <TouchableOpacity
                  style={[
                    styles.pickerOption,
                    industry === '' && styles.pickerOptionActive,
                  ]}
                  onPress={() => setIndustry('')}
                >
                  <Text
                    style={[
                      styles.pickerText,
                      industry === '' && styles.pickerTextActive,
                    ]}
                  >
                    Tous
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.pickerOption,
                    industry === 'Informatique' && styles.pickerOptionActive,
                  ]}
                  onPress={() => setIndustry('Informatique')}
                >
                  <Text
                    style={[
                      styles.pickerText,
                      industry === 'Informatique' && styles.pickerTextActive,
                    ]}
                  >
                    💻 Informatique
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.pickerOption,
                    industry === 'Cybersécurité' && styles.pickerOptionActive,
                  ]}
                  onPress={() => setIndustry('Cybersécurité')}
                >
                  <Text
                    style={[
                      styles.pickerText,
                      industry === 'Cybersécurité' && styles.pickerTextActive,
                    ]}
                  >
                    🔒 Cybersécurité
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.pickerOption,
                    industry === 'Réseaux & Infrastructure' &&
                      styles.pickerOptionActive,
                  ]}
                  onPress={() => setIndustry('Réseaux & Infrastructure')}
                >
                  <Text
                    style={[
                      styles.pickerText,
                      industry === 'Réseaux & Infrastructure' &&
                        styles.pickerTextActive,
                    ]}
                  >
                    🌐 Réseaux
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Bouton */}
          <TouchableOpacity
            style={styles.createButton}
            onPress={handleCreateAlert}
          >
            <Text style={styles.createButtonText}>✨ Créer l'alerte</Text>
          </TouchableOpacity>
        </View>

        {/* Info supplémentaire */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Comment ça marche ?</Text>
          <View style={styles.infoList}>
            <View style={styles.infoItem}>
              <Text style={styles.infoBullet}>1.</Text>
              <Text style={styles.infoText}>
                Définissez vos critères de recherche
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoBullet}>2.</Text>
              <Text style={styles.infoText}>
                Recevez un email dès qu'un profil correspond
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoBullet}>3.</Text>
              <Text style={styles.infoText}>
                Consultez directement le profil depuis votre email
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backIcon: {
    fontSize: 24,
    color: '#1f2937',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 20,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#eef2ff',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
  icon: {
    fontSize: 40,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  form: {
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#1f2937',
  },
  hint: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 6,
  },
  pickerContainer: {
    gap: 8,
  },
  pickerOption: {
    backgroundColor: '#f9fafb',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  pickerOptionActive: {
    backgroundColor: '#eef2ff',
    borderColor: '#6366f1',
  },
  pickerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  pickerTextActive: {
    color: '#6366f1',
  },
  createButton: {
    backgroundColor: '#6366f1',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  infoList: {
    gap: 12,
  },
  infoItem: {
    flexDirection: 'row',
    gap: 12,
  },
  infoBullet: {
    width: 24,
    height: 24,
    backgroundColor: '#eef2ff',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6366f1',
    textAlign: 'center',
    lineHeight: 24,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
});