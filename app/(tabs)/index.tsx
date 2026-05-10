import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryChip } from '../../components/CategoryChip';
import { EmptyState } from '../../components/EmptyState';
import { ItemCard } from '../../components/ItemCard';
import { colors } from '../../constants/colors';
import { useItems } from '../../context/ItemsContext';
import { CATEGORIES, CATEGORY_LABELS, Category } from '../../types';
import { daysUntil } from '../../utils/date';
import { consumedThisMonth } from '../../utils/stats';

type Filter = 'all' | Category;

export default function HomeScreen() {
  const router = useRouter();
  const { items } = useItems();
  const [filter, setFilter] = useState<Filter>('all');

  const consumed = useMemo(() => consumedThisMonth(items), [items]);

  const visible = useMemo(() => {
    const active = items.filter((it) => it.status === 'active');
    const filtered = filter === 'all' ? active : active.filter((it) => it.category === filter);
    return [...filtered].sort((a, b) => daysUntil(a.expiresAt) - daysUntil(b.expiresAt));
  }, [items, filter]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>賞味期限キーパー</Text>
        <Text style={styles.sub}>今月の使い切れた数: {consumed}</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        <CategoryChip label="すべて" active={filter === 'all'} onPress={() => setFilter('all')} />
        {CATEGORIES.map((c) => (
          <CategoryChip
            key={c}
            label={CATEGORY_LABELS[c]}
            active={filter === c}
            onPress={() => setFilter(c)}
          />
        ))}
      </ScrollView>

      <FlatList
        data={visible}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => (
          <ItemCard item={item} onPress={() => router.push(`/detail/${item.id}`)} />
        )}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 100 }}
        ListEmptyComponent={
          <EmptyState
            title="まだ商品がありません"
            hint="右下の＋ボタンから商品を登録しましょう"
          />
        }
      />

      <Pressable
        style={styles.fab}
        onPress={() => router.push('/add')}
        accessibilityRole="button"
        accessibilityLabel="商品を追加"
      >
        <Ionicons name="add" size={28} color="#fff" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  sub: { fontSize: 13, color: colors.textSub, marginTop: 4 },
  chipsRow: { paddingHorizontal: 16, paddingVertical: 8 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
});
