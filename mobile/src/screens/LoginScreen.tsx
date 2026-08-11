import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components/AppButton';
import { TextField } from '../components/TextField';
import { describeApiTarget } from '../config/env';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const [loginId, setLoginId] = useState('jun');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const passwordRef = useRef<TextInput>(null);

  const onSubmit = async () => {
    if (loading) return;
    setError('');
    setLoading(true);
    try {
      await login(loginId.trim(), password);
    } catch (e) {
      setError(e instanceof Error ? e.message : '로그인에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={[colors.blush, colors.ivory, '#F3E4E8']} style={styles.root}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.inner}
      >
        <View style={styles.hero}>
          <Text style={typography.brand}>FindLove</Text>
          <Text style={typography.subtitle}>아이디로 로그인하고, 랜덤 소개를 받아보세요.</Text>
        </View>

        <View style={styles.form}>
          <TextField
            label="아이디"
            autoCapitalize="none"
            value={loginId}
            onChangeText={setLoginId}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          <TextField
            ref={passwordRef}
            label="비밀번호"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            returnKeyType="go"
            onSubmitEditing={onSubmit}
          />
          {!!error && <Text style={styles.error}>{error}</Text>}
          <Text style={styles.apiHint}>{describeApiTarget()}</Text>
          <AppButton label="로그인" onPress={onSubmit} loading={loading} />
          <Pressable onPress={() => navigation.navigate('Signup')} style={styles.linkWrap}>
            <Text style={styles.link}>아직 계정이 없다면 회원가입</Text>
          </Pressable>
          <Text style={styles.adminHint}>관리자: admin / admin</Text>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  inner: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: 96,
    paddingBottom: spacing.xl,
    justifyContent: 'space-between',
  },
  hero: { gap: spacing.sm },
  form: { gap: spacing.md },
  error: { ...typography.body, color: colors.danger },
  apiHint: { ...typography.label, color: colors.inkSoft, fontSize: 11 },
  linkWrap: { alignItems: 'center', paddingVertical: spacing.sm },
  link: { ...typography.body, color: colors.roseDeep },
  adminHint: { ...typography.label, textAlign: 'center', color: colors.inkSoft },
});
