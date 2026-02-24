import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProducts, fetchCategories, fetchProductsByCategory } from '../redux/productSlice'
import { addItemToCart } from '../redux/cartSlice'
import { toggleWishlist } from '../redux/wishlistSlice'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const Products = () => {
  const dispatch = useDispatch()
  const { filteredProducts, loading, error, categories, selectedCategory } = useSelector(state => state.products)
  const { items: wishlistItems } = useSelector(state => state.wishlist)

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchCategories())
  }, [dispatch])

  const handleCategoryChange = (category) => {
    if (category === 'all') {
      dispatch(fetchProducts())
    } else {
      dispatch(fetchProductsByCategory(category))
    }
  }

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

  if (loading) {
    return (
      <div className="products py-5">
        <div className="container text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading products...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="products py-5">
        <div className="container text-center">
          <div className="alert alert-danger">
            <i className="fa fa-exclamation-triangle me-2"></i>
            Error: {error}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="products py-5">
      <div className="container">
        <h1 className="mb-4">Our Products</h1>
        
        {/* Category Filter */}
        <div className="mb-4">
          <div className="btn-group" role="group">
            {categories.map((category, index) => {
              const categoryText = typeof category === 'string' ? category : (category.name || category.slug || String(category))
              const displayText = categoryText === 'all' ? 'All Products' : 
                                categoryText.charAt(0).toUpperCase() + categoryText.slice(1)
              
              return (
                <button
                  key={categoryText || index}
                  type="button"
                  className={`btn ${selectedCategory === categoryText ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleCategoryChange(categoryText)}
                >
                  {displayText}
                </button>
              )
            })}
          </div>
        </div>
        
        <div className="row">
          {filteredProducts.map(product => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div className="card h-100 product-card">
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
                  <p className="card-text">{product.description.substring(0, 100)}...</p>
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
        
        {filteredProducts.length === 0 && !loading && (
          <div className="text-center py-5">
            <i className="fa fa-search fa-3x text-muted mb-3"></i>
            <h3>No products found</h3>
            <p>Try selecting a different category</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Products
