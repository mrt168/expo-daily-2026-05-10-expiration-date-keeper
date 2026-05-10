import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';

interface Props {
  rate: number;
  consumed: number;
  total: number;
}

export const ShareCard: React.FC<Props> = ({ rate, consumed, total }) => {
  const onShare = () => {
    const text = `今月の使い切れた率 ${rate}% (${consumed}/${total})！\n#食品ロスゼロ生活 #賞味期限キーパー`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    Linking.openURL(url).catch(() => undefined);
  };
  return (
    <View style={styles.card}>
      <Text style={styles.label}>今月の使い切れた率</Text>
      <Text style={styles.rate}>{rate}%</Text>
      <Text style={styles.sub}>
        {total === 0 ? 'まだ記録がありません' : `${total}個中${consumed}個使い切りました！`}
      </Text>
      <View style={styles.row}>
        <Text style={styles.leaf}>🌿</Text>
        <Text style={styles.tag}>#食品ロスゼロ生活</Text>
      </View>
      <Pressable
        onPress={onShare}
        style={styles.btn}
        accessibilityRole="button"
        accessibilityLabel="Twitterでシェア"
      >
        <Text style={styles.btnText}>Twitterでシェア</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  label: { fontSize: 13, color: colors.textSub, fontWeight: '600' },
  rate: { fontSize: 56, fontWeight: '800', color: colors.primaryDark, marginVertical: 4 },
  sub: { fontSize: 13, color: colors.text, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  leaf: { fontSize: 18, marginRight: 6 },
  tag: { fontSize: 13, color: colors.primary, fontWeight: '700' },
  btn: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
