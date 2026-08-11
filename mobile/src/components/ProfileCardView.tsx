import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { ProfileCard } from '../types';
import { colors, spacing } from '../theme/colors';
import { fonts, typography } from '../theme/typography';

type Props = {
  profile: ProfileCard;
};

const gradeLabel: Record<string, string> = {
  BRONZE: '브론즈',
  SILVER: '실버',
  GOLD: '골드',
};

export function ProfileCardView({ profile }: Props) {
  const [ready, setReady] = useState(!profile.photoUrl);

  useEffect(() => {
    setReady(!profile.photoUrl);
  }, [profile.id, profile.photoUrl]);

  return (
    <View style={styles.shell}>
      <View style={styles.photoWrap}>
        {!ready && <View style={[styles.photo, styles.photoEmpty]} />}
        {!!profile.photoUrl && (
          <Image
            key={profile.photoUrl}
            source={{ uri: profile.photoUrl }}
            style={[styles.photo, !ready && styles.photoHidden]}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={0}
            onLoad={() => setReady(true)}
            onError={() => setReady(true)}
          />
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{profile.nickname}</Text>
        <Text style={styles.meta}>
          {profile.age}세 · {gradeLabel[profile.grade] ?? profile.grade}
        </Text>
        {!!profile.mbti && <Text style={styles.mbti}>{profile.mbti}</Text>}
        {!!profile.bio && (
          <Text style={styles.bio} numberOfLines={6}>
            {profile.bio}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: 24,
    backgroundColor: 'rgba(255,248,246,0.08)',
    minHeight: 220,
  },
  photoWrap: {
    width: 132,
    height: 176,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  photo: {
    width: 132,
    height: 176,
    borderRadius: 16,
  },
  photoEmpty: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  photoHidden: {
    opacity: 0,
    position: 'absolute',
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  name: {
    fontFamily: fonts.displayBold,
    fontSize: 30,
    color: colors.white,
  },
  meta: {
    ...typography.label,
    color: colors.blush,
  },
  mbti: {
    ...typography.body,
    color: colors.ivory,
    letterSpacing: 1.2,
    marginTop: 2,
  },
  bio: {
    ...typography.body,
    color: 'rgba(255,248,246,0.88)',
    marginTop: 6,
    lineHeight: 22,
  },
});
