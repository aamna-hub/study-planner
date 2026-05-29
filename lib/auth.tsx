'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { User } from './types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  loginWithGoogle: () => Promise<void>
  // Placeholder for IBM App ID integration
  loginWithIBMAppId: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email: string, _password: string) => {
    setIsLoading(true)
    // TODO: Integrate with IBM App ID or your backend API
    // This is a placeholder for demonstration
    await new Promise(resolve => setTimeout(resolve, 1000))
    setUser({
      id: '1',
      name: email.split('@')[0],
      email,
    })
    setIsLoading(false)
  }, [])

  const signup = useCallback(async (name: string, email: string, _password: string) => {
    setIsLoading(true)
    // TODO: Integrate with IBM App ID or your backend API
    await new Promise(resolve => setTimeout(resolve, 1000))
    setUser({
      id: '1',
      name,
      email,
    })
    setIsLoading(false)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const loginWithGoogle = useCallback(async () => {
    setIsLoading(true)
    // TODO: Integrate with Google OAuth via IBM App ID
    await new Promise(resolve => setTimeout(resolve, 1000))
    setUser({
      id: '1',
      name: 'Google User',
      email: 'user@gmail.com',
    })
    setIsLoading(false)
  }, [])

  const loginWithIBMAppId = useCallback(async () => {
    setIsLoading(true)
    // TODO: Integrate with IBM Cloud App ID
    // Documentation: https://cloud.ibm.com/docs/appid
    // 
    // Example integration:
    // const appId = new AppID();
    // await appId.init({
    //   clientId: process.env.NEXT_PUBLIC_IBM_APPID_CLIENT_ID,
    //   discoveryEndpoint: process.env.NEXT_PUBLIC_IBM_APPID_DISCOVERY_ENDPOINT,
    // });
    // const tokens = await appId.signin();
    // const userInfo = await appId.getUserInfo(tokens.accessToken);
    
    await new Promise(resolve => setTimeout(resolve, 1000))
    setUser({
      id: '1',
      name: 'IBM User',
      email: 'user@ibm.com',
    })
    setIsLoading(false)
  }, [])

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      signup,
      logout,
      loginWithGoogle,
      loginWithIBMAppId,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
