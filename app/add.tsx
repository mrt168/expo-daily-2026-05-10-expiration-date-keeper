import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryChip } from '../components/CategoryChip';
import { colors } from '../constants/colors';
import { useItems } from '../context/ItemsContext';
import { CATEGORIES, CATEGORY_LABELS, Category } from '../types';
import { formatYMD, todayYMD } from '../utils/date';

const addDaysToYMD = (ymd: string, n: number): string => {
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + n);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
};

const QUICK_DAYS = [
  { label: '今日', n: 0 },
  { label: '+3日', n: 3 },
  { label: '+7日', n: 7 },
  { label: '+30日', n: 30 },
];

export default function AddScreen() {
  const router = useRouter();
  const { addItem } = useItems();
  const [photoUri, setPhotoUri] = useState<string | undefined>();
  const [name, setName] = useState('');
  const [expiresAt, setExpiresAt] = useState(addDaysToYMD(todayYMD(), 7));
  const [category, setCategory] = useState<Category>('food');
  const [saving, setSaving] = useState(false);

  const pickFromLibrary = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('写真ライブラリへのアクセスが許可されていません');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('カメラへのアクセスが許可されていません');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const choosePhoto = () => {
    Alert.alert('写真を選択', '撮影方法を選んでください', [
      { text: '写真を撮る', onPress: takePhoto },
      { text: 'ライブラリから選ぶ', onPress: pickFromLibrary },
      { text: 'キャンセル', style: 'cancel' },
    ]);
  };

  const onSave = async () => {
    if (saving) return;
    if (!expiresAt) {
      Alert.alert('期限日を設定してください');
      return;
    }
    setSaving(true);
    try {
      await addItem({
        name: name.trim() || `商品 ${formatYMD(todayYMD())}`,
        expiresAt,
        category,
        photoUri,
      });
      router.back();
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="閉じる">
          <Ionicons name="close" size={26} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>商品を登録</Text>
        <View style={{ width: 26 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
          <Pressable
            onPress={choosePhoto}
            style={styles.photoBox}
            accessibilityRole="button"
            accessibilityLabel="写真を選択"
          >
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.photoImg} contentFit="cover" />
            ) : (
              <View style={{ alignItems: 'center' }}>
                <Ionicons name="camera" size={36} color={colors.textSub} />
                <Text style={styles.photoHint}>写真を撮る/選ぶ</Text>
              </View>
            )}
          </Pressable>

          <Text style={styles.label}>
            商品名 <Text style={styles.optional}>(任意)</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="例: 牛乳 (低脂肪)"
            placeholderTextColor={colors.textHint}
            accessibilityLabel="商品名"
          />

          <Text style={styles.label}>期限日</Text>
          <View style={styles.dateRow}>
            <TextInput
              style={[styles.input, { flex: 1, marginRight: 8 }]}
              value={expiresAt}
              onChangeText={setExpiresAt}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.textHint}
              accessibilityLabel="期限日"
            />
          </View>
          <View style={styles.quickRow}>
            {QUICK_DAYS.map((q) => (
              <Pressable
                key={q.n}
                onPress={() => setExpiresAt(addDaysToYMD(todayYMD(), q.n))}
                style={styles.quickBtn}
                accessibilityRole="button"
              >
                <Text style={styles.quickText}>{q.label}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>カテゴリ</Text>
          <View style={styles.catRow}>
            {CATEGORIES.map((c) => (
              <View key={c} style={{ marginBottom: 8 }}>
                <CategoryChip
                  label={CATEGORY_LABELS[c]}
                  active={category === c}
                  onPress={() => setCategory(c)}
                />
              </View>
            ))}
          </View>
        </ScrollView>

        <Pressable
          style={[styles.saveBtn, saving && { opacity: 0.6 }]}
          onPress={onSave}
          disabled={saving}
          accessibilityRole="button"
          accessibilityLabel="保存する"
        >
          <Text style={styles.saveText}>{saving ? '保存中…' : '保存する'}</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: { fontSize: 17, fontWeight: '800', color: colors.text },
  photoBox: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    overflow: 'hidden',
  },
  photoImg: { width: '100%', height: '100%' },
  photoHint: { color: colors.textSub, marginTop: 6, fontSize: 13 },
  label: { fontSize: 13, fontWeight: '700', color: colors.text, marginTop: 20, marginBottom: 6 },
  optional: { color: colors.textSub, fontWeight: '500' },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    fontSize: 15,
    color: colors.text,
  },
  dateRow: { flexDirection: 'row', alignItems: 'center' },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  quickBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.card,
    borderRadius: 999,
    marginRight: 8,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickText: { color: colors.text, fontSize: 12, fontWeight: '600' },
  catRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  saveBtn: {
    margin: 16,
    height: 52,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
