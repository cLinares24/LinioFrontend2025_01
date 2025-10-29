"use client"

import { useEffect, useState } from "react"
import { getProductByIdService } from "@/libs/products/productService"
import { ProductDAO } from "@/interfaces/products/product"
import Image from "next/image"
import Link from "next/link"

export default function Cart() {
  const [products, setProducts] = useState<ProductDAO[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCartProducts = async () => {
      try {
        const storedIds: number[] = JSON.parse(localStorage.getItem("cartProducts") || "[]")

        if (storedIds.length === 0) {
          setProducts([])
          return
        }

        const fetchedProducts: ProductDAO[] = []
        for (const id of storedIds) {
          const product = await getProductByIdService(id)
          fetchedProducts.push(product)
        }

        setProducts(fetchedProducts)
      } catch (error) {
        console.error("Error al cargar productos del carrito:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCartProducts()
  }, [])

  if (loading) {
    return <p className="text-center mt-10">Cargando carrito...</p>
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 md:px-10">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Carrito</h2>

      {products.length === 0 ? (
        <p className="text-gray-500 text-center">No hay productos en el carrito.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna izquierda: productos */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
            <h3 className="text-lg font-semibold mb-4">
              {products.length} producto{products.length !== 1 && "s"}
            </h3>

            <div className="space-y-6">
              {products.map((item) => (
                <div
                  key={item.id_product}
                  className="flex flex-col md:flex-row items-center justify-between border-b pb-4 gap-4"
                >
                  <div className="flex items-center gap-4 w-full">
                    <Image
                      src={item.image || "/placeholder.webp"}
                      alt={item.name}
                      width={90}
                      height={90}
                      className="rounded-md object-cover border"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{item.name}</p>
                      <p className="text-gray-500 text-sm">ID: {item.id_product}</p>
                      <p className="text-[#4CAF50] text-sm mt-1">Envío gratis</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-800 font-semibold">${item.price.toLocaleString()}</p>
                      <div className="flex items-center justify-end gap-2 mt-1">
                        <button className="px-2 border rounded text-gray-600 hover:bg-gray-100">-</button>
                        <span>1</span>
                        <button className="px-2 border rounded text-gray-600 hover:bg-gray-100">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 h-fit">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Resumen de la orden</h3>

            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex justify-between">
                <span>Productos ({products.length})</span>
                <span>$5000</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Descuentos</span>
                <span>- $12000</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between font-semibold text-gray-900 text-base">
                <span>Total</span>
                <span>$435345</span>
              </div>
            </div>

            <button className="w-full bg-[#3b4552] text-white rounded-lg py-3 mt-6 hover:bg-[#2f3742] transition">
              Continuar compra
            </button>
          </div>
        </div>
      )}

      {/* Sección de recomendados */}
      {products.length > 0 && (
        <div className="bg-white rounded-2xl shadow p-6 mt-10">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">No lo pienses más</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((p) => (
              <div key={p} className="border rounded-lg p-3 flex flex-col items-center">
                <Image
                  src="/placeholder.webp"
                  alt="Producto sugerido"
                  width={100}
                  height={100}
                  className="rounded-md"
                />
                <p className="text-sm text-gray-700 mt-2 text-center">Producto sugerido {p}</p>
                <p className="text-gray-900 font-semibold mt-1">$99.900</p>
                <button className="mt-2 px-3 py-1 border rounded text-sm hover:bg-gray-100">
                  Ver producto
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
