"use client"

import { Toaster } from "react-hot-toast"
import { ProductDAO } from "@/interfaces/products/product"

interface CartButtonComponent {
  product: ProductDAO
  amount: number
  maxAllowed: number
  addProductAndUpdateStock: (
    product: ProductDAO,
    amount: number,
    updateStockCallback: (newStock: number) => void
  ) => void
  setProduct: React.Dispatch<React.SetStateAction<ProductDAO | null>>
  className: string
  disabledClass?: string
}

export default function AddToCartButton({
  product,
  amount,
  maxAllowed,
  addProductAndUpdateStock,
  setProduct,
  className = "",
  disabledClass = "bg-gray-400"
}: CartButtonComponent) {
  const handleClick = () => {
    addProductAndUpdateStock(product, amount, (newStock) => {
      setProduct((prev) => (prev ? { ...prev, quantity: newStock } : prev))
    })
  }

  return (
    <>
      <Toaster position="top-right" />
      <button
        onClick={handleClick}
        disabled={amount < 1 || amount > maxAllowed}
        className={`${className} disabled:${disabledClass}`}
      >
        Agregar al Carro
      </button>
    </>
  )
}
