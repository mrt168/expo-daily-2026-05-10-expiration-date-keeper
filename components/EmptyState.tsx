import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';

interface Props {
  title: string;
  hint?: string;
}

export const EmptyState: React.FC<Props> = ({ title, hint }) => (
  <View style={styles.wrap}>
    <Text style={styles.emoji}>📦</Text>
    <Text style={styles.title}>{title}</Text>
    {hint && <Text style={styles.hint}>{hint}</Text>}
  </View>
);

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', padding: 40 },
  emoji: { fontSize: 48, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  hint: { fontSize: 13, color: colors.textSub, marginTop: 8, textAlign: 'center' },
});
