import { TextStyle } from 'react-native';
import { colors } from './colors';

export const fonts = {
  display: 'CormorantGaramond_600SemiBold',
  displayBold: 'CormorantGaramond_700Bold',
  body: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodyBold: 'DMSans_700Bold',
};

export const typography = {
  brand: {
    fontFamily: fonts.displayBold,
    fontSize: 48,
    letterSpacing: 0.5,
    color: colors.ink,
  } as TextStyle,
  title: {
    fontFamily: fonts.display,
    fontSize: 34,
    color: colors.ink,
  } as TextStyle,
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.inkSoft,
  } as TextStyle,
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.inkSoft,
  } as TextStyle,
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.ink,
  } as TextStyle,
  button: {
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    color: colors.white,
  } as TextStyle,
};
