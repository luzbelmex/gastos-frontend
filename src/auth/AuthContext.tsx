import { useCallback, useEffect, useState } from 'react'
import type { PropsWithChildren } from 'react'
import { api } from '../api/http'
import { AuthContext } from './authTypes'
import type { User } from './authTypes'

type AuthResponse = { token: string; user: User }

const tokenKey = 'gastos.auth-token'

function messageFromError(error: unknown): string {
  if (typeof error === 'object' && error && 'response' in error) {
    const response = (error as { response?: { data?: { message?: string } } })
      .response
    return response?.data?.message ?? 'No fue posible conectar con la API.'
  }
  return 'No fue posible conectar con la API. Revisa la configuración y tu red.'
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(() =>
    Boolean(localStorage.getItem(tokenKey))
  )

  useEffect(() => {
    if (!localStorage.getItem(tokenKey)) {
      return
    }
    api
      .get<{ user: User }>('/auth/me')
      .then(({ data }) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem(tokenKey)
      })
      .finally(() => setIsLoading(false))
  }, [])

  const authenticate = useCallback(async (path: string, body: object) => {
    try {
      const { data } = await api.post<AuthResponse>(path, body)
      localStorage.setItem(tokenKey, data.token)
      setUser(data.user)
    } catch (error) {
      throw new Error(messageFromError(error))
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(tokenKey)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login: (email, password) =>
          authenticate('/auth/login', { email, password }),
        register: (name, email, password) =>
          authenticate('/auth/register', { name, email, password }),
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
