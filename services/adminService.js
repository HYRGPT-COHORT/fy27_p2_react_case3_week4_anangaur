import client from '../api/client'

export const createProduct = async (product) => (await client.post('/admin/products', product)).data
export const updateProduct = async (productId, product) => (await client.put(`/admin/products/${productId}`, product)).data
export const deactivateProduct = async (productId) => (await client.delete(`/admin/products/${productId}`)).data
export const getAllOrders = async () => (await client.get('/admin/orders')).data
