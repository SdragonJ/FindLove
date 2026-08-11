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
import { fetchAdminMembers, updateAdminMember } from '../api/admin';
import { uploadPhoto } from '../api/upload';
import { AppButton } from '../components/AppButton';
import { PhotoPickColumn } from '../components/PhotoPickColumn';
import { TextField } from '../components/TextField';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme/colors';
import { typography } from '../theme/typography';
import { AdminMember, Gender, Grade } from '../types';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AdminEditMember'>;

export function AdminEditMemberScreen({ navigation, route }: Props) {
  const { user } = useAuth();
  const memberId = route.params.memberId;
  const [member, setMember] = useState<AdminMember | null>(null);
  const [nickname, setNickname] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [job, setJob] = useState('');
  const [residence, setResidence] = useState('');
  const [bio, setBio] = useState('');
  const [mbti, setMbti] = useState('');
  const [gender, setGender] = useState<Gender>('MALE');
  const [grade, setGrade] = useState<Grade>('BRONZE');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [photoPath, setPhotoPath] = useState<string | undefined>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);

  useEffect(() => {
    (async () => {
      if (!user?.token) return;
      try {
        const list = await fetchAdminMembers(user.token);
        const found = list.find((m) => m.memberId === memberId);
        if (!found) {
          setError('회원을 찾을 수 없습니다.');
          return;
        }
        setMember(found);
        setNickname(found.nickname);
        setBirthDate(found.birthDate ?? '');
        setJob(found.job ?? '');
        setResidence(found.residence ?? '');
        setBio(found.bio ?? '');
        setMbti(found.mbti ?? '');
        setGender(found.gender);
        setGrade(found.grade);
        setPhotoUri(found.photoUrl ?? null);
        setPhotoPath(found.photoPath ?? undefined);
      } catch (e) {
        setError(e instanceof Error ? e.message : '불러오기 실패');
      }
    })();
  }, [memberId, user?.token]);

  const pickPhoto = async () => {
    if (!member || photoUploading) return;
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
      // 선택 즉시 업로드 — 저장 버튼에서 오래 기다리지 않음
      const uploaded = await uploadPhoto(localUri, `${member.loginId}.jpg`);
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
    if (!user?.token || !member) return;
    if (photoUploading) {
      setError('사진 업로드가 끝날 때까지 기다려 주세요.');
      return;
    }
    if (birthDate && !/^\d{4}-\d{2}-\d{2}$/.test(birthDate.trim())) {
      setError('생년월일은 YYYY-MM-DD 형식입니다.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await updateAdminMember(user.token, memberId, {
        nickname: nickname.trim(),
        gender,
        grade,
        birthDate: birthDate.trim() || undefined,
        bio: bio.trim(),
        mbti: mbti.trim(),
        job: job.trim(),
        residence: residence.trim(),
        photoPath,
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
          <Text style={styles.back}>← 목록</Text>
        </Pressable>
        <Text style={typography.title}>회원 수정</Text>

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
          </View>
        </View>

        {!!error && <Text style={styles.error}>{error}</Text>}
        <AppButton label="저장" onPress={onSave} loading={loading} />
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
  fields: {
    flex: 1,
    gap: spacing.sm,
  },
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
