import { useState } from 'react'
import Cart from "./Cart"
import Product from "./Product"
import OrderConfirmation from "./OrderConfirmation"

function App() {
  const [cartItems, setCartItems] = useState([])
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState([])

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.name === product.name)

    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.name === product.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productName) => {
    setCartItems(cartItems.filter(item => item.name !== productName))
  }

  const decreaseQuantity = (productName) => {
    setCartItems(cartItems.map(item =>
      item.name === productName
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter(item => item.quantity > 0))
  }

  const confirmOrder = () => {
    setConfirmedOrder([...cartItems])
    setIsOrderConfirmed(true)
  }

  const startNewOrder = () => {
    setCartItems([])
    setConfirmedOrder([])
    setIsOrderConfirmed(false)
  }

  return (
    <>
      {isOrderConfirmed ? (
        <OrderConfirmation confirmedOrder={confirmedOrder} onStartNewOrder={startNewOrder} />
      ) : (
        <main>
          <Product onAddToCart={addToCart} onDecreaseQuantity={decreaseQuantity} cartItems={cartItems} />
          <Cart cartItems={cartItems} onRemove={removeFromCart} onConfirm={confirmOrder} />
        </main>
      )}
    </>
  )
}
export default App