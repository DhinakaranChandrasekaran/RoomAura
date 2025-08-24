"use client"

import dynamic from "next/dynamic"

// Dynamically import the React app to avoid SSR issues
const ReactApp = dynamic(() => import("../src/App"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
          <span className="text-white font-bold text-2xl">R</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">RoomAura</h1>
        <p className="text-gray-600 mb-6">Smart Room E-Commerce Platform</p>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="text-sm text-gray-500 mt-4">Loading React application...</p>
      </div>
    </div>
  ),
})

export default function Page() {
  return <ReactApp />
}
