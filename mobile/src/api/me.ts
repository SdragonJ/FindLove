import { apiRequest } from './client';
import { Gender } from '../types';

export type MyProfile = {
  memberId: number;
  loginId: string;
  nickname: string;
  gender: Gender;
  age: number;
  birthDate: string;
  grade: string;
  bio?: string | null;
  mbti?: string | null;
  job?: string | null;
  residence?: string | null;
  photoUrl?: string | null;
  photoPath?: string | null;
};

export function fetchMyProfile(token: string) {
  return apiRequest<MyProfile>('/api/me', { token });
}

export function updateMyProfile(
  token: string,
  body: {
    nickname?: string;
    gender?: Gender;
    birthDate?: string;
    bio?: string;
    mbti?: string;
    job?: string;
    residence?: string;
    photoPath?: string;
  },
) {
  return apiRequest<MyProfile>('/api/me', {
    method: 'PUT',
    token,
    body,
  });
}
