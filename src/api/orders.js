import { request } from './request.js';
import { formatDateTime } from '../utils/format.js';

function normalizeOrder(order) {
  return { ...order, id: order.orderNumber, date: formatDateTime(order.createdAt) };
}

export const getOrders = async () => {
  const orders = await request('/orders');
  return orders.map(normalizeOrder);
};

export const createOrder = async (data) => {
  const result = await request('/orders', { method: 'POST', body: data });
  return { order: normalizeOrder(result.order), products: result.products };
};
