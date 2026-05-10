import React, { useMemo } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ShareCard } from '../../components/ShareCard';
import { colors } from '../../constants/colors';
import { useItems } from '../../context/ItemsContext';
import { monthlyStats } from '../../utils/stats';

export default function SettingsScreen() {
  const { items, settings, updateSettings, clearAll } = useItems();
  const stats = useMemo(() => monthlyStats(items), [items]);

  const onClear = () => {
    Alert.alert('全データを削除', 'すべての商品データを削除します。よろしいですか？', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '削除',
        style: 'destructive',
        onPress: () => clearAll(),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.h1}>設定</Text>
        <View style={{ marginTop: 8 }}>
          <ShareCard rate={stats.rate} consumed={stats.consumed} total={stats.total} />
        </View>

        <Text style={styles.section}>通知設定</Text>
        <View style={styles.card}>
          <Row
            label="通知を有効にする"
            value={settings.enabled}
            onValueChange={(v) => updateSettings({ enabled: v })}
          />
          <Divider />
          <Row
            label="期限の3日前"
            value={settings.threeDayBefore}
            onValueChange={(v) => updateSettings({ threeDayBefore: v })}
            disabled={!settings.enabled}
          />
          <Divider />
          <Row
            label="期限の1日前"
            value={settings.oneDayBefore}
            onValueChange={(v) => updateSettings({ oneDayBefore: v })}
            disabled={!settings.enabled}
          />
          <Divider />
          <Row
            label="当日"
            value={settings.onDay}
            onValueChange={(v) => updateSettings({ onDay: v })}
            disabled={!settings.enabled}
          />
        </View>

        <Pressable
          onPress={onClear}
          style={styles.danger}
          accessibilityRole="button"
          accessibilityLabel="データを全削除"
        >
          <Text style={styles.dangerText}>データを全削除</Text>
        </Pressable>

        <Text style={styles.appInfo}>賞味期限キーパー v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const Row: React.FC<{
  label: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
  disabled?: boolean;
}> = ({ label, value, onValueChange, disabled }) => (
  <View style={styles.row}>
    <Text style={[styles.rowLabel, disabled && { color: colors.textHint }]}>{label}</Text>
    <Switch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ true: colors.primary, false: colors.border }}
    />
  </View>
);

const Divider = () => <View style={styles.divider} />;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  h1: { fontSize: 22, fontWeight: '800', color: colors.text, paddingHorizontal: 16, paddingTop: 16 },
  section: {
    fontSize: 13,
    color: colors.textSub,
    fontWeight: '700',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 8,
  },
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
  rowLabel: { fontSize: 14, color: colors.text },
  divider: { height: 1, backgroundColor: colors.divider },
  danger: {
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.danger,
    alignItems: 'center',
  },
  dangerText: { color: colors.danger, fontWeight: '700' },
  appInfo: { textAlign: 'center', color: colors.textHint, fontSize: 12, marginTop: 24 },
});
