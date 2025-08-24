import api from "./axios"

export const adminService = {
  // Get dashboard stats
  getStats: async () => {
    const response = await api.get("/admin/stats")
    return response.data
  },

  // Get all products for admin
  getProducts: async (params = {}) => {
    const response = await api.get("/admin/products", { params })
    return response.data
  },

  // Get all orders for admin
  getOrders: async (params = {}) => {
    const response = await api.get("/admin/orders", { params })
    return response.data
  },

  // Update order status
  updateOrderStatus: async (orderId, status) => {
    const response = await api.put(`/admin/orders/${orderId}/status`, { status })
    return response.data
  },
}
