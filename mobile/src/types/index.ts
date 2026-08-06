export type Gender = 'MALE' | 'FEMALE';
export type Grade = 'BRONZE' | 'SILVER' | 'GOLD';

export type AuthUser = {
  token: string;
  userId: number;
  email: string;
  nickname: string;
  gender: Gender;
  grade: Grade;
  photoUrl?: string | null;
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
  email: string;
  password: string;
  nickname: string;
  gender: Gender;
  birthDate: string;
  grade?: Grade;
  /** 로컬 상대경로 photos/xxx.jpg 또는 http(s) URL */
  photoPath?: string;
  bio?: string;
};
