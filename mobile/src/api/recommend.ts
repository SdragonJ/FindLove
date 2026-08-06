import { apiRequest } from './client';
import { ProfileCard } from '../types';

export function fetchRecommendations(token: string, limit = 1) {
  return apiRequest<ProfileCard[]>(`/api/recommendations?limit=${limit}`, {
    token,
  });
}
