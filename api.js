import axios from 'axios';

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', timeout: 15000, headers: { 'Content-Type': 'application/json' } });
let accessToken = null;
export function setAccessToken(token) { accessToken = token; }
api.interceptors.request.use(config => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});
api.interceptors.response.use(response => response, error => {
  if (error.code === 'ECONNABORTED') error.userMessage = 'The server took too long to respond. Please try again.';
  else if (!error.response) error.userMessage = 'Unable to reach the API. Check that the backend is running.';
  else error.userMessage = error.response.data?.message || `Request failed (${error.response.status}).`;
  return Promise.reject(error);
});
export const getErrorMessage = error => error?.userMessage || 'Something went wrong. Please try again.';
