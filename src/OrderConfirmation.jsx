import React from 'react'

const OrderConfirmation = ({ confirmedOrder, onStartNewOrder }) => {
    const totalPrice = confirmedOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0)

    return (
        <div className='confirmation-modal'>
            <div className='confirmation-content'>
                <div className='confirmation-header'>
                    <div className='checkmark'>✓</div>
                    <h1>Order Confirmed</h1>
                    <p>We hope you enjoy your food!</p>
                </div>

                <div className='confirmation-items'>
                    {confirmedOrder.map((item, index) => (
                        <div key={index} className='confirmation-item'>
                            <div className='item-left'>
                                <img src={item.image.thumbnail} alt={item.name} className='item-thumbnail' />
                                <div className='item-text'>
                                    <h3>{item.name}</h3>
                                    <div className='item-meta'>
                                        <span className='quantity'>{item.quantity}x</span>
                                        <span className='price'>@ ${item.price.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                            <div className='item-total'>
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>

                <div className='confirmation-total'>
                    <p>Order Total:</p>
                    <p className='total-price'>${totalPrice.toFixed(2)}</p>
                </div>

                <button className='start-new-order-btn' onClick={onStartNewOrder}>
                    Start New Order
                </button>
            </div>
        </div>
    )
}

export default OrderConfirmation
