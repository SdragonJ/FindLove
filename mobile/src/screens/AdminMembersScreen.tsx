import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fetchAdminMembers } from '../api/admin';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';
import { AdminMember, memberMetaLine } from '../types';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AdminMembers'>;

export function AdminMembersScreen({ navigation }: Props) {
  const { user, logout } = useAuth();
  const [members, setMembers] = useState<AdminMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!user?.token) return;
    setLoading(true);
    setError('');
    try {
      setMembers(await fetchAdminMembers(user.token));
    } catch (e) {
      setError(e instanceof Error ? e.message : '회원 목록을 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  }, [user?.token]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  return (
    <LinearGradient colors={[colors.ink, '#2A1F24']} style={styles.root}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>관리자</Text>
          <Text style={styles.sub}>회원 정보 관리</Text>
        </View>
        <Pressable onPress={logout}>
          <Text style={styles.logout}>로그아웃</Text>
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator color={colors.blush} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={members}
          keyExtractor={(item) => String(item.memberId)}
          contentContainerStyle={{ gap: 12, paddingBottom: 40 }}
          ListEmptyComponent={<Text style={styles.empty}>{error || '회원이 없습니다.'}</Text>}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => navigation.navigate('AdminEditMember', { memberId: item.memberId })}
            >
              {item.photoUrl ? (
                <Image source={{ uri: item.photoUrl }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.avatarEmpty]} />
              )}
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.nickname}</Text>
                <Text style={styles.meta}>{memberMetaLine(item)}</Text>
                {!!item.bio && <Text style={styles.bio} numberOfLines={2}>{item.bio}</Text>}
              </View>
            </Pressable>
          )}
        />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 56, paddingHorizontal: spacing.lg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: { ...typography.title, color: colors.white, fontSize: 28 },
  sub: { ...typography.label, color: colors.blush },
  logout: { ...typography.label, color: colors.mist },
  card: {
    flexDirection: 'row',
    gap: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
  },
  avatar: { width: 72, height: 96, borderRadius: 12 },
  avatarEmpty: { backgroundColor: colors.mist },
  name: { ...typography.body, color: colors.white, fontFamily: typography.button.fontFamily, fontSize: 18 },
  meta: { ...typography.label, color: colors.blush, marginTop: 4 },
  bio: { ...typography.label, color: colors.mist, marginTop: 6 },
  empty: { ...typography.body, color: colors.mist, textAlign: 'center', marginTop: 40 },
});
