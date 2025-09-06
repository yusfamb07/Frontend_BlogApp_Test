export interface User {
  id: string
  email: string
  name: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

// Simple demo credentials - in production, use proper authentication
const DEMO_CREDENTIALS = {
  email: "admin@blog.com",
  password: "admin123",
}

const DEMO_USER: User = {
  id: "1",
  email: "admin@blog.com",
  name: "Admin User",
}

export const authService = {
  login: async (email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      localStorage.setItem("auth_user", JSON.stringify(DEMO_USER))
      return { success: true, user: DEMO_USER }
    }

    return { success: false, error: "Invalid email or password" }
  },

  logout: () => {
    localStorage.removeItem("auth_user")
  },

  getCurrentUser: (): User | null => {
    if (typeof window === "undefined") return null

    try {
      const userStr = localStorage.getItem("auth_user")
      return userStr ? JSON.parse(userStr) : null
    } catch {
      return null
    }
  },

  isAuthenticated: (): boolean => {
    return authService.getCurrentUser() !== null
  },
}
