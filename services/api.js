import axios from 'axios';

const DEFAULT_API_URL = 'http://localhost:3000';

/**
 * Normaliza a variável EXPO_PUBLIC_API_URL para garantir que aponte para a raiz da API (/api).
 */
function resolverBaseUrl() {
  const urlConfigurada = process.env.EXPO_PUBLIC_API_URL;
  const limpa = (urlConfigurada || DEFAULT_API_URL).trim().replace(/\/+$/, '');

  if (limpa.endsWith('/api')) {
    return limpa;
  }

  return `${limpa}/api`;
}

export const API_BASE_URL = resolverBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
