export type Gender = 'MALE' | 'FEMALE';

export function genderLabel(g: Gender): string {
  return g === 'MALE' ? '남' : '여';
}

/** 회원정보관리 메타: 성별 · 나이 · MBTI · 직업 · 거주지 */
export function memberMetaLine(m: {
  gender: Gender;
  age?: number | null;
  mbti?: string | null;
  job?: string | null;
  residence?: string | null;
}): string {
  return [
    genderLabel(m.gender),
    m.age != null ? `${m.age}세` : null,
    m.mbti?.trim() || null,
    m.job?.trim() || null,
    m.residence?.trim() || null,
  ]
    .filter(Boolean)
    .join(' · ');
}

export type Grade = 'BRONZE' | 'SILVER' | 'GOLD';
export type AccountRole = 'USER' | 'ADMIN';

export type AuthUser = {
  token: string;
  userId: number;
  loginId: string;
  nickname: string;
  gender: Gender;
  grade: Grade;
  photoUrl?: string | null;
  bio?: string | null;
  role: AccountRole;
};

export type ProfileCard = {
  id: number;
  nickname: string;
  age: number;
  grade: Grade;
  photoUrl?: string | null;
  bio?: string | null;
  mbti?: string | null;
};

export type SignupPayload = {
  loginId: string;
  password: string;
  nickname: string;
  gender: Gender;
  birthDate: string;
  job: string;
  residence: string;
  bio?: string;
  photoPath?: string;
};

export type AdminMember = {
  memberId: number;
  accountId: number;
  loginId: string;
  nickname: string;
  gender: Gender;
  age: number;
  birthDate?: string | null;
  grade: Grade;
  bio?: string | null;
  mbti?: string | null;
  job?: string | null;
  residence?: string | null;
  photoUrl?: string | null;
  photoPath?: string | null;
};
