import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fetchRecommendations } from '../api/recommend';
import { AppButton } from '../components/AppButton';
import { ProfileCardView } from '../components/ProfileCardView';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';
import { ProfileCard } from '../types';
import { RootStackParamList } from '../navigation/types';

const BATCH = 5;

function prefetchPhotos(list: ProfileCard[]) {
  for (const p of list) {
    if (p.photoUrl) {
      Image.prefetch(p.photoUrl).catch(() => undefined);
    }
  }
}

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { user, logout } = useAuth();
  const [queue, setQueue] = useState<ProfileCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const fetching = useRef(false);
  const hasLoadedRef = useRef(false);

  const fetchBatch = useCallback(async (): Promise<ProfileCard[]> => {
    if (!user?.token) return [];
    const list = await fetchRecommendations(user.token, BATCH);
    prefetchPhotos(list);
    return list;
  }, [user?.token]);

  const loadInitial = useCallback(async () => {
    if (!user?.token) {
      setLoading(false);
      setError('로그인이 필요합니다.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      setQueue(await fetchBatch());
      hasLoadedRef.current = true;
    } catch (e) {
      setError(e instanceof Error ? e.message : '소개를 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  }, [user?.token, fetchBatch]);

  const onNext = useCallback(async () => {
    if (!user?.token || fetching.current) return;
    setError('');

    if (queue.length > 1) {
      const rest = queue.slice(1);
      setQueue(rest);
      // 뒤에서 미리 보충
      if (rest.length <= 2) {
        fetching.current = true;
        try {
          const more = await fetchBatch();
          setQueue((prev) => {
            const ids = new Set(prev.map((p) => p.id));
            const merged = [...prev];
            for (const p of more) {
              if (!ids.has(p.id)) merged.push(p);
            }
            return merged;
          });
        } catch {
          // 큐에 남아 있으면 무시
        } finally {
          fetching.current = false;
        }
      }
      return;
    }

    setLoading(true);
    fetching.current = true;
    try {
      const next = await fetchBatch();
      setQueue(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : '소개를 불러오지 못했습니다.');
    } finally {
      fetching.current = false;
      setLoading(false);
    }
  }, [user?.token, queue, fetchBatch]);

  // 내 정보 등에서 돌아와도 추천을 다시 안 불러옴 (다음 소개 누를 때만 변경)
  useFocusEffect(
    useCallback(() => {
      if (hasLoadedRef.current) return;
      loadInitial();
    }, [loadInitial]),
  );

  const profile = queue[0] ?? null;

  return (
    <LinearGradient colors={[colors.ink, '#2A1F24', colors.ink]} style={styles.root}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>FindLove</Text>
          <Text style={styles.hello}>
            {user?.nickname} · {user?.grade === 'GOLD' ? '골드' : user?.grade === 'SILVER' ? '실버' : '브론즈'}
          </Text>
        </View>
        <View style={styles.headerActions}>
          <Pressable onPress={() => navigation.navigate('MyProfile')} hitSlop={8}>
            <Text style={styles.profileText}>내 정보</Text>
          </Pressable>
          <Pressable onPress={logout} hitSlop={8}>
            <Text style={styles.logoutText}>로그아웃</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.cardArea}>
        {profile ? (
          <ProfileCardView profile={profile} />
        ) : loading ? (
          <ActivityIndicator size="large" color={colors.blush} />
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>아직 소개할 상대가 없어요</Text>
            <Text style={styles.emptyBody}>{error || '상대가 생기면 여기에 표시됩니다.'}</Text>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <AppButton
          label="다음 소개"
          onPress={onNext}
          loading={loading && !profile}
          style={styles.next}
        />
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  profileText: {
    ...typography.label,
    color: colors.blush,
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
