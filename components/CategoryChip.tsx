import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../constants/colors';

interface Props {
  label: string;
  active?: boolean;
  onPress?: () => void;
}

export const CategoryChip: React.FC<Props> = ({ label, active, onPress }) => (
  <Pressable
    onPress={onPress}
    style={[styles.chip, active && styles.chipActive]}
    accessibilityRole="button"
    accessibilityState={{ selected: !!active }}
  >
    <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.chipBg,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: colors.chipBgActive,
  },
  text: {
    color: colors.chipText,
    fontSize: 13,
    fontWeight: '600',
  },
  textActive: {
    color: colors.chipTextActive,
  },
});
