
import {
  getAccessToken,
  getRefreshToken,
  saveTokens,
  clearTokens,
} from './token.service';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

type ApiOptions = RequestInit;

async function sendRequest(
  endpoint: string,
  options: ApiOptions,
  token: string | null,
) {
  return fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error('API URL has not been configured.');
  }

  const isAuthEndpoint =
    endpoint.startsWith('/auth/login/') ||
    endpoint.startsWith('/auth/register/') ||
    endpoint.startsWith('/auth/token/refresh/');

  const accessToken = isAuthEndpoint
    ? null
    : await getAccessToken();

  let response = await sendRequest(
    endpoint,
    options,
    accessToken,
  );

  if (response.status === 401 && !isAuthEndpoint) {
    const refreshToken = await getRefreshToken();

    if (!refreshToken) {
      await clearTokens();
      throw new Error('Your session has expired. Please log in again.');
    }

    try {
      const refreshResponse = await fetch(
        `${API_BASE_URL}/auth/token/refresh/`,
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ refresh: refreshToken }),
        },
      );

      if (!refreshResponse.ok) {
        throw new Error('Token refresh failed.');
      }

      const tokens = await refreshResponse.json();

      await saveTokens(
        tokens.access,
        tokens.refresh ?? refreshToken,
      );

      response = await sendRequest(
        endpoint,
        options,
        tokens.access,
      );
    } catch {
      await clearTokens();
      throw new Error('Your session has expired. Please log in again.');
    }
  }

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(
      errorMessage || `Request failed: ${response.status}`,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
