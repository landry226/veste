import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import About from './components/About'
import Cart from './components/Cart'
import Footer from './components/Footer'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])

  function handleAddToCart(product) {
    setCartItems((prev) => {
      const existing = prev.find(
        (i) => i.id === product.id && i.selectedSize === product.selectedSize
      )
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.selectedSize === product.selectedSize
            ? { ...i, qty: i.qty + 1 }
            : i
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
    setCartOpen(true)
  }

  function handleRemove(id, size) {
    setCartItems((prev) =>
      prev.filter((i) => !(i.id === id && i.selectedSize === size))
    )
  }

  function handleUpdateQty(id, size, qty) {
    if (qty <= 0) {
      handleRemove(id, size)
      return
    }
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === id && i.selectedSize === size ? { ...i, qty } : i
      )
    )
  }

  const totalCount = cartItems.reduce((sum, i) => sum + i.qty, 0)

  return (
    <div className="min-h-screen bg-black">
      <Navbar cartCount={totalCount} onCartOpen={() => setCartOpen(true)} />

      <Hero />

      <Products onAddToCart={handleAddToCart} />

      <About />

      <Footer />

      {cartOpen && (
        <Cart
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onRemove={handleRemove}
          onUpdateQty={handleUpdateQty}
        />
      )}
    </div>
  )
}
