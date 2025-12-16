import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export default function LoginScreen({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);

  // États pour connexion
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // États pour inscription
  const [signupUsername, setSignupUsername] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [role, setRole] = useState('client');

  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!loginUsername || !loginPassword) {
      Alert.alert('Erreur', 'Tous les champs sont requis');
      return;
    }

    try {
      setLoading(true);

      const res = await api.login({
        usernameOrEmail: loginUsername,
        password: loginPassword,
      });

      if (res.success) {
        await AsyncStorage.setItem('timpro_token', res.token);
        await AsyncStorage.setItem('timpro_user', JSON.stringify(res.user));
        onLogin(res);
      } else {
        Alert.alert('Erreur', 'Identifiants incorrects');
      }
    } catch (err) {
      Alert.alert('Erreur', err.message || 'Erreur connexion');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!signupUsername || !signupEmail || !signupPassword) {
      Alert.alert('Erreur', 'Tous les champs sont requis');
      return;
    }

    if (!signupEmail.toLowerCase().endsWith('@gmail.com')) {
      Alert.alert('Erreur', "L'email doit finir par @gmail.com");
      return;
    }

    try {
      setLoading(true);

      const res = await api.register({
        username: signupUsername,
        email: signupEmail,
        password: signupPassword,
        role: role,
        gender: 'autre',
        age: 25,
      });

      if (res.token) {
        await AsyncStorage.setItem('timpro_token', res.token);
        await AsyncStorage.setItem('timpro_user', JSON.stringify(res.user));
        Alert.alert('Succès', 'Compte créé avec succès !', [
          { text: 'OK', onPress: () => onLogin(res) }
        ]);
      }
    } catch (err) {
      Alert.alert('Erreur', err.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={['#2563EB', '#4338CA']} // Blue-600 to Indigo-700
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.card}>
              <Text style={styles.title}>
                {isLogin ? 'Connexion' : 'Inscription'}
              </Text>

              {isLogin ? (
                // --- LOGIN FORM ---
                <View>
                  <TextInput
                    style={styles.input}
                    placeholder="Nom d'utilisateur ou email"
                    placeholderTextColor="#9ca3af"
                    value={loginUsername}
                    onChangeText={setLoginUsername}
                    autoCapitalize="none"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Mot de passe"
                    placeholderTextColor="#9ca3af"
                    value={loginPassword}
                    onChangeText={setLoginPassword}
                    secureTextEntry
                  />

                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleLogin}
                    disabled={loading}
                  >
                    <Text style={styles.buttonText}>
                      {loading ? 'Connexion...' : 'Se connecter'}
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.footer}>
                    <Text style={styles.footerText}>Pas encore inscrit ? </Text>
                    <TouchableOpacity onPress={() => setIsLogin(false)}>
                      <Text style={styles.linkText}>Créer un compte</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                // --- SIGNUP FORM ---
                <View>
                  <TextInput
                    style={styles.input}
                    placeholder="Nom d'utilisateur"
                    placeholderTextColor="#9ca3af"
                    value={signupUsername}
                    onChangeText={setSignupUsername}
                    autoCapitalize="none"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Email (@gmail.com)"
                    placeholderTextColor="#9ca3af"
                    value={signupEmail}
                    onChangeText={setSignupEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Mot de passe"
                    placeholderTextColor="#9ca3af"
                    value={signupPassword}
                    onChangeText={setSignupPassword}
                    secureTextEntry
                  />

                  <View style={styles.roleContainer}>
                    <Text style={[styles.roleLabel, { marginBottom: 5 }]}>Vous êtes :</Text>
                    <View style={styles.roleButtons}>
                      <TouchableOpacity
                        style={[styles.roleButton, role === 'client' && styles.roleButtonActive]}
                        onPress={() => setRole('client')}
                      >
                        <Text style={[styles.roleButtonText, role === 'client' && styles.roleButtonTextActive]}>👤 Client</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.roleButton, role === 'entreprise' && styles.roleButtonActive]}
                        onPress={() => setRole('entreprise')}
                      >
                        <Text style={[styles.roleButtonText, role === 'entreprise' && styles.roleButtonTextActive]}>🏢 Entreprise</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleSignup}
                    disabled={loading}
                  >
                    <Text style={styles.buttonText}>
                      {loading ? 'Inscription...' : 'Créer un compte'}
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.footer}>
                    <Text style={styles.footerText}>Déjà un compte ? </Text>
                    <TouchableOpacity onPress={() => setIsLogin(true)}>
                      <Text style={styles.linkText}>Se connecter</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'left',
    color: '#1f2937',
  },
  input: {
    width: '100%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
    color: '#1f2937',
  },
  button: {
    backgroundColor: '#2563EB', // Blue-600
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    color: '#374151',
    fontSize: 14,
  },
  linkText: {
    color: '#4F46E5', // Indigo-600
    fontWeight: '600',
    fontSize: 14,
  },
  roleContainer: {
    marginBottom: 16,
  },
  roleLabel: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
  roleButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  roleButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
  roleButtonActive: {
    borderColor: '#2563EB',
    backgroundColor: '#eff6ff',
  },
  roleButtonText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  roleButtonTextActive: {
    color: '#2563EB',
    fontWeight: '600',
  }
});