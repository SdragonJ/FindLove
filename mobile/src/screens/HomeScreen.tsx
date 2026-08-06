import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { fetchRecommendations } from '../api/recommend';
import { AppButton } from '../components/AppButton';
import { ProfileCardView } from '../components/ProfileCardView';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';
import { ProfileCard } from '../types';

export function HomeScreen() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<ProfileCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!user?.token) return;
    setLoading(true);
    setError('');
    try {
      const list = await fetchRecommendations(user.token, 1);
      setProfile(list[0] ?? null);
    } catch (e) {
      setProfile(null);
      setError(e instanceof Error ? e.message : '소개를 불러오지 못했습니다.');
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
    <LinearGradient colors={[colors.ink, '#2A1F24', colors.ink]} style={styles.root}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>FindLove</Text>
          <Text style={styles.hello}>
            {user?.nickname} · {user?.grade}
          </Text>
        </View>
        <Pressable onPress={logout} hitSlop={8}>
          <Text style={styles.logoutText}>로그아웃</Text>
        </Pressable>
      </View>

      <View style={styles.cardArea}>
        {loading ? (
          <ActivityIndicator size="large" color={colors.blush} />
        ) : profile ? (
          <ProfileCardView profile={profile} />
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>아직 소개할 상대가 없어요</Text>
            <Text style={styles.emptyBody}>{error || '같은 등급의 상대가 생기면 여기에 표시됩니다.'}</Text>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <AppButton label="다음 소개" onPress={load} loading={loading} style={styles.next} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingTop: 56,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  brand: {
    ...typography.title,
    color: colors.white,
    fontSize: 28,
  },
  hello: {
    ...typography.label,
    color: colors.blush,
    marginTop: 2,
  },
  logoutText: {
    ...typography.label,
    color: colors.mist,
  },
  cardArea: {
    flex: 1,
    justifyContent: 'center',
  },
  empty: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  emptyTitle: {
    ...typography.title,
    color: colors.white,
    fontSize: 28,
    textAlign: 'center',
  },
  emptyBody: {
    ...typography.subtitle,
    color: colors.mist,
    textAlign: 'center',
  },
  actions: {
    paddingTop: spacing.md,
  },
  next: {
    backgroundColor: colors.roseDeep,
  },
});
