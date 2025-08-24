import api from "./axios"

export const orderService = {
  // Create new order
  createOrder: async (orderData) => {
    const response = await api.post("/orders", orderData)
    return response.data
  },

  // Get user's orders
  getMyOrders: async () => {
    const response = await api.get("/orders/my-orders")
    return response.data
  },

  // Get specific order
  getOrder: async (id) => {
    const response = await api.get(`/orders/${id}`)
    return response.data
  },

  // Create payment intent
  createPaymentIntent: async (orderId) => {
    const response = await api.post("/orders/create-payment-intent", { orderId })
    return response.data
  },

  // Update payment status
  updatePaymentStatus: async (orderId, paymentData) => {
    const response = await api.put(`/orders/${orderId}/payment`, paymentData)
    return response.data
  },

  // Cancel order
  cancelOrder: async (orderId) => {
    const response = await api.put(`/orders/${orderId}/cancel`)
    return response.data
  },

  // Request refund
  requestRefund: async (orderId, reason) => {
    const response = await api.put(`/orders/${orderId}/refund`, { reason })
    return response.data
  },
}
