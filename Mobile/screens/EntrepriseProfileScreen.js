
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';

import { useFocusEffect } from '@react-navigation/native';

export default function EntrepriseProfileScreen({ user, onLogout }) {
    const [stats, setStats] = React.useState({ offers: 0, views: 0, recruits: 0 });

    useFocusEffect(
        React.useCallback(() => {
            loadStats();
        }, [])
    );

    const loadStats = async () => {
        try {
            console.log("Loading stats for user:", user?.id);

            // Parallel fetch for robust data
            const [serverStats, matchesList] = await Promise.all([
                api.getCompanyStats().catch(e => ({ offers: 0, views: 0, recruits: 0 })),
                api.getEntrepriseMatches().catch(e => [])
            ]);

            console.log("Server Stats:", serverStats);
            console.log("Real Matches Count:", matchesList.length);

            // Override 'recruits' (Matches) with the actual list length from the Matches screen source
            setStats({
                ...serverStats,
                recruits: matchesList.length // Force sync with "Mes Matches"
            });
        } catch (e) {
            console.error("Failed to load stats", e);
        }
    };

    const handleManageOffers = () => {
        // Placeholder for Offers management
        alert("Fonctionnalité 'Gérer mes offres' bientôt disponible !");
        // Idealement, naviguer vers un écran OffersScreen
    };

    const handleSettings = () => {
        alert("Paramètres du compte accessibles prochainement.");
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Mon Profil Entreprise</Text>
                <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={24} color="#ef4444" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Company Info Card */}
                <View style={styles.card}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>{(user?.username || "E").charAt(0).toUpperCase()}</Text>
                        </View>
                    </View>

                    <Text style={styles.companyName}>{user?.username || "Nom de l'entreprise"}</Text>
                    <Text style={styles.companyEmail}>{user?.email || "email@entreprise.com"}</Text>

                    <View style={styles.divider} />

                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{stats.recruits}</Text>
                            <Text style={styles.statLabel}>Matches</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{stats.views}</Text>
                            <Text style={styles.statLabel}>Candidats vus</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{stats.recruits}</Text>
                            <Text style={styles.statLabel}>Recrutements</Text>
                        </View>
                    </View>
                </View>

                {/* Menu Options */}
                <View style={styles.menuContainer}>
                    <TouchableOpacity style={styles.menuItem} onPress={handleManageOffers}>
                        <Ionicons name="briefcase-outline" size={24} color="#4b5563" />
                        <Text style={styles.menuText}>Gérer mes offres</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem} onPress={handleSettings}>
                        <Ionicons name="settings-outline" size={24} color="#4b5563" />
                        <Text style={styles.menuText}>Paramètres du compte</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert("Notifications", "Aucune notification pour le moment.")}>
                        <Ionicons name="notifications-outline" size={24} color="#4b5563" />
                        <Text style={styles.menuText}>Notifications</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert("Support", "Contactez support@timpro.com")}>
                        <Ionicons name="help-circle-outline" size={24} color="#4b5563" />
                        <Text style={styles.menuText}>Aide & Support</Text>
                        <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f3f4f6' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937' },
    logoutButton: { padding: 8, backgroundColor: '#fee2e2', borderRadius: 8 },
    content: { padding: 20 },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    avatarContainer: { marginBottom: 16 },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#4f46e5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
    companyName: { fontSize: 22, fontWeight: 'bold', color: '#1f2937', marginBottom: 4 },
    companyEmail: { fontSize: 14, color: '#6b7280', marginBottom: 20 },
    divider: { height: 1, backgroundColor: '#e5e7eb', width: '100%', marginBottom: 20 },
    statsRow: { flexDirection: 'row', justifyContent: 'space-around', width: '100%' },
    statItem: { alignItems: 'center' },
    statNumber: { fontSize: 20, fontWeight: 'bold', color: '#4f46e5' },
    statLabel: { fontSize: 12, color: '#6b7280' },
    menuContainer: { backgroundColor: '#fff', borderRadius: 16, padding: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
    menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
    menuText: { flex: 1, fontSize: 16, fontWeight: '500', color: '#374151', marginLeft: 16 },
});
