import { Image } from 'expo-image';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';
import { CATEGORY_EMOJI, CATEGORY_LABELS, Item } from '../types';
import { formatYMD } from '../utils/date';
import { DaysBadge } from './DaysBadge';

interface Props {
  item: Item;
  onPress?: () => void;
}

export const ItemCard: React.FC<Props> = ({ item, onPress }) => {
  return (
    <Pressable onPress={onPress} style={styles.card} accessibilityRole="button">
      <View style={styles.thumb}>
        {item.photoUri ? (
          <Image source={{ uri: item.photoUri }} style={styles.thumbImg} contentFit="cover" />
        ) : (
          <Text style={styles.emoji}>{CATEGORY_EMOJI[item.category]}</Text>
        )}
      </View>
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.meta}>
          {CATEGORY_LABELS[item.category]} ・ {formatYMD(item.expiresAt)}
        </Text>
        <View style={{ marginTop: 6 }}>
          <DaysBadge expiresAt={item.expiresAt} />
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumbImg: { width: '100%', height: '100%' },
  emoji: { fontSize: 32 },
  body: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: colors.text },
  meta: { fontSize: 12, color: colors.textSub, marginTop: 2 },
});
