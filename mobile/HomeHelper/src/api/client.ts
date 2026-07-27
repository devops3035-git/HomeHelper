import axios from 'axios';


import {API_BASE_URL, REQUEST_TIMEOUT_MS} from '../config/env';
import {tokenStorage} from '../services/storage';


export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {'Content-Type': 'application/json'},
});


/** Called by the auth service when the refresh token is dead. */
let onSessionExpired: () => void = () => {};
export function setSessionExpiredHandler(handler: () => void): void {
  onSessionExpired = handler;
}


apiClient.interceptors.request.use(config => {
  const token = tokenStorage.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


// A single in-flight refresh, shared by every 401 that lands while it runs.
let refreshPromise : Promise<string> | null = null;


async function refreshAccessToken() {
  const refreshToken = tokenStorage.getRefreshToken();
  if (!refreshToken) {
    throw new Error('No refresh token');
  }
  const {data} = await axios.post(
    `${API_BASE_URL}/auth/refresh`,
    {refresh_token: refreshToken},
    {timeout: REQUEST_TIMEOUT_MS},
  );
  tokenStorage.save({
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
  });
  return data.access_token;
}


apiClient.interceptors.response.use(
  response => response,
  async error => {
    const original = error.config;
    const isAuthCall = original?.url?.includes('/auth/session') || original?.url?.includes('/auth/refresh');


    if (error.response?.status === 401 && original && !original._retried && !isAuthCall) {
      original._retried = true;
      try {
        refreshPromise = refreshPromise || refreshAccessToken();
        const token = await refreshPromise;
        refreshPromise = null;
        original.headers.Authorization = `Bearer ${token}`;
        return apiClient(original);
      } catch (refreshError) {
        refreshPromise = null;
        tokenStorage.clear();
        onSessionExpired();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(normaliseError(error));
  },
);


/** Turns any axios failure into a plain, showable message. */
export function normaliseError(error: unknown): Error {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.error?.message;
    if (message) {
      return new Error(message);
    }
    if (error.code === 'ECONNABORTED' || error.message === 'Network Error') {
      return new Error('No connection. Check your network.');
    }
    return new Error(error.message || 'Something went wrong. Try again.');
  }
  return new Error('Something went wrong. Try again.');
}


export default apiClient;
