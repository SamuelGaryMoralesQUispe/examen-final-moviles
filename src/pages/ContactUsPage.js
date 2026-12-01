import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ContactInfoRow from '../components/molecules/ContactInfoRow';
import SocialMediaBar from '../components/molecules/SocialMediaBar';

export default function ContactUsPage() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Encabezado (Header) */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} activeOpacity={0.7}>
            <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.title}>Contact Us</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Ilustración central */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: 'https://img.freepik.com/free-vector/flat-customer-support-illustration_23-2148899114.jpg',
            }}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* Primer componente reutilizado 3 veces (ContactInfoRow) */}
        <View style={styles.infoSection}>
          <ContactInfoRow
            iconName="location"
            text="Connaught Place, Delhi, 110001"
          />
          <ContactInfoRow
            iconName="time"
            text="08-00 to 22-00 , All days of week"
          />
          <ContactInfoRow
            iconName="call"
            text="1800-420-8400"
          />
        </View>

        {/* Segundo componente (SocialMediaBar) */}
        <SocialMediaBar />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flexGrow: 1,
    paddingTop: 15,
    paddingBottom: 35,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#7B61FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  placeholder: {
    width: 32,
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    paddingHorizontal: 20,
  },
  illustration: {
    width: '100%',
    height: 260,
  },
  infoSection: {
    marginTop: 10,
    marginBottom: 10,
  },
});