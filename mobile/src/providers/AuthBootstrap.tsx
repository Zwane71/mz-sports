
import { useEffect } from 'react';

import { getAccessToken } from '@/services/token.service';
import { getCurrentUser } from '@/services/auth.service';
import { useAuthStore } from '@/stores/auth.store';

export default function AuthBootstrap() {
  useEffect(() => {
    async function restoreSession() {
      const { setUser, setLoading, clearAuth } =
        useAuthStore.getState();

      try {
        const token = await getAccessToken();

        if (!token) {
          setLoading(false);
          return;
        }

        const user = await getCurrentUser();
        setUser(user);
      } catch {
        clearAuth();
      }
    }

    restoreSession();
  }, []);

  return null;
}
