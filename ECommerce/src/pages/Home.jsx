import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProducts } from '../redux/productSlice'
import { addItemToCart } from '../redux/cartSlice'
import { toggleWishlist } from '../redux/wishlistSlice'
import toast from 'react-hot-toast'

const Home = () => {
  const dispatch = useDispatch()
  const { products, loading } = useSelector(state => state.products)
  const { items: wishlistItems } = useSelector(state => state.wishlist)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  // Get first 6 products as featured products
  const featuredProducts = products.slice(0, 6)

  const handleAddToCart = (product) => {
    dispatch(addItemToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.thumbnail,
    }))
    toast.success(`${product.title} added to cart!`)
  }

  const handleToggleWishlist = (product) => {
    dispatch(toggleWishlist({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      category: product.category,
      rating: product.rating,
      stock: product.stock,
      description: product.description,
    }))
    
    const isInWishlist = wishlistItems.some(item => item.id === product.id)
    toast.success(isInWishlist ? 
      `${product.title} removed from wishlist!` : 
      `${product.title} added to wishlist!`
    )
  }

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId)
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero bg-primary text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-4">Welcome to E-Commerce Store</h1>
          <p className="lead mb-4">Discover amazing products at great prices</p>
          <div className="mb-3">
            <small className="d-block mb-2">🔐 New users must register to access shopping features</small>
          </div>
          <div>
            <Link to="/products" className="btn btn-light btn-lg me-2">Browse Products</Link>
            <Link to="/register" className="btn btn-outline-light btn-lg">Register to Shop</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4 text-center mb-4">
              <i className="fa fa-truck fa-3x text-primary mb-3"></i>
              <h4>Free Shipping</h4>
              <p>Free shipping on orders over $50</p>
            </div>
            <div className="col-md-4 text-center mb-4">
              <i className="fa fa-shield fa-3x text-primary mb-3"></i>
              <h4>Secure Payment</h4>
              <p>100% secure payment process</p>
            </div>
            <div className="col-md-4 text-center mb-4">
              <i className="fa fa-refresh fa-3x text-primary mb-3"></i>
              <h4>Easy Returns</h4>
              <p>30-day return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">Featured Products</h2>
          
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Loading featured products...</p>
            </div>
          ) : (
            <div className="row">
              {featuredProducts.map(product => (
                <div className="col-md-4 mb-4" key={product.id}>
                  <div className="card h-100">
                    <div className="position-relative">
                      <img 
                        src={product.thumbnail} 
                        className="card-img-top" 
                        alt={product.title}
                        style={{ height: '200px', objectFit: 'cover' }}
                      />
                      <button 
                        className="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle"
                        onClick={() => handleToggleWishlist(product)}
                        style={{ width: '40px', height: '40px', padding: '0' }}
                      >
                        <i className={`fa fa-heart ${isInWishlist(product.id) ? 'text-danger' : 'text-muted'}`}></i>
                      </button>
                    </div>
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title">{product.title}</h5>
                      <p className="card-text">{product.description.substring(0, 80)}...</p>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fw-bold text-primary">${product.price}</span>
                        <span className="badge bg-secondary">{product.category}</span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="text-muted">⭐ {product.rating}</span>
                        <span className="text-muted">📦 {product.stock} in stock</span>
                      </div>
                      <div className="mt-auto">
                        <div className="btn-group w-100" role="group">
                          <button 
                            className="btn btn-primary flex-fill"
                            onClick={() => handleAddToCart(product)}
                          >
                            <i className="fa fa-shopping-cart me-1"></i>
                            Add to Cart
                          </button>
                          <Link 
                            to={`/product/${product.id}`} 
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
          
          <div className="text-center mt-4">
            <Link to="/products" className="btn btn-primary btn-lg">View All Products</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
