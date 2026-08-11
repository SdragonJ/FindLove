import React from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';

type Props = {
  uri: string | null;
  onChangePress: () => void;
  uploading?: boolean;
};

/** 왼쪽 세로 사진 + 아래 '사진변경' 버튼 */
export function PhotoPickColumn({ uri, onChangePress, uploading }: Props) {
  return (
    <View style={styles.col}>
      <View style={styles.photoBox}>
        {uri ? (
          <Image source={{ uri }} style={styles.photo} resizeMode="cover" />
        ) : (
          <Text style={styles.placeholder}>사진 없음</Text>
        )}
        {uploading && (
          <View style={styles.overlay}>
            <ActivityIndicator color={colors.white} />
          </View>
        )}
      </View>
      <Pressable
        onPress={onChangePress}
        disabled={uploading}
        style={[styles.btn, uploading && styles.btnDisabled]}
      >
        <Text style={styles.btnText}>{uploading ? '올리는 중…' : '사진변경'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  col: {
    width: 120,
    gap: spacing.sm,
    alignItems: 'stretch',
  },
  photoBox: {
    width: 120,
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.mist,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: { width: '100%', height: '100%' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(28,20,24,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    ...typography.body,
    color: colors.inkSoft,
    textAlign: 'center',
  },
  btn: {
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: colors.ink,
    alignItems: 'center',
  },
  btnDisabled: {
    opacity: 0.7,
  },
  btnText: {
    ...typography.label,
    color: colors.white,
  },
});
