import { createContext, useCallback, useContext, useState } from 'react'
import { getErrorMessage, setAccessToken } from '../api/client'
import * as authService from '../services/authService'

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [access, setAccess] = useState(null)
  const [, setRefreshToken] = useState(null)
  const [loading, setLoading] = useState(false)

  const logout = useCallback(() => { setAccessToken(null); setAccess(null); setRefreshToken(null); setUser(null) }, [])
  const refreshUser = useCallback(async () => {
    try { setUser(await authService.getCurrentUser()) }
    catch (error) { logout(); throw new Error(getErrorMessage(error)) }
  }, [logout])
  const login = useCallback(async (email, password) => {
    setLoading(true)
    try {
      const response = await authService.login(email, password)
      setAccessToken(response.access_token); setAccess(response.access_token); setRefreshToken(response.refresh_token ?? null)
      setUser(response.user ?? (await authService.getCurrentUser()))
    } catch (error) { throw new Error(getErrorMessage(error)) } finally { setLoading(false) }
  }, [])
  const register = useCallback(async (name, email, password, mobile) => {
    setLoading(true)
    try { await authService.register({ name, email, password, mobile }) }
    catch (error) { throw new Error(getErrorMessage(error)) } finally { setLoading(false) }
  }, [])

  return <AuthContext.Provider value={{ user, authenticated: Boolean(access && user), loading, login, register, logout, refreshUser }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const value = useContext(AuthContext)
  if (!value) throw new Error('Auth context missing')
  return value
}
