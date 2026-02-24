import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Cart = () => {
  const cartItems = useSelector(state => state.cart.items)
  const totalAmount = useSelector(state => state.cart.totalAmount)

  return (
    <div className="cart py-5">
      <div className="container">
        <h1 className="mb-4">Shopping Cart</h1>
        
        {cartItems.length === 0 ? (
          <div className="text-center py-5">
            <i className="fa fa-shopping-cart fa-3x text-muted mb-3"></i>
            <h3>Your cart is empty</h3>
            <p>Add some products to your cart to see them here</p>
            <Link to="/products" className="btn btn-primary me-2">Browse Products</Link>
            <Link to="/register" className="btn btn-outline-primary">Register to Shop</Link>
          </div>
        ) : (
          <div className="row">
            <div className="col-md-8">
              {cartItems.map(item => (
                <div className="card mb-3" key={item.id}>
                  <div className="row g-0">
                    <div className="col-md-2">
                      <img src="https://via.placeholder.com/100x100" className="img-fluid rounded-start" alt={item.name} />
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <h5 className="card-title">{item.name}</h5>
                        <p className="card-text">${item.price}</p>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="card-body d-flex justify-content-between align-items-center">
                        <span>Qty: {item.quantity}</span>
                        <span>${item.totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-md-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Order Summary</h5>
                  <hr />
                  <div className="d-flex justify-content-between mb-2">
                    <span>Total:</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                  <Link to="/checkout" className="btn btn-primary w-100">Proceed to Checkout</Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
