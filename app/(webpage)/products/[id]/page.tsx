"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getProductByIdService } from "@/libs/products/productService"
import { ProductDAO } from "@/interfaces/products/product"
import { useCartStore } from "@/store/cartStore"
import CartButtonComponent from "@/components/atoms/ButtonComponent"

export default function ProductDetailPage() {

  const params = useParams()
  const rawId = params?.id
  const idString = Array.isArray(rawId) ? rawId[0] : rawId
  
  const [product, setProduct] = useState<ProductDAO | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [amount, setAmount] = useState<number>(1)

  const addProductAndUpdateStock = useCartStore(
    (state) => state.addProductAndUpdateStock
  )

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!idString) return

        const data = await getProductByIdService(idString)
          setProduct(data)
          setSelectedImage(data.image)
        
      } catch (error) {
        console.error("Error al cargar producto:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [idString])

  if (loading) return <p className="text-center mt-10">Cargando producto...</p>
  if (!product) return <p className="text-center mt-10">Producto no encontrado</p>

  const images = [
    product.image,
    product.imageTwo,
    product.imageThree,
    product.imageFour,
    product.imageFive,
  ].filter(Boolean) as string[]

  const maxAllowed = Math.min(product.quantity)

  const handleAmountChange = (value: string) => {
    const num = Number(value)
    if (isNaN(num)) return
    const safe = Math.max(1, Math.min(num, maxAllowed))
    setAmount(safe)
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 p-4 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Galería */}
      <div>
        <img
          src={selectedImage ?? product.image}
          alt={product.name}
          className="w-full h-[450px] object-contain border rounded-lg mb-4"
        />
        <div className="flex gap-2">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Vista ${index + 1}`}
              className={`w-20 h-20 object-contain border rounded cursor-pointer ${
                selectedImage === img ? "border-blue-500" : "border-gray-200"
              }`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Detalles */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
        <p className="text-gray-500 mt-1">{product.brand}</p>

        <div className="flex items-center mt-4">
          <span className="text-3xl font-semibold text-gray-800">
            {product.price}
          </span>
          {product.realPrice && (
            <span className="ml-4 text-lg text-gray-500 line-through">
              {product.realPrice}
            </span>
          )}
        </div>

        <div className="flex items-center mt-4">
          <span className="text-sm font-semibold text-gray-500">
            Cantidad disponible: {product.quantity}
          </span>
        </div>

        {/* Input cantidad */}
        <div className="flex items-center mt-4 gap-3">
          <label htmlFor="amount" className="text-sm font-medium text-gray-700">
            Cantidad:
          </label>
          <input
            id="amount"
            type="number"
            min={1}
            max={maxAllowed}
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            className="w-20 border border-gray-300 rounded p-1 text-center"
          />
          <span className="text-xs text-gray-500">(máx {maxAllowed})</span>
        </div>

        {/* Botón agregar */}
        <CartButtonComponent
            product={product}
            amount={amount}
            maxAllowed={maxAllowed}
            addProductAndUpdateStock={addProductAndUpdateStock}
            setProduct={setProduct}
            className="mt-6 w-full bg-gray-800 text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition"
          />

        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Especificaciones principales
          </h2>
          <p className="text-sm text-gray-600">{product.mainSpecifications}</p>
        </div>
      </div>
    </div>
  )
}
