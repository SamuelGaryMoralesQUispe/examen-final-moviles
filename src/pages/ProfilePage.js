import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProfileHeaderCard from '../components/organisms/ProfileHeaderCard';
import SettingsOptionRow from '../components/molecules/SettingsOptionRow';

export default function ProfilePage() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />

      <ScrollView contentContainerStyle={styles.container}>
        {/* Primer componente: Tarjeta de Perfil */}
        <ProfileHeaderCard
          name="Sadek Hossen"
          email="sadekbranding@gmail.com"
          avatarUri="https://randomuser.me/api/portraits/men/32.jpg"
          notificationCount={3}
        />

        {/* Tarjeta de Account setting */}
        <View style={styles.card}>
          <SettingsOptionRow
            leftIcon="person-circle-outline"
            title="Account setting"
            rightIcon="create-outline"
          />
        </View>

        {/* Tarjeta de opciones de configuración */}
        <View style={styles.card}>
          <SettingsOptionRow leftIcon="language-outline" title="Language" />
          <SettingsOptionRow leftIcon="chatbubble-ellipses-outline" title="Feedback" />
          <SettingsOptionRow leftIcon="star-outline" title="Rate us" />
          <SettingsOptionRow leftIcon="arrow-up-circle-outline" title="New Version" />
        </View>

        {/* Botón Logout */}
        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Barra de navegación inferior */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home-outline" size={24} color="#4B5563" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="reader-outline" size={24} color="#4B5563" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person" size={24} color="#22C55E" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 28,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 16,
    paddingVertical: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  logoutButton: {
    backgroundColor: '#EB4335',
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 36,
    borderRadius: 8,
    marginTop: 20,
    elevation: 2,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
  },
  navItem: {
    padding: 6,
  },
});