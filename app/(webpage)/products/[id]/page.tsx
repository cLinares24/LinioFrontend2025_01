"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getProductByIdService } from "@/libs/products/productService"
import { ProductDAO } from "@/interfaces/products/product"

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<ProductDAO | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (id) {
          const data = await getProductByIdService(id)
          setProduct(data)
          setSelectedImage(data.image) // primera imagen como predeterminada
        }
      } catch (error) {
        console.error("Error al cargar producto:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) return <p className="text-center mt-10">Cargando producto...</p>
  if (!product) return <p className="text-center mt-10">Producto no encontrado</p>

  // Lista de imágenes disponibles
  const images = [
    product.image,
    product.imageTwo,
    product.imageThree,
    product.imageFour,
    product.imageFive,
  ].filter(Boolean) as string[]

  return (
    <div className="max-w-6xl mx-auto mt-10 p-4 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Columna izquierda → galería */}
      <div>
        {/* Imagen principal */}
        <img
          src={selectedImage ?? product.image}
          alt={product.name}
          className="w-full h-[450px] object-contain border rounded-lg mb-4"
        />

        {/* Miniaturas */}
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

      {/* Columna derecha → detalles */}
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

        <button className="mt-6 w-full bg-gray-800 text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition">
          Agregar al Carro
        </button>

        {/* Sección de especificaciones */}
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
