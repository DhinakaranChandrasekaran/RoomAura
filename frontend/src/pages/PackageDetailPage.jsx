"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Slider from "react-slick"
import { productService } from "../api/productService"
import { useCart } from "../context/CartContext"
import { useAuth } from "../context/AuthContext"
import RoomSizeInput from "../components/RoomSizeInput"
import DeliveryPincodeChecker from "../components/DeliveryPincodeChecker"

const PackageDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { isAuthenticated } = useAuth()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [roomSize, setRoomSize] = useState({ length: "", width: "", height: "" })
  const [roomCompatible, setRoomCompatible] = useState(null)
  const [isPincodeOpen, setIsPincodeOpen] = useState(false)
  const [addingToCart, setAddingToCart] = useState(false)

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      const response = await productService.getProduct(id)
      setProduct(response.product)
    } catch (error) {
      console.error("Error fetching product:", error)
      navigate("/404")
    } finally {
      setLoading(false)
    }
  }

  const checkRoomCompatibility = async () => {
    if (!roomSize.length || !roomSize.width) return

    try {
      const response = await productService.checkRoomSize(id, roomSize)
      setRoomCompatible(response.compatible)
    } catch (error) {
      console.error("Error checking room compatibility:", error)
    }
  }

  useEffect(() => {
    if (roomSize.length && roomSize.width) {
      checkRoomCompatibility()
    }
  }, [roomSize])

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login")
      return
    }

    setAddingToCart(true)
    try {
      await addToCart(product._id, quantity, roomSize)
      // Show success message
    } catch (error) {
      console.error("Error adding to cart:", error)
    } finally {
      setAddingToCart(false)
    }
  }

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      navigate("/login")
      return
    }

    await handleAddToCart()
    navigate("/checkout")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <button onClick={() => navigate("/")} className="btn-primary">
            Go Home
          </button>
        </div>
      </div>
    )
  }

  const imageSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  }

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <Slider {...imageSliderSettings}>
              {product.images?.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image || "/placeholder.svg?height=500&width=500&query=furniture"}
                    alt={`${product.name} - Image ${index + 1}`}
                    className="w-full h-96 object-cover"
                  />
                </div>
              )) || (
                <div className="relative">
                  <img src="/assorted-living-room-furniture.png" alt={product.name} className="w-full h-96 object-cover" />
                </div>
              )}
            </Slider>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? "text-yellow-400" : "text-gray-300"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-sm text-gray-500 ml-2">({product.reviews?.length || 0} reviews)</span>
                </div>
                <span className="text-sm text-gray-500">Category: {product.category}</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-gray-900">₹{product.price?.toLocaleString()}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-xl text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-semibold">
                    {discountPercentage}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${product.stock > 0 ? "bg-green-500" : "bg-red-500"}`}></div>
              <span className={`font-medium ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
              </span>
            </div>

            {/* Room Size Requirements */}
            {product.roomSizeRequirements && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Room Size Requirements</h3>
                <div className="text-sm text-blue-800">
                  <p>
                    Minimum: {product.roomSizeRequirements.minLength} × {product.roomSizeRequirements.minWidth} ×{" "}
                    {product.roomSizeRequirements.minHeight} ft
                  </p>
                  <p>
                    Maximum: {product.roomSizeRequirements.maxLength} × {product.roomSizeRequirements.maxWidth} ×{" "}
                    {product.roomSizeRequirements.maxHeight} ft
                  </p>
                </div>
              </div>
            )}

            {/* Room Size Input */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Check Room Compatibility</h3>
              <RoomSizeInput value={roomSize} onChange={setRoomSize} />
              {roomCompatible !== null && (
                <div
                  className={`mt-3 p-3 rounded-lg ${roomCompatible ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}
                >
                  <div className="flex items-center space-x-2">
                    {roomCompatible ? (
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                    <span className={`text-sm font-medium ${roomCompatible ? "text-green-800" : "text-red-800"}`}>
                      {roomCompatible
                        ? "This furniture fits your room!"
                        : "This furniture may not fit your room dimensions"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="font-medium text-gray-700">Quantity:</label>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-3 py-2 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0 || addingToCart}
                  className="flex-1 bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  {addingToCart ? (
                    <>
                      <div className="spinner mr-2"></div>
                      Adding...
                    </>
                  ) : (
                    "Add to Cart"
                  )}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className="flex-1 bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Buy Now
                </button>
              </div>

              <button
                onClick={() => setIsPincodeOpen(true)}
                className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Check Delivery Availability
              </button>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Description</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-200">
                    <span className="font-medium text-gray-700 capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <DeliveryPincodeChecker isOpen={isPincodeOpen} onClose={() => setIsPincodeOpen(false)} productId={product._id} />
    </div>
  )
}

export default PackageDetailPage
