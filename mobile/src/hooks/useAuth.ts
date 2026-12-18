
import { useAuthStore } from '@/stores/auth.store';
import { useQueryClient } from '@tanstack/react-query';
import {
  login as loginRequest,
  register as registerRequest,
  logout as logoutRequest,
  getCurrentUser,
} from '@/services/auth.service';
import type {
  LoginCredentials,
  RegisterData,
} from '@/services/auth.service';

export function useAuth() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );
  const isLoading = useAuthStore((state) => state.isLoading);

  const setUser = useAuthStore((state) => state.setUser);
  const setLoading = useAuthStore((state) => state.setLoading);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  async function login(credentials: LoginCredentials) {
    setLoading(true);

    try {
      const response = await loginRequest(credentials);
      setUser(response.user);
      return response.user;
    } finally {
      setLoading(false);
    }
  }

  async function register(data: RegisterData) {
    setLoading(true);

    try {
      const response = await registerRequest(data);
      setUser(response.user);
      return response.user;
    } finally {
      setLoading(false);
    }
  }

async function logout() {
  try {
    await logoutRequest();
  } finally {
    queryClient.clear();
    clearAuth();
  }
}

  async function restoreSession() {
    setLoading(true);

    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch {
      clearAuth();
    } finally {
      setLoading(false);
    }
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    restoreSession,
  };
}
