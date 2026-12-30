import api, { unwrap } from './api';
export const authService = {
  login: async (credentials) => unwrap(await api.post('/auth/login', credentials)),
  register: async (payload) => unwrap(await api.post('/auth/register', payload)),
};
