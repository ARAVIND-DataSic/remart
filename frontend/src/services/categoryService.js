import api, { unwrap } from './api';
export const categoryService = { list: async () => unwrap(await api.get('/categories')) };
