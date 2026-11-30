import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

export default function PrimaryButton({ label, onPress, secondary = false }) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.button, secondary && styles.secondary]}
    >
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.mechriteRed, borderRadius: 5, paddingVertical: 14,
    paddingHorizontal: 18, alignItems: 'center', marginTop: 12,
  },
  secondary: { backgroundColor: colors.ravine, borderWidth: 1, borderColor: colors.eclipse },
  label: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  secondaryLabel: { color: colors.kokushoku },
});
