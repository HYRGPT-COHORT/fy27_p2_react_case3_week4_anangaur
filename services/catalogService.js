import client from '../api/client'

export const getCategories = async () => (await client.get('/categories')).data
export const getProducts = async () => (await client.get('/products')).data
export const searchProducts = async (params) => (await client.get('/products/search', { params })).data
export const getProduct = async (productId) => (await client.get(`/products/${productId}`)).data
