import { apiRequest } from './api';
import { saveTokens, clearTokens } from './token.service';
import type { User } from '@/types';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}

export async function login(
  credentials: LoginCredentials,
): Promise<AuthResponse> {
  const response = await apiRequest<AuthResponse>('/auth/login/', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

  await saveTokens(response.access, response.refresh);

  return response;
}

export async function register(
  data: RegisterData,
): Promise<AuthResponse> {
  const response = await apiRequest<AuthResponse>('/auth/register/', {
    method: 'POST',
    body: JSON.stringify(data),
  });

  await saveTokens(response.access, response.refresh);

  return response;
}

export async function logout(): Promise<void> {
  await clearTokens();
}

export async function getCurrentUser(): Promise<User> {
  return apiRequest<User>('/auth/me/');
}

export async function resetPassword(
  uid: string,
  token: string,
  password: string,
): Promise<{ detail: string }> {
  return apiRequest('/auth/password-reset/confirm/', {
    method: 'POST',
    body: JSON.stringify({
      uid,
      token,
      password,
    }),
  });
}
export async function requestPasswordReset(
  email: string,
): Promise<{ detail: string }> {
  return apiRequest('/auth/password-reset/', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}
