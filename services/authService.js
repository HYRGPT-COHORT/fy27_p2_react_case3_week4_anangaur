import client from '../api/client'

export const login = async (email, password) => {
  const form = new URLSearchParams({ username: email.trim().toLowerCase(), password })
  return (await client.post('/auth/login', form, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })).data
}

export const register = async ({ name, email, password, mobile }) =>
  (await client.post('/users/register', { name: name.trim(), email: email.trim().toLowerCase(), password, mobile })).data

export const getCurrentUser = async () => (await client.get('/users/me')).data
