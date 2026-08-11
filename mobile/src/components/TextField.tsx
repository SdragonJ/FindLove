import React, { forwardRef } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';

type Props = TextInputProps & {
  label: string;
};

export const TextField = forwardRef<TextInput, Props>(function TextField(
  { label, style, ...props },
  ref,
) {
  return (
    <View style={styles.wrap}>
      <Text style={typography.label}>{label}</Text>
      <TextInput
        ref={ref}
        placeholderTextColor="#9A8B91"
        style={[styles.input, style]}
        {...props}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xs,
  },
  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.mist,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    color: colors.ink,
  },
});
