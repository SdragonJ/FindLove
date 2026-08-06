import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components/AppButton';
import { TextField } from '../components/TextField';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';
import { Gender, Grade } from '../types';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Signup'>;

export function SignupScreen({ navigation }: Props) {
  const { signup } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [birthDate, setBirthDate] = useState('1999-01-01');
  const [gender, setGender] = useState<Gender>('MALE');
  const [grade, setGrade] = useState<Grade>('GOLD');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      await signup({
        email: email.trim(),
        password,
        nickname: nickname.trim(),
        gender,
        birthDate,
        grade,
        photoPath: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
        bio: 'FindLove에서 만나요',
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : '회원가입에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={[colors.blush, colors.ivory]} style={styles.root}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.inner} keyboardShouldPersistTaps="handled">
          <Text style={typography.title}>회원가입</Text>
          <Text style={typography.subtitle}>프로필을 만들고 같은 등급의 소개를 받아보세요.</Text>

          <View style={styles.form}>
            <TextField label="이메일" autoCapitalize="none" value={email} onChangeText={setEmail} />
            <TextField label="비밀번호" secureTextEntry value={password} onChangeText={setPassword} />
            <TextField label="닉네임" value={nickname} onChangeText={setNickname} />
            <TextField
              label="생년월일 (YYYY-MM-DD)"
              value={birthDate}
              onChangeText={setBirthDate}
              autoCapitalize="none"
            />

            <Text style={typography.label}>성별</Text>
            <View style={styles.row}>
              {(['MALE', 'FEMALE'] as Gender[]).map((g) => (
                <Pressable
                  key={g}
                  onPress={() => setGender(g)}
                  style={[styles.chip, gender === g && styles.chipOn]}
                >
                  <Text style={[styles.chipText, gender === g && styles.chipTextOn]}>
                    {g === 'MALE' ? '남성' : '여성'}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={typography.label}>등급</Text>
            <View style={styles.row}>
              {(['BRONZE', 'SILVER', 'GOLD'] as Grade[]).map((g) => (
                <Pressable
                  key={g}
                  onPress={() => setGrade(g)}
                  style={[styles.chip, grade === g && styles.chipOn]}
                >
                  <Text style={[styles.chipText, grade === g && styles.chipTextOn]}>{g}</Text>
                </Pressable>
              ))}
            </View>

            {!!error && <Text style={styles.error}>{error}</Text>}
            <AppButton label="시작하기" onPress={onSubmit} loading={loading} />
            <Pressable onPress={() => navigation.goBack()} style={styles.linkWrap}>
              <Text style={styles.link}>이미 계정이 있어요</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  inner: {
    paddingHorizontal: spacing.lg,
    paddingTop: 72,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  form: { gap: spacing.md, marginTop: spacing.md },
  row: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.mist,
    backgroundColor: colors.white,
  },
  chipOn: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  chipText: {
    ...typography.body,
    color: colors.inkSoft,
  },
  chipTextOn: {
    color: colors.white,
  },
  error: {
    ...typography.body,
    color: colors.danger,
  },
  linkWrap: { alignItems: 'center', paddingVertical: spacing.sm },
  link: { ...typography.body, color: colors.roseDeep },
});
