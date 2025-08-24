"use client"

import { useState, useEffect } from "react"

const RoomSizeInput = ({ value, onChange, required = false }) => {
  const [roomSize, setRoomSize] = useState({
    length: "",
    width: "",
    height: "",
    ...value,
  })

  useEffect(() => {
    if (value) {
      setRoomSize({ ...roomSize, ...value })
    }
  }, [value])

  const handleChange = (field, val) => {
    const newRoomSize = { ...roomSize, [field]: val }
    setRoomSize(newRoomSize)
    if (onChange) {
      onChange(newRoomSize)
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Length (ft)</label>
        <input
          type="number"
          value={roomSize.length}
          onChange={(e) => handleChange("length", e.target.value)}
          placeholder="0"
          min="0"
          step="0.1"
          required={required}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Width (ft)</label>
        <input
          type="number"
          value={roomSize.width}
          onChange={(e) => handleChange("width", e.target.value)}
          placeholder="0"
          min="0"
          step="0.1"
          required={required}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Height (ft)</label>
        <input
          type="number"
          value={roomSize.height}
          onChange={(e) => handleChange("height", e.target.value)}
          placeholder="0"
          min="0"
          step="0.1"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
        />
      </div>
    </div>
  )
}

export default RoomSizeInput
