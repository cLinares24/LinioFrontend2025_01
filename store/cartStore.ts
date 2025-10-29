import { create } from "zustand"
import axios from "axios"
import { toast } from "react-hot-toast"
import { ProductDAO } from "@/interfaces/products/product"

interface CartItem extends ProductDAO {
  quantity: number
}

interface CartState {
  cart: CartItem[]
  addProduct: (product: ProductDAO, amount?: number) => void
  removeProduct: (id_product: number | string) => void
  updateQuantity: (id_product: number | string, quantity: number) => void
  addProductAndUpdateStock: (
    product: ProductDAO,
    amount: number,
    onStockUpdate?: (newStock: number) => void
  ) => Promise<void>
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],

  // 🛒 Agregar producto al carrito (en memoria y localStorage)
  addProduct: (product, amount = 1) =>
    set((state) => {
      const existing = state.cart.find(
        (item) => item.id_product === product.id_product
      )

      let updatedCart
      if (existing) {
        updatedCart = state.cart.map((item) =>
          item.id_product === product.id_product
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
      } else {
        updatedCart = [...state.cart, { ...product, quantity: amount }]
      }

      // 💾 Guardar en localStorage
      // localStorage.setItem("cartProducts", JSON.stringify(updatedCart))

      return { cart: updatedCart }
    }),

  // 🗑️ Eliminar producto
  removeProduct: (id_product) =>
    set((state) => {
      const updatedCart = state.cart.filter(
        (item) => item.id_product !== id_product
      )

      localStorage.setItem("cartProducts", JSON.stringify(updatedCart))
      return { cart: updatedCart }
    }),

  // 🔄 Actualizar cantidad
  updateQuantity: (id_product, quantity) =>
    set((state) => {
      const updatedCart = state.cart.map((item) =>
        item.id_product === id_product
          ? { ...item, quantity: Math.max(quantity, 1) }
          : item
      )

      localStorage.setItem("cartProducts", JSON.stringify(updatedCart))
      return { cart: updatedCart }
    }),

  // 🔥 Agregar producto al carrito + actualizar stock en backend
  addProductAndUpdateStock: async (product, amount, onStockUpdate) => {
    try {
      // 1️⃣ Actualizar stock en backend
      const response = await axios.put(
        `http://localhost:8000/products/${product.id_product}/quantity`,
        null,
        { params: { quantity: amount } }
      )
      const newStock = response.data.quantity

      // 2️⃣ Agregar producto al carrito en backend
      await axios.post("http://localhost:8000/cart", null, {
        params: {
          idProduct: product.id_product,
          quantity: amount,
          idUsuario: 2,
        },
      })

      // 3️⃣ Obtener datos actuales del localStorage (solo cantidades)
      const storedAmounts =
        JSON.parse(localStorage.getItem("cartAmounts") || "{}")

      // 4️⃣ Actualizar o agregar cantidad
      const productId = product.id_product.toString()
      storedAmounts[productId] = (storedAmounts[productId] || 0) + amount

      // 5️⃣ Guardar nuevamente en localStorage
      localStorage.setItem("cartAmounts", JSON.stringify(storedAmounts))

      // 6️⃣ Actualizar estado en memoria (opcional, si usás Zustand)
      get().addProduct(product, amount)

      // 7️⃣ Actualizar stock en UI
      if (onStockUpdate) onStockUpdate(newStock)

      toast.success("Producto agregado al carrito con éxito")
    } catch (error: any) {
      console.error("Error al agregar al carrito:", error)
      toast.error(
        error.response?.data?.detail || "No se pudo agregar al carrito"
      )
    }
  }

}))
