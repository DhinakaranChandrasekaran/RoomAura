import api from "./axios"

export const cartService = {
  // Get user cart
  getCart: async () => {
    const response = await api.get("/cart")
    return response.data
  },

  // Add item to cart
  addToCart: async (productId, quantity, roomSize) => {
    const response = await api.post("/cart/add", {
      productId,
      quantity,
      roomSize,
    })
    return response.data
  },

  // Update cart item
  updateCartItem: async (productId, quantity) => {
    const response = await api.put("/cart/update", {
      productId,
      quantity,
    })
    return response.data
  },

  // Remove item from cart
  removeFromCart: async (productId) => {
    const response = await api.delete(`/cart/remove/${productId}`)
    return response.data
  },

  // Clear entire cart
  clearCart: async () => {
    const response = await api.delete("/cart/clear")
    return response.data
  },
}
