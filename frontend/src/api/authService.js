import api from "./axios"

export const authService = {
  // Register user
  register: async (userData) => {
    const response = await api.post("/auth/register", userData)
    return response.data
  },

  // Login with email and password
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials)
    if (response.data.token) {
      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.user))
    }
    return response.data
  },

  // Send OTP
  sendOTP: async (email) => {
    const response = await api.post("/auth/send-otp", { email })
    return response.data
  },

  // Verify OTP
  verifyOTP: async (email, otp) => {
    const response = await api.post("/auth/verify-otp", { email, otp })
    if (response.data.token) {
      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.user))
    }
    return response.data
  },

  // Get user profile
  getProfile: async () => {
    const response = await api.get("/auth/profile")
    return response.data
  },

  // Update profile
  updateProfile: async (userData) => {
    const response = await api.put("/auth/profile", userData)
    return response.data
  },

  // Logout
  logout: () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    const user = localStorage.getItem("user")
    return user ? JSON.parse(user) : null
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem("token")
  },

  // Check if user is admin
  isAdmin: () => {
    const user = authService.getCurrentUser()
    return user && user.role === "admin"
  },
}
