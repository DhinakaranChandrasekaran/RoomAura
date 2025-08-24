"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { cartService } from "../api/cartService"
import { useAuth } from "./AuthContext"

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(false)
  const { isAuthenticated } = useAuth()

  // Load cart when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadCart()
    } else {
      setCart(null)
    }
  }, [isAuthenticated])

  const loadCart = async () => {
    try {
      setLoading(true)
      const response = await cartService.getCart()
      setCart(response.cart)
    } catch (error) {
      console.error("Error loading cart:", error)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (productId, quantity = 1, roomSize = null) => {
    try {
      const response = await cartService.addToCart(productId, quantity, roomSize)
      setCart(response.cart)
      return response
    } catch (error) {
      throw error
    }
  }

  const updateCartItem = async (productId, quantity) => {
    try {
      const response = await cartService.updateCartItem(productId, quantity)
      setCart(response.cart)
      return response
    } catch (error) {
      throw error
    }
  }

  const removeFromCart = async (productId) => {
    try {
      const response = await cartService.removeFromCart(productId)
      setCart(response.cart)
      return response
    } catch (error) {
      throw error
    }
  }

  const clearCart = async () => {
    try {
      await cartService.clearCart()
      setCart(null)
    } catch (error) {
      throw error
    }
  }

  const getCartItemsCount = () => {
    if (!cart || !cart.items) return 0
    return cart.items.reduce((total, item) => total + item.quantity, 0)
  }

  const getCartTotal = () => {
    if (!cart || !cart.items) return 0
    return cart.items.reduce((total, item) => {
      return total + item.product.price * item.quantity
    }, 0)
  }

  const value = {
    cart,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    loadCart,
    getCartItemsCount,
    getCartTotal,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
