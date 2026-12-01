import React from 'react';
import { View, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function SocialMediaBar() {
  const openUrl = (url) => {
    Linking.openURL(url).catch((err) => console.error('Error al abrir enlace:', err));
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.circleButton, { backgroundColor: '#1DA1F2' }]}
        onPress={() => openUrl('https://twitter.com')}
      >
        <FontAwesome name="twitter" size={20} color="#FFFFFF" />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.circleButton, { backgroundColor: '#3B5998' }]}
        onPress={() => openUrl('https://facebook.com')}
      >
        <FontAwesome name="facebook" size={20} color="#FFFFFF" />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.circleButton, styles.instagramButton]}
        onPress={() => openUrl('https://instagram.com')}
      >
        <FontAwesome name="instagram" size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
    gap: 25,
  },
  circleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  instagramButton: {
    backgroundColor: '#E1306C',
    borderRadius: 10,
  },
});