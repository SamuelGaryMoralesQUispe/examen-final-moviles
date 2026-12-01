import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsOptionRow({
  leftIcon,
  title,
  rightIcon = 'chevron-forward',
  onPress,
}) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.6}>
      <View style={styles.leftSection}>
        <Ionicons name={leftIcon} size={22} color="#374151" style={styles.leftIcon} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <Ionicons name={rightIcon} size={20} color="#6B7280" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftIcon: {
    marginRight: 16,
    width: 24,
    textAlign: 'center',
  },
  title: {
    fontSize: 15,
    color: '#374151',
    fontWeight: '500',
  },
});