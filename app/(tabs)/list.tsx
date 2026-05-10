import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryChip } from '../../components/CategoryChip';
import { EmptyState } from '../../components/EmptyState';
import { ItemCard } from '../../components/ItemCard';
import { colors } from '../../constants/colors';
import { useItems } from '../../context/ItemsContext';
import { CATEGORIES, CATEGORY_LABELS, Category } from '../../types';
import { daysUntil } from '../../utils/date';

type Filter = 'all' | Category;
type Sort = 'expiry' | 'recent';

export default function ListScreen() {
  const router = useRouter();
  const { items } = useItems();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<Sort>('expiry');

  const visible = useMemo(() => {
    const active = items.filter((it) => it.status === 'active');
    const byCategory = filter === 'all' ? active : active.filter((it) => it.category === filter);
    const byQuery = query.trim()
      ? byCategory.filter((it) => it.name.toLowerCase().includes(query.trim().toLowerCase()))
      : byCategory;
    const sorted = [...byQuery].sort((a, b) => {
      if (sort === 'expiry') return daysUntil(a.expiresAt) - daysUntil(b.expiresAt);
      return b.registeredAt.localeCompare(a.registeredAt);
    });
    return sorted;
  }, [items, filter, query, sort]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color={colors.textHint} />
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="商品名で検索"
          placeholderTextColor={colors.textHint}
          accessibilityLabel="検索"
        />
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

      <View style={styles.tabs}>
        <Pressable onPress={() => setSort('expiry')} style={[styles.tab, sort === 'expiry' && styles.tabActive]}>
          <Text style={[styles.tabText, sort === 'expiry' && styles.tabTextActive]}>期限が近い順</Text>
        </Pressable>
        <Pressable onPress={() => setSort('recent')} style={[styles.tab, sort === 'recent' && styles.tabActive]}>
          <Text style={[styles.tabText, sort === 'recent' && styles.tabTextActive]}>登録日が新しい順</Text>
        </Pressable>
      </View>

      <FlatList
        data={visible}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => (
          <ItemCard item={item} onPress={() => router.push(`/detail/${item.id}`)} />
        )}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 40 }}
        ListEmptyComponent={<EmptyState title="該当する商品がありません" />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 12,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: { flex: 1, marginLeft: 8, fontSize: 14, color: colors.text },
  chipsRow: { paddingHorizontal: 16 },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, marginVertical: 12 },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: { borderBottomColor: colors.primary },
  tabText: { color: colors.textSub, fontSize: 13, fontWeight: '600' },
  tabTextActive: { color: colors.primary },
});
