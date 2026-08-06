import { apiRequest } from './client';
import { AuthUser, SignupPayload } from '../types';

export function login(email: string, password: string) {
  return apiRequest<AuthUser>('/api/auth/login', {
    method: 'POST',
    body: { email, password },
  });
}

export function signup(payload: SignupPayload) {
  return apiRequest<AuthUser>('/api/auth/signup', {
    method: 'POST',
    body: payload,
  });
}
