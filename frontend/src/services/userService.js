import api, { unwrap } from './api';
export const userService = {
  me: async () => unwrap(await api.get('/users/me')),
  update: async (payload) => unwrap(await api.put('/users/me', payload)),
};
