"use client"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600">404</h1>
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">Page Not Found</h2>
          <p className="text-lg text-gray-600 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        </div>

        <div className="space-x-4">
          <Link
            to="/"
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors inline-block"
          >
            Go Home
          </Link>
          <Link
            to="/packages/all"
            className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors inline-block"
          >
            Browse Products
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default NotFoundPage
