import { apiFetch } from './api';

export const generateIdempotencyKey = (userId = 'USER101') => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `ORDER-${userId}-${dateStr}-${randomStr}`;
};

export const placeOrder = async (orderPayload, idempotencyKey) => {
  console.log(`[SafeCart Order] Placing order with Idempotency-Key: ${idempotencyKey}`);

  const response = await apiFetch('/orders', {
    method: 'POST',
    headers: { 'Idempotency-Key': idempotencyKey },
    body: JSON.stringify(orderPayload)
  });

  return response;
};

export const getOrderById = async (orderId) => {
  const order = await apiFetch(`/orders/${orderId}`);
  if (!order.timeline) {
    order.timeline = [
      { step: 'Order Placed', status: 'done', timestamp: new Date(order.createdAt).toLocaleTimeString() },
      { step: 'Inventory Reserved', status: 'done', timestamp: new Date(order.createdAt).toLocaleTimeString() },
      { step: 'Payment Completed', status: 'done', timestamp: new Date(order.createdAt).toLocaleTimeString() },
      { step: 'Order Confirmed', status: 'done', timestamp: new Date(order.createdAt).toLocaleTimeString() },
      { step: 'Preparing', status: 'active', timestamp: 'In progress...' },
      { step: 'Shipped', status: 'pending', timestamp: 'Pending' },
      { step: 'Delivered', status: 'pending', timestamp: 'Pending' },
    ];
  }
  return order;
};

export const getAllOrders = async () => {
  return await apiFetch('/orders');
};

export const cancelOrder = async (orderId) => {
  return await apiFetch(`/orders/${orderId}/cancel`, {
    method: 'POST'
  });
};

export const deleteOrderUser = async (orderId) => {
  return await apiFetch(`/orders/${orderId}`, {
    method: 'DELETE'
  });
};

export const deleteOrderAdmin = async (orderId) => {
  return await apiFetch(`/admin/orders/${orderId}`, {
    method: 'DELETE'
  });
};

export const updateOrderRateAdmin = async (orderId, totalRate) => {
  return await apiFetch(`/admin/orders/${orderId}/rate`, {
    method: 'PUT',
    body: JSON.stringify({ total: totalRate })
  });
};

export const getSuccessfulPayments = async () => {
  return await apiFetch('/admin/payments/successful');
};
