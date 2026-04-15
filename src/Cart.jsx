import React from 'react'

const Cart = ({ cartItems, onRemove, onConfirm }) => {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

    return (
        <div className='cart'>
            <h1>Your Cart ({totalItems})</h1>
            {cartItems.length === 0 ? (
                <img src="./illustration-empty-cart.svg" alt="Empty cart" />
            ) : (
                <div className='cart-items'>
                    {cartItems.map((item, index) => (
                        <div key={index} className='cart-item'>
                            <div className='item-info'>
                                <h3>{item.name}</h3>
                                <div className='item-details'>
                                    <span className='quantity'>{item.quantity}x</span>
                                    <span className='price'>@ ${item.price.toFixed(2)}</span>
                                    <span className='total'>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            </div>
                            <button className='remove-btn' onClick={() => onRemove(item.name)}>×</button>
                        </div>
                    ))}
                    <div className='cart-total'>
                        <p>Order Total: <strong>${totalPrice.toFixed(2)}</strong></p>
                    </div>
                    <button className='confirm-btn' onClick={onConfirm}>Confirm Order</button>
                </div>
            )}
        </div>
    )
}

export default Cart
