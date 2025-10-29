"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import QuantitySelector from "@/components/molecules/QuantitySelector"
import { getProductByIdService } from "@/libs/products/productService"
import { ProductDAO } from "@/interfaces/products/product"
import Image from "next/image"

export default function Cart({ item }: { item: { quantity: number } }) {
  const params = useParams()
  const rawId = params?.id
  const idString = Array.isArray(rawId) ? rawId[0] : rawId
  const [count, setCount] = useState(1)

  const [products, setProducts] = useState<ProductDAO[]>([])
  const [loading, setLoading] = useState(true)
  const [product, setProduct] = useState<ProductDAO | null>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)


  useEffect(() => {
    const fetchCartProducts = async () => {
      try {
        // 1️⃣ Obtenemos las cantidades guardadas (objeto tipo { id: cantidad })
        const storedAmounts = JSON.parse(localStorage.getItem("cartAmounts") || "{}")
        localStorage.setItem("cartAmounts", JSON.stringify(storedAmounts))
        const productIds = Object.keys(storedAmounts)

        if (productIds.length === 0) {
          setProducts([])
          return
        }

        // 2️⃣ Traer los productos del backend según los IDs
        const fetchedProducts: ProductDAO[] = []
        for (const id of productIds) {
          const product = await getProductByIdService(Number(id))
          fetchedProducts.push(product)
        }

        // 3️⃣ Añadimos al estado los productos con su cantidad correspondiente
        const productsWithQuantity = fetchedProducts.map((p) => ({
          ...p,
          savedProducts: storedAmounts[p.id_product] || 1,
        }))

        setProducts(productsWithQuantity)
      } catch (error) {
        console.error("Error al cargar productos del carrito:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCartProducts()
  }, [idString])


  const productsToSeeDown = [
    {
      image: 'https://media.falabella.com/falabellaCO/118314160_01/w=276,h=276',
      brand: 'VENECIA',
      name: 'Mesa de Comedor 4 Puestos Sevilla Patas Wengue',
      originalPrice: '$582.900',
      discountedPrice: '$1.006.900',
      discount: '-42%',
      rating: 4.5,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/118314104_01/w=276,h=276',
      brand: 'VENECIA',
      name: 'Mesa de Comedor Liverpool 6 Puestos Wengue',
      originalPrice: '$479.900',
      discountedPrice: '$811.900',
      discount: '-41%',
      rating: 4.8,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/118113141_01/w=276,h=276',
      brand: 'VENECIA',
      name: 'Mesa de Comedor 6 Puestos Luxor Bali-Wengue',
      originalPrice: '$748.900',
      discountedPrice: '$1.087.900',
      discount: '-31%',
      rating: 5,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/119667214_01/w=276,h=276',
      brand: 'VENECIA',
      name: 'Mesa de Comedor 4 Puestos Liverpool Wengue.',
      originalPrice: '$459.900',
      discountedPrice: '$737.900',
      discount: '-38%',
      rating: 4.5,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/118113269_01/w=276,h=276',
      brand: 'VENECIA',
      name: 'Comedor 4 Puestos Liverpool Wengue en Tela Beige',
      originalPrice: '$1.539.900',
      discountedPrice: '$2.101.900',
      discount: '-27%',
      rating: 4.4,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/120923747_01/w=276,h=276',
      brand: 'VENECIA',
      name: 'Mesa de Comedor 4 Puestos Marsella Duna',
      originalPrice: '$554.900',
      discountedPrice: '$1.049.900',
      discount: '-47%',
      rating: 4.8,
    },
  ];
  const productsToSee = [
    {
      image: 'https://media.falabella.com/falabellaCO/121403397_01/w=276,h=276',
      brand: 'ARMAF',
      name: 'Perfume Armaf Club De Nuit Intense...',
      originalPrice: '$449.900',
      discountedPrice: '$359.920',
      discount: '-20%',
      rating: 4.5,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/4191947_1/w=276,h=276',
      brand: 'MICA',
      name: 'Silla Reclinable Moderna 1 Puesto Microfibra Pus...',
      originalPrice: '$839.900',
      discountedPrice: '$799.900',
      discount: '-5%',
      rating: 4.4,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/117621633_02/w=276,h=276',
      brand: 'HOMESALE',
      name: 'Bicicleta Estatica Spinning Home Sale...',
      originalPrice: '$1.099.900',
      discountedPrice: '$584.900',
      discount: '-47%',
      rating: 4.2,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/129246826_01/w=276,h=276',
      brand: 'ASUS',
      name: 'PORTATIL ASUS INTEL CORE I9-13900H SSD...',
      originalPrice: '$4.799.900',
      discountedPrice: '$3.499.900',
      discount: '-27%',
      rating: 5,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/19604508_0/w=276,h=276',
      brand: 'APPLE',
      name: 'Celular iPhone 13 5G |128 GB | 4GB RAM |...',
      originalPrice: '$3.479.900',
      discountedPrice: '$2.399.900',
      discount: '-31%',
      rating: 4.8,
    },
    {
      image: 'https://media.falabella.com/falabellaCO/127936384_01/w=276,h=276',
      brand: 'SAMSUNG',
      name: 'Celular Samsung S24 Ultra 5G |A 256GB...',
      originalPrice: '$7.000.000',
      discountedPrice: '$3.649.900',
      discount: '-48%',
      rating: 4.8,
    },
  ];

  // 💳 Función para procesar compra
const handleCheckout = async () => {
  try {
    const storedAmounts = JSON.parse(localStorage.getItem("cartAmounts") || "{}");

    if (!products.length) {
      alert("Tu carrito está vacío");
      return;
    }

    // 🧱 Construir items con tipos numéricos forzados
    const items = products
  .map((p) => {
    return {
      id_product: Number(p.id_product),
      quantity: Number(storedAmounts[p.id_product] || 1),
      price: Number(p.price),
    }
  })
  // 🚨 Filtramos cualquier producto inválido
  .filter(
    (item) =>
      !isNaN(item.id_product) &&
      !isNaN(item.quantity) &&
      !isNaN(item.price) &&
      item.id_product > 0
  )

console.log("🧠 Items construidos:", items)

    // Verificar si algún valor no es número
    items.forEach((item) => {
      if (isNaN(item.id_product) || isNaN(item.quantity) || isNaN(item.price)) {
        console.error("🚨 Item con valor inválido:", item);
        throw new Error("Uno de los productos tiene datos inválidos");
      }
    });

    const body = {
      user_id: 1, // cambia esto si luego usas auth
      items,
    };

    console.log("🧠 Body enviado al backend:", JSON.stringify(body, null, 2));

    const res = await fetch("http://localhost:8000/orders/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    console.log("📥 Respuesta backend:", data);

    if (res.ok) {
      alert(`✅ ${data.message}\nTotal: $${data.total}`);
      localStorage.removeItem("cartAmounts");
      setProducts([]);
    } else {
      alert(`❌ Error: ${data.detail}`);
    }
  } catch (err) {
    console.error("Error al enviar pedido:", err);
    alert("❌ Error al procesar la compra");
  }
};




  if (loading) {
    return <p className="text-center mt-10">Cargando carrito...</p>
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 md:px-10">
      <div className="max-w-4xl mx-auto">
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
                        src={item.image || "https://www.gstatic.com/webp/gallery/1.webp"}
                        alt={item.name}
                        width={90}
                        height={90}
                        className="rounded-md object-cover border"
                      />

                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{item.name}</p>
                        <p className="text-gray-500 text-sm">Vendedor: {item.seller}</p>
                        <p className="text-[#4CAF50] text-sm mt-1">Envío gratis</p>
                      </div>

                      <div className="text-right">
                        <p className="text-gray-800 font-semibold">
                          {item.price.toLocaleString()}
                        </p>

                        {/* 👇 Mostrar cantidad desde localStorage */}
                        <p className="text-sm text-gray-500">Cantidad: {item.quantity}</p>

                        {/* O seguir usando tu componente */}
                        <QuantitySelector max={item.quantity} />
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
              <button
                onClick={handleCheckout}
                className="w-full bg-[#3b4552] text-white rounded-lg py-3 mt-6 hover:bg-[#2f3742] transition"
              >
                Continuar compra
              </button>

            </div>
          </div>
        )}
        <div className="w-full max-w-[1200px] mx-auto mt-10 p-4">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">No lo pienses más</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {productsToSee.map((product, index) => (
              <div key={index} className="flex flex-col items-start bg-white rounded-lg overflow-hidden border border-gray-200">
                <img src={product.image} alt={product.name} className="w-full h-auto object-cover" />
                <div className="p-3 w-full">
                  <p className="text-xs text-gray-500 font-medium">{product.brand}</p>
                  <p className="text-sm font-semibold text-gray-800 line-clamp-2 mt-1">{product.name}</p>

                  <div className="flex items-center mt-2">
                    <span className="text-xl text-gray-500">{product.discountedPrice}</span>
                    <span className="ml-2 text-xs font-semibold text-white bg-red-600 px-1 rounded-sm">{product.discount}</span>
                  </div>

                  <p className="text-xs text-gray-500 line-through mt-1">{product.originalPrice}</p>

                  <div className="flex items-center mt-2 text-yellow-400">
                    {Array.from({ length: 5 }, (_, i) => (
                      <svg key={i} className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.961a1 1 0 00.95.69h4.161c.969 0 1.371 1.24.588 1.81l-3.37 2.45c-.412.3-.59.84-.44 1.31l1.287 3.96a1 1 0 01-1.545 1.12L10 14.2l-3.371 2.45a1 1 0 01-1.545-1.12l1.287-3.96c.15-.47-.028-1.01-.44-1.31L2.87 9.388c-.783-.57-.38-1.81.588-1.81h4.161a1 1 0 00.95-.69L9.049 2.927z" />
                      </svg>
                    ))}
                    <span className="ml-1 text-xs text-gray-500">{product.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* SESIÓN DE ABAJO */}
        <div className="w-full max-w-[1200px] mx-auto mt-10 p-4">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">¡Renueva tu hogar!</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {productsToSeeDown.map((product, index) => (
              <div key={index} className="flex flex-col items-start bg-white rounded-lg overflow-hidden border border-gray-200">
                <img src={product.image} alt={product.name} className="w-full h-auto object-cover" />
                <div className="p-3 w-full">
                  <p className="text-xs text-gray-500 font-medium">{product.brand}</p>
                  <p className="text-sm font-semibold text-gray-800 line-clamp-2 mt-1">{product.name}</p>

                  <div className="flex items-center mt-2">
                    <span className="text-xl text-gray-500">{product.discountedPrice}</span>
                    <span className="ml-2 text-xs font-semibold text-white bg-red-600 px-1 rounded-sm">{product.discount}</span>
                  </div>

                  <p className="text-xs text-gray-500 line-through mt-1">{product.originalPrice}</p>

                  <div className="flex items-center mt-2 text-yellow-400">
                    {Array.from({ length: 5 }, (_, i) => (
                      <svg key={i} className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.961a1 1 0 00.95.69h4.161c.969 0 1.371 1.24.588 1.81l-3.37 2.45c-.412.3-.59.84-.44 1.31l1.287 3.96a1 1 0 01-1.545 1.12L10 14.2l-3.371 2.45a1 1 0 01-1.545-1.12l1.287-3.96c.15-.47-.028-1.01-.44-1.31L2.87 9.388c-.783-.57-.38-1.81.588-1.81h4.161a1 1 0 00.95-.69L9.049 2.927z" />
                      </svg>
                    ))}
                    <span className="ml-1 text-xs text-gray-500">{product.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/*  */}
      </div>
    </div>
  )
}
