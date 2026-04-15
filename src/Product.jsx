import React from 'react'
import foods from "../data.json"

export default function Product({ onAddToCart, onDecreaseQuantity, cartItems }) {

  const isInCart = (productName) => {
    return cartItems.some(item => item.name === productName)
  }

  const getQuantity = (productName) => {
    const item = cartItems.find(i => i.name === productName)
    return item ? item.quantity : 0
  }

  const products = foods.map((food, index) => {
    const inCart = isInCart(food.name)
    const quantity = getQuantity(food.name)

    return (
      <section key={index}>
        <picture>
          <source media="(min-width: 1300px)" srcSet={food.image.desktop} />
          <source media="(min-width: 800px)" srcSet={food.image.tablet} />
          <img className='meal' src={food.image.mobile} alt={food.name} />
        </picture>
        {!inCart ? (
          <button onClick={() => onAddToCart(food)}>
            <img src="./icon-add-to-cart.svg" alt="cart icon" />
            <span>Add to Cart</span>
          </button>
        ) : (
          <div className='quantity-controls'>
            <button className='qty-btn' onClick={() => onDecreaseQuantity(food.name)}>−</button>
            <span className='quantity'>{quantity}</span>
            <button className='qty-btn' onClick={() => onAddToCart(food)}>+</button>
          </div>
        )}
        <p>{food.category}</p>
        <h3>{food.name}</h3>
        <p className='price'>${food.price.toFixed(2)}</p>
      </section>
    )
  })

  return (
    <div>
      <h1>Desserts</h1>
      <div className='grid-products'>
        {products}
      </div>
    </div>
  )
}
