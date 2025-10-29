'use client'
import { useState } from 'react'

export default function QuantitySelector({ max }: { max: number }) {
  const [count, setCount] = useState(1)

  const increase = () => {
    if (count < max) setCount(count + 1)
  }

  const decrease = () => {
    if (count > 1) setCount(count - 1)
  }

  return (
    <>
      {/* 🔢 Controles de cantidad */}
      <div className="flex items-center justify-end gap-2 mt-1">
        <button
          onClick={decrease}
          className={`px-2 border rounded text-gray-600 hover:bg-gray-100 ${
            count === 1 ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          disabled={count === 1}
        >
          -
        </button>

        <span>{count}</span>

        <button
          onClick={increase}
          className={`px-2 border rounded text-gray-600 hover:bg-gray-100 ${
            count === max ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          disabled={count === max}
        >
          +
        </button>
      </div>

      {/* 📦 Límite máximo */}
      <div className="flex items-center justify-end gap-2 mt-1">
        <span className="text-gray-500 text-sm">
          Max {max} Unidades
        </span>
      </div>
    </>
  )
}
