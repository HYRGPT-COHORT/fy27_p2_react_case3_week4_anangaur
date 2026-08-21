import client from '../api/client'

export const getCartSummary = async () => (await client.get('/cart/summary')).data
export const addCartItem = async (productId, quantity) => (await client.post('/cart/add', { product_id: productId, quantity })).data
export const updateCartItem = async (itemId, quantity) => (await client.put(`/cart/update/${itemId}`, { quantity })).data
export const removeCartItem = async (itemId) => (await client.delete(`/cart/remove/${itemId}`)).data
