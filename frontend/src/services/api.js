// SafeCart API Service Layer

const API_BASE_URL = '/api';

export const getAuthToken = () => localStorage.getItem('safecart_token');

export const apiFetch = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const savedUser = localStorage.getItem('safecart_user');
  const user = savedUser ? JSON.parse(savedUser) : null;
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(user && user.role ? { 'X-User-Role': user.role } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(errorData.message || 'API request failed');
    }

    if (response.status === 204) {
      return null;
    }

    const text = await response.text();
    return text ? JSON.parse(text) : null;
  } catch (err) {
    console.warn(`[SafeCart API] Call to ${endpoint} failed or offline. Using local fallback state.`, err);
    throw err;
  }
};
