import { request } from './request.js';

export const getProducts = () => request('/products');
export const createProduct = (data) => request('/products', { method: 'POST', body: data });
export const updateProduct = (id, data) => request(`/products/${id}`, { method: 'PATCH', body: data });
export const deleteProduct = (id) => request(`/products/${id}`, { method: 'DELETE' });
export const getProduct = (id) => request(`/products/${id}`);
