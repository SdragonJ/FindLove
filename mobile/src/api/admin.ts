import { apiRequest } from './client';
import { AdminMember, Gender, Grade } from '../types';

export function fetchAdminMembers(token: string) {
  return apiRequest<AdminMember[]>('/api/admin/members', { token });
}

export function updateAdminMember(
  token: string,
  memberId: number,
  body: {
    nickname?: string;
    gender?: Gender;
    grade?: Grade;
    birthDate?: string;
    bio?: string;
    mbti?: string;
    job?: string;
    residence?: string;
    photoPath?: string;
  },
) {
  return apiRequest<AdminMember>(`/api/admin/members/${memberId}`, {
    method: 'PUT',
    token,
    body,
  });
}
