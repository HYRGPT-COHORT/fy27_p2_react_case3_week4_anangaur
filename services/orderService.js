import client from '../api/client'

export const checkout = async (paymentMethod) => (await client.post('/orders/checkout', { payment_method: paymentMethod })).data
export const getOrders = async () => (await client.get('/orders/me')).data
export const getOrderDetails = async (orderId) => (await client.get(`/orders/details/${orderId}`)).data
