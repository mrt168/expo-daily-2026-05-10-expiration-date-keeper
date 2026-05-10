import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DaysBadge } from '../../components/DaysBadge';
import { colors } from '../../constants/colors';
import { useItems } from '../../context/ItemsContext';
import { CATEGORY_EMOJI, CATEGORY_LABELS } from '../../types';
import { formatYMD } from '../../utils/date';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { items, consumeItem, deleteItem } = useItems();

  const item = useMemo(() => items.find((it) => it.id === id), [items, id]);

  if (!item) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={26} color={colors.text} />
          </Pressable>
          <Text style={styles.title}>商品が見つかりません</Text>
          <View style={{ width: 26 }} />
        </View>
      </SafeAreaView>
    );
  }

  const onConsume = async () => {
    await consumeItem(item.id);
    router.back();
  };

  const onDelete = () => {
    Alert.alert('削除', `「${item.name}」を削除しますか？`, [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '削除',
        style: 'destructive',
        onPress: async () => {
          await deleteItem(item.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} accessibilityLabel="戻る">
          <Ionicons name="chevron-back" size={26} color={colors.text} />
        </Pressable>
        <Text style={styles.title} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.photoWrap}>
          {item.photoUri ? (
            <Image source={{ uri: item.photoUri }} style={styles.photo} contentFit="cover" />
          ) : (
            <Text style={styles.bigEmoji}>{CATEGORY_EMOJI[item.category]}</Text>
          )}
        </View>

        <View style={styles.card}>
          <Row label="カテゴリ" value={CATEGORY_LABELS[item.category]} />
          <Divider />
          <Row label="登録日" value={formatYMD(item.registeredAt.slice(0, 10))} />
          <Divider />
          <Row label="期限日" value={formatYMD(item.expiresAt)} />
          <Divider />
          <View style={styles.row}>
            <Text style={styles.rowLabel}>残り</Text>
            <DaysBadge expiresAt={item.expiresAt} />
          </View>
        </View>

        {item.note && (
          <View style={[styles.card, { marginTop: 12 }]}>
            <Text style={styles.noteLabel}>メモ</Text>
            <Text style={styles.noteText}>{item.note}</Text>
          </View>
        )}

        <View style={styles.actions}>
          <Pressable
            onPress={onConsume}
            style={styles.primary}
            accessibilityRole="button"
            accessibilityLabel="消費済みにする"
          >
            <Text style={styles.primaryText}>消費済みにする</Text>
          </Pressable>
          <Pressable
            onPress={onDelete}
            style={styles.danger}
            accessibilityRole="button"
            accessibilityLabel="削除"
          >
            <Text style={styles.dangerText}>削除</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.rowLabel}>{label}</Text>
    <Text style={styles.rowValue}>{value}</Text>
  </View>
);
const Divider = () => <View style={styles.divider} />;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '800', color: colors.text },
  photoWrap: {
    margin: 16,
    aspectRatio: 1,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: { width: '100%', height: '100%' },
  bigEmoji: { fontSize: 96 },
  card: {
    backgroundColor: colors.card,
    marginHorizontal: 16,
    borderRadius: 16,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowLabel: { fontSize: 13, color: colors.textSub },
  rowValue: { fontSize: 14, color: colors.text, fontWeight: '600' },
  divider: { height: 1, backgroundColor: colors.divider },
  noteLabel: { fontSize: 13, color: colors.textSub, paddingTop: 14 },
  noteText: { fontSize: 14, color: colors.text, paddingVertical: 8 },
  actions: { paddingHorizontal: 16, marginTop: 24 },
  primary: {
    height: 52,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  danger: {
    marginTop: 12,
    height: 52,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerText: { color: colors.danger, fontSize: 16, fontWeight: '800' },
});
