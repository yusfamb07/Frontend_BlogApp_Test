"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { type AuthState, authService } from "@/lib/auth"

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing authentication on mount
    const user = authService.getCurrentUser()
    setState({
      user,
      isAuthenticated: !!user,
    })
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    const result = await authService.login(email, password)

    if (result.success && result.user) {
      setState({
        user: result.user,
        isAuthenticated: true,
      })
    }

    return result
  }

  const logout = () => {
    authService.logout()
    setState({
      user: null,
      isAuthenticated: false,
    })
  }

  return <AuthContext.Provider value={{ ...state, login, logout, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
