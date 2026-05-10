import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { expiryColor, expiryLabel } from '../utils/date';

interface Props {
  expiresAt: string;
}

export const DaysBadge: React.FC<Props> = ({ expiresAt }) => {
  const c = expiryColor(expiresAt);
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={[styles.text, { color: c.fg }]}>{expiryLabel(expiresAt)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});
