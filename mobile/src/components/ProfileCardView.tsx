import React, { useEffect, useRef } from 'react';
import {
  Animated,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ProfileCard } from '../types';
import { colors, spacing } from '../theme/colors';
import { fonts, typography } from '../theme/typography';

type Props = {
  profile: ProfileCard;
};

const gradeLabel: Record<string, string> = {
  BRONZE: 'Bronze',
  SILVER: 'Silver',
  GOLD: 'Gold',
};

export function ProfileCardView({ profile }: Props) {
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    fade.setValue(0);
    rise.setValue(18);
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 420, useNativeDriver: true }),
      Animated.timing(rise, { toValue: 0, duration: 420, useNativeDriver: true }),
    ]).start();
  }, [profile.id, fade, rise]);

  const photo =
    profile.photoUrl ||
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800';

  return (
    <Animated.View style={[styles.shell, { opacity: fade, transform: [{ translateY: rise }] }]}>
      <ImageBackground source={{ uri: photo }} style={styles.image} imageStyle={styles.imageInner}>
        <LinearGradient
          colors={['transparent', 'rgba(28,20,24,0.15)', 'rgba(28,20,24,0.88)']}
          style={styles.gradient}
        >
          <View style={styles.meta}>
            <Text style={styles.name}>
              {profile.nickname}, {profile.age}
            </Text>
            <Text style={styles.grade}>{gradeLabel[profile.grade] ?? profile.grade}</Text>
            {!!profile.bio && <Text style={styles.bio}>{profile.bio}</Text>}
          </View>
        </LinearGradient>
      </ImageBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: colors.mist,
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  imageInner: {
    borderRadius: 28,
  },
  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.lg,
  },
  meta: {
    gap: 6,
  },
  name: {
    fontFamily: fonts.displayBold,
    fontSize: 36,
    color: colors.white,
  },
  grade: {
    ...typography.label,
    color: colors.blush,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },
  bio: {
    ...typography.body,
    color: 'rgba(255,248,246,0.92)',
    marginTop: 4,
  },
});
