import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fetchMyProfile, updateMyProfile } from '../api/me';
import { uploadPhoto } from '../api/upload';
import { AppButton } from '../components/AppButton';
import { PhotoPickColumn } from '../components/PhotoPickColumn';
import { TextField } from '../components/TextField';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';
import { Gender } from '../types';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'MyProfile'>;

export function MyProfileScreen({ navigation }: Props) {
  const { user, updateUser } = useAuth();
  const [nickname, setNickname] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [job, setJob] = useState('');
  const [residence, setResidence] = useState('');
  const [bio, setBio] = useState('');
  const [mbti, setMbti] = useState('');
  const [gender, setGender] = useState<Gender>('MALE');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [photoPath, setPhotoPath] = useState<string | undefined>();
  const [gradeLabel, setGradeLabel] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      if (!user?.token) return;
      try {
        const me = await fetchMyProfile(user.token);
        setNickname(me.nickname);
        setBirthDate(me.birthDate ?? '');
        setJob(me.job ?? '');
        setResidence(me.residence ?? '');
        setBio(me.bio ?? '');
        setMbti(me.mbti ?? '');
        setGender(me.gender);
        setPhotoUri(me.photoUrl ?? null);
        setPhotoPath(me.photoPath ?? undefined);
        setGradeLabel(
          me.grade === 'GOLD' ? '골드' : me.grade === 'SILVER' ? '실버' : '브론즈',
        );
        setReady(true);
      } catch (e) {
        setError(e instanceof Error ? e.message : '불러오기 실패');
      }
    })();
  }, [user?.token]);

  const pickPhoto = async () => {
    if (!user || photoUploading) return;
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setError('사진 권한이 필요합니다.');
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
      const uploaded = await uploadPhoto(localUri, `${user.loginId}.jpg`);
      setPhotoPath(uploaded.filePath);
      setPhotoUri(uploaded.photoUrl);
    } catch (e) {
      setPhotoPath(undefined);
      setError(e instanceof Error ? e.message : '사진 업로드 실패');
    } finally {
      setPhotoUploading(false);
    }
  };

  const onSave = async () => {
    if (!user?.token) return;
    if (photoUploading) {
      setError('사진 업로드가 끝날 때까지 기다려 주세요.');
      return;
    }
    if (!nickname.trim()) {
      setError('이름을 입력하세요.');
      return;
    }
    if (birthDate && !/^\d{4}-\d{2}-\d{2}$/.test(birthDate.trim())) {
      setError('생년월일은 YYYY-MM-DD 형식입니다.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const me = await updateMyProfile(user.token, {
        nickname: nickname.trim(),
        gender,
        birthDate: birthDate.trim() || undefined,
        bio: bio.trim(),
        mbti: mbti.trim(),
        job: job.trim(),
        residence: residence.trim(),
        photoPath,
      });
      await updateUser({
        nickname: me.nickname,
        gender: me.gender,
        photoUrl: me.photoUrl,
        bio: me.bio,
      });
      navigation.goBack();
    } catch (e) {
      setError(e instanceof Error ? e.message : '저장 실패');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={[colors.blush, colors.ivory]} style={styles.root}>
      <ScrollView contentContainerStyle={styles.inner}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← 돌아가기</Text>
        </Pressable>
        <Text style={typography.title}>내 정보</Text>
        <Text style={typography.subtitle}>
          {user?.loginId ? `등급 ${gradeLabel}` : '프로필을 수정하세요'}
        </Text>

        {ready && (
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
              <TextField label="자기소개" value={bio} onChangeText={setBio} />
              <TextField
                label="MBTI"
                value={mbti}
                onChangeText={setMbti}
                autoCapitalize="characters"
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
                      {g === 'MALE' ? '남' : '여'}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        )}

        {!!error && <Text style={styles.error}>{error}</Text>}
        <AppButton label="저장" onPress={onSave} loading={loading} disabled={!ready} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  inner: { padding: spacing.lg, paddingTop: 56, gap: spacing.md, paddingBottom: 48 },
  back: { ...typography.label, color: colors.roseDeep },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  fields: { flex: 1, gap: spacing.sm },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.mist,
    backgroundColor: colors.white,
  },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { ...typography.body, color: colors.inkSoft },
  chipTextOn: { color: colors.white },
  error: { ...typography.body, color: colors.danger },
});
