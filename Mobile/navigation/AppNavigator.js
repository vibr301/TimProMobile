// navigation/AppNavigator.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Auth screens
import LoginScreen from '../screens/LoginScreen';

// Entreprise screens
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import MatchesScreen from '../screens/MatchesScreen';
import UserProfileScreen from '../screens/UserProfileScreen';
import ProfileDetailScreen from '../screens/ProfileDetailScreen';
import EntrepriseTabNavigator from './EntrepriseTabNavigator';

// Client screens
import ClientProfileScreen from '../screens/ClientProfileScreen';

const Stack = createStackNavigator();

export default function AppNavigator({ user, onLogin, onLogout }) {
  // Navigation pour utilisateur non connecté
  if (!user) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Auth">
          {(props) => <LoginScreen {...props} onLogin={onLogin} />}
        </Stack.Screen>
      </Stack.Navigator>
    );
  }

  // Navigation pour CLIENT (Candidat)
  if (user.role === 'client') {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="ClientProfile">
          {(props) => <ClientProfileScreen {...props} user={user} onLogout={onLogout} />}
        </Stack.Screen>
      </Stack.Navigator>
    );
  }

  // Navigation pour ENTREPRISE (Recruteur)
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EntrepriseTabs">
        {(props) => <EntrepriseTabNavigator {...props} user={user} onLogout={onLogout} />}
      </Stack.Screen>
      <Stack.Screen
        name="ProfileDetail"
        component={ProfileDetailScreen}
        options={{ headerShown: false, presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}
