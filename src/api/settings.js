import { request } from './request.js';

export const getSettings = () => request('/settings');
export const updateSettings = (data) => request('/settings', { method: 'PATCH', body: data });
export const resetData = () => request('/data', { method: 'DELETE' });
