import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeFromWishlist, clearWishlist } from '../redux/wishlistSlice'
import { addItemToCart } from '../redux/cartSlice'
import toast from 'react-hot-toast'

const Wishlist = () => {
  const { items: wishlistItems } = useSelector(state => state.wishlist)
  const dispatch = useDispatch()

  const handleRemoveFromWishlist = (productId) => {
    dispatch(removeFromWishlist(productId))
    toast.success('Item removed from wishlist!')
  }

  const handleAddToCart = (product) => {
    dispatch(addItemToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    }))
    toast.success(`${product.name} added to cart!`)
  }

  const handleClearWishlist = () => {
    dispatch(clearWishlist())
    toast.success('Wishlist cleared!')
  }

  return (
    <div className="wishlist py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>My Wishlist</h1>
          {wishlistItems.length > 0 && (
            <button 
              className="btn btn-outline-danger"
              onClick={handleClearWishlist}
            >
              <i className="fa fa-trash me-2"></i>
              Clear Wishlist
            </button>
          )}
        </div>
        
        {wishlistItems.length === 0 ? (
          <div className="text-center py-5">
            <i className="fa fa-heart fa-3x text-muted mb-3"></i>
            <h3>Your wishlist is empty</h3>
            <p>Add some products to your wishlist to see them here</p>
            <Link to="/products" className="btn btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="row">
            {wishlistItems.map(item => (
              <div className="col-md-4 mb-4" key={item.id}>
                <div className="card h-100">
                  <div className="position-relative">
                    <img 
                      src={item.image} 
                      className="card-img-top" 
                      alt={item.name}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <button 
                      className="btn btn-danger position-absolute top-0 end-0 m-2 rounded-circle"
                      onClick={() => handleRemoveFromWishlist(item.id)}
                      style={{ width: '40px', height: '40px', padding: '0' }}
                    >
                      <i className="fa fa-times"></i>
                    </button>
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text">{item.description?.substring(0, 80) || 'No description available'}...</p>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="fw-bold text-primary">${item.price}</span>
                      <span className="badge bg-secondary">{item.category}</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="text-muted">⭐ {item.rating || 'N/A'}</span>
                      <span className="text-muted">📦 {item.stock || 'N/A'} in stock</span>
                    </div>
                    <div className="mt-auto">
                      <div className="btn-group w-100" role="group">
                        <button 
                          className="btn btn-primary flex-fill"
                          onClick={() => handleAddToCart(item)}
                        >
                          <i className="fa fa-shopping-cart me-1"></i>
                          Add to Cart
                        </button>
                        <Link 
                          to={`/product/${item.id}`} 
                          className="btn btn-outline-primary flex-fill"
                        >
                          <i className="fa fa-eye me-1"></i>
                          View
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Wishlist
