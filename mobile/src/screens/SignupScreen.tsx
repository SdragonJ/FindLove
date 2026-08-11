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
import * as ImagePicker from 'expo-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { uploadPhoto } from '../api/upload';
import { AppButton } from '../components/AppButton';
import { PhotoPickColumn } from '../components/PhotoPickColumn';
import { TextField } from '../components/TextField';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';
import { Gender } from '../types';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Signup'>;

export function SignupScreen({ navigation }: Props) {
  const { signup } = useAuth();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [job, setJob] = useState('');
  const [residence, setResidence] = useState('');
  const [gender, setGender] = useState<Gender>('MALE');
  const [bio, setBio] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [photoPath, setPhotoPath] = useState<string | undefined>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);

  const pickPhoto = async () => {
    if (photoUploading) return;
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setError('사진 접근 권한이 필요합니다.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.65,
    });
    if (result.canceled || !result.assets[0]?.uri) return;

    const localUri = result.assets[0].uri;
    setPhotoUri(localUri);
    setPhotoUploading(true);
    setError('');
    try {
      const name = loginId.trim() || 'photo';
      const uploaded = await uploadPhoto(localUri, `${name}.jpg`);
      setPhotoPath(uploaded.filePath);
      setPhotoUri(uploaded.photoUrl);
    } catch (e) {
      setPhotoPath(undefined);
      setError(e instanceof Error ? e.message : '사진 업로드 실패');
    } finally {
      setPhotoUploading(false);
    }
  };

  const onSubmit = async () => {
    setError('');
    if (!loginId.trim() || !password) {
      setError('아이디와 비밀번호를 입력하세요.');
      return;
    }
    if (!nickname.trim()) {
      setError('이름을 입력하세요.');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate.trim())) {
      setError('생년월일은 YYYY-MM-DD 형식입니다. 예: 1998-03-12');
      return;
    }
    if (!job.trim() || !residence.trim()) {
      setError('직업과 거주지를 입력하세요.');
      return;
    }
    if (photoUploading) {
      setError('사진 업로드가 끝날 때까지 기다려 주세요.');
      return;
    }
    setLoading(true);
    try {
      await signup({
        loginId: loginId.trim(),
        password,
        nickname: nickname.trim(),
        gender,
        birthDate: birthDate.trim(),
        job: job.trim(),
        residence: residence.trim(),
        bio: bio.trim() || undefined,
        photoPath,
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
          <Text style={typography.subtitle}>
            아이디, 비밀번호, 이름, 생년월일, 직업, 거주지, 성별, 소개, 사진을 입력하세요.
          </Text>

          <View style={styles.form}>
            <TextField label="아이디" autoCapitalize="none" value={loginId} onChangeText={setLoginId} />
            <TextField label="비밀번호" secureTextEntry value={password} onChangeText={setPassword} />

            <View style={styles.topRow}>
              <PhotoPickColumn uri={photoUri} onChangePress={pickPhoto} uploading={photoUploading} />
              <View style={styles.fields}>
                <TextField label="이름" value={nickname} onChangeText={setNickname} />
                <TextField
                  label="생년월일 (YYYY-MM-DD)"
                  value={birthDate}
                  onChangeText={setBirthDate}
                  placeholder="1998-03-12"
                  autoCapitalize="none"
                />
                <TextField label="직업" value={job} onChangeText={setJob} />
                <TextField label="거주지" value={residence} onChangeText={setResidence} />
                <Text style={typography.label}>성별</Text>
                <View style={styles.row}>
                  {(['MALE', 'FEMALE'] as Gender[]).map((g) => (
                    <Pressable
                      key={g}
                      onPress={() => setGender(g)}
                      style={[styles.chip, gender === g && styles.chipOn]}
                    >
                      <Text style={[styles.chipText, gender === g && styles.chipTextOn]}>
                        {g === 'MALE' ? '남' : '여'}
                      </Text>
                    </Pressable>
                  ))}
                </View>
                <TextField
                  label="자기소개"
                  value={bio}
                  onChangeText={setBio}
                  multiline
                  style={{ height: 80, textAlignVertical: 'top', paddingTop: 12 }}
                />
              </View>
            </View>

            {!!error && <Text style={styles.error}>{error}</Text>}
            <AppButton label="가입하기" onPress={onSubmit} loading={loading} />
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  fields: { flex: 1, gap: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.mist,
    backgroundColor: colors.white,
  },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { ...typography.body, color: colors.inkSoft },
  chipTextOn: { color: colors.white },
  error: { ...typography.body, color: colors.danger },
  linkWrap: { alignItems: 'center', paddingVertical: spacing.sm },
  link: { ...typography.body, color: colors.roseDeep },
});
