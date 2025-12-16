
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    ActivityIndicator,
    Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import api from '../services/api';

export default function ClientProfileScreen({ user, onLogout }) {
    const [loading, setLoading] = useState(false);
    const [cvData, setCvData] = useState({
        nom: "",
        prenom: "",
        email: "",
        phone: "",
        adresse: "",
        experiences: "",
        competences: "",
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        setLoading(true);
        try {
            // Utiliser l'ID de l'utilisateur s'il est disponible, sinon 'me'
            const targetId = user?.id || 'me';
            const profile = await api.getProfile(targetId);
            if (profile) {
                setCvData({
                    nom: profile.nom || profile.full_name || "",
                    prenom: profile.prenom || "",
                    email: profile.email || user.email || "",
                    phone: profile.phone || "",
                    adresse: profile.adresse || profile.location || "",
                    experiences: profile.experiences || profile.experience || "",
                    competences: profile.competences || profile.skills || "",
                });
            }
        } catch (error) {
            console.error("Erreur de chargement du profil", error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (name, value) => {
        setCvData(prev => ({ ...prev, [name]: value }));
    };

    const pickDocument = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                copyToCacheDirectory: true,
            });

            if (result.canceled === false && result.assets && result.assets.length > 0) {
                const file = result.assets[0];
                setCvData(prev => ({ ...prev, cvFile: file }));
                Alert.alert("Fichier sélectionné", `Fichier ${file.name} prêt.`);
            }
        } catch (err) {
            console.error("Erreur picker", err);
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            // Sauvegarde des infos textes
            // MAPPING IMPORTANT: Le backend attend fullName, phone, location, bio, skills, experience
            const payload = {
                fullName: `${cvData.nom} ${cvData.prenom}`.trim(),
                phone: cvData.phone,
                location: cvData.adresse,
                bio: cvData.experiences, // On utilise experiences comme bio ou on concatène
                experience: cvData.experiences,
                skills: cvData.competences,
                availability: "Immédiate" // Valeur par défaut si non gérée
            };

            await api.saveProfile(payload);

            // Si un fichier est sélectionné, on l'upload
            if (cvData.cvFile) {
                await api.uploadCV(cvData.cvFile);
            }

            Alert.alert("Succès", "Votre profil et CV ont été mis à jour.");
        } catch (error) {
            console.error(error);
            Alert.alert("Erreur", "Impossible de sauvegarder le profil.");
        } finally {
            setLoading(false);
        }
    };

    if (loading && !cvData.email) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#6366f1" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Mon Profil Candidat</Text>
                <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={24} color="#ef4444" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>Informations Personnelles</Text>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Nom</Text>
                    <TextInput
                        style={styles.input}
                        value={cvData.nom}
                        onChangeText={(t) => handleChange('nom', t)}
                        placeholder="Votre nom"
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Prénom</Text>
                    <TextInput
                        style={styles.input}
                        value={cvData.prenom}
                        onChangeText={(t) => handleChange('prenom', t)}
                        placeholder="Votre prénom"
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={[styles.input, styles.disabledInput]}
                        value={cvData.email}
                        editable={false}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Téléphone</Text>
                    <TextInput
                        style={styles.input}
                        value={cvData.phone}
                        onChangeText={(t) => handleChange('phone', t)}
                        placeholder="06 00 00 00 00"
                        keyboardType="phone-pad"
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Adresse</Text>
                    <TextInput
                        style={styles.input}
                        value={cvData.adresse}
                        onChangeText={(t) => handleChange('adresse', t)}
                        placeholder="Paris, France"
                    />
                </View>

                <Text style={styles.sectionTitle}>CV & Compétences</Text>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Expériences (résumé)</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        value={cvData.experiences}
                        onChangeText={(t) => handleChange('experiences', t)}
                        placeholder="Vos expériences professionnelles..."
                        multiline
                        numberOfLines={4}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Compétences (séparées par des virgules)</Text>
                    <TextInput
                        style={styles.input}
                        value={cvData.competences}
                        onChangeText={(t) => handleChange('competences', t)}
                        placeholder="React, Node.js, Python..."
                    />
                </View>

                <View style={styles.sectionDivider} />
                <Text style={styles.sectionTitle}>Mon CV (PDF)</Text>

                <TouchableOpacity style={styles.uploadButton} onPress={pickDocument}>
                    <Ionicons name="cloud-upload-outline" size={24} color="#4f46e5" />
                    <Text style={styles.uploadButtonText}>
                        {cvData.cvFile ? "📎 " + cvData.cvFile.name : "Importer mon CV (PDF)"}
                    </Text>
                </TouchableOpacity>
                {cvData.cvFile && (
                    <Text style={styles.fileSuccess}>Fichier prêt à être envoyé</Text>
                )}

                <TouchableOpacity
                    style={[styles.saveButton, loading && styles.disabledButton]}
                    onPress={handleSave}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.saveButtonText}>Enregistrer mon CV</Text>
                    )}
                </TouchableOpacity>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    logoutButton: {
        padding: 8,
        borderRadius: 8,
        backgroundColor: '#fee2e2',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4b5563',
        marginTop: 20,
        marginBottom: 15,
    },
    inputGroup: {
        marginBottom: 15,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 5,
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        color: '#1f2937',
    },
    disabledInput: {
        backgroundColor: '#e5e7eb',
        color: '#6b7280',
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    saveButton: {
        backgroundColor: '#6366f1',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    disabledButton: {
        opacity: 0.7,
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    uploadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#e0e7ff',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#4f46e5',
        borderStyle: 'dashed',
        marginBottom: 10,
    },
    uploadButtonText: {
        marginLeft: 10,
        color: '#4f46e5',
        fontWeight: '600',
        fontSize: 16,
    },
    fileSuccess: {
        textAlign: 'center',
        color: '#10b981',
        marginBottom: 10,
        fontSize: 12,
    },
    sectionDivider: {
        height: 1,
        backgroundColor: '#e5e7eb',
        marginVertical: 20,
    }
});
