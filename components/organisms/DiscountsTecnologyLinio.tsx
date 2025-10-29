'use client'
import { useProducts } from '@/app/(webpage)/hooks/products/useProducts';
import Link from 'next/link';

const DiscountsTeconology = () => {
  const { products, loading, error } = useProducts()
  
  if (loading) {
    return <p className="text-center mt-10">Cargando productos...</p>
  }

  if (error) {
    return <p className="text-center mt-10 text-red-600">Error al cargar productos</p>
  }
  return (
    <div className="w-full max-w-[1200px] mx-auto mt-10 p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        ¡Descuentos en Tecnología!
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {products.map((product) => (
          <div
            key={product.id_product}
            className="relative flex flex-col h-[400px] items-start bg-white rounded-lg overflow-hidden border border-gray-200 group"
          >
            {/* Imagen */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto object-cover"
            />

            {/* Contenido */}
            <div className="p-3 w-full">
              <p className="text-xs text-gray-500 font-medium">{product.brand}</p>
              <p className="text-sm font-semibold text-gray-800 line-clamp-2 mt-1">
                {product.name}
              </p>

              <div className="flex items-center mt-2">
                <span className="text-xl text-gray-500">{product.price}</span>
                {product.realPrice && (
                  <span className="ml-2 text-xs font-semibold text-white bg-red-600 px-1 rounded-sm">
                    {product.discount}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-500 line-through mt-1">
                {product.realPrice}
              </p>
            </div>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[90%] hidden group-hover:flex justify-center">
              <Link href={`/products/${product.id_product}`}>
                <button className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-900 transition">
                  Ver producto
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DiscountsTeconology
