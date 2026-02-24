import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addItemToCart } from '../redux/cartSlice'
import { toggleWishlist } from '../redux/wishlistSlice'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const { products } = useSelector(state => state.products)
  const { items: wishlistItems } = useSelector(state => state.wishlist)
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`)
        const data = await response.json()
        setProduct(data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching product:', error)
        setLoading(false)
      }
    }

    // First try to find in existing products
    const existingProduct = products.find(p => p.id === parseInt(id))
    if (existingProduct) {
      setProduct(existingProduct)
      setLoading(false)
    } else {
      fetchProduct()
    }
  }, [id, products])

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        dispatch(addItemToCart({
          id: product.id,
          name: product.title,
          price: product.price,
          image: product.thumbnail,
        }))
      }
      toast.success(`${quantity} ${product.title}(s) added to cart!`)
    }
  }

  const handleToggleWishlist = () => {
    if (product) {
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
  }

  const isInWishlist = () => {
    return product ? wishlistItems.some(item => item.id === product.id) : false
  }

  if (loading) {
    return (
      <div className="product-detail py-5">
        <div className="container text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading product details...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="product-detail py-5">
        <div className="container text-center">
          <h3>Product not found</h3>
          <Link to="/products" className="btn btn-primary">Back to Products</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="product-detail py-5">
      <div className="container">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/products">Products</Link></li>
            <li className="breadcrumb-item active">{product.title}</li>
          </ol>
        </nav>
        
        <div className="row">
          <div className="col-md-6">
            <img 
              src={product.thumbnail} 
              className="img-fluid rounded" 
              alt={product.title}
            />
            <div className="row mt-3">
              {product.images && product.images.slice(0, 4).map((image, index) => (
                <div className="col-3" key={index}>
                  <img 
                    src={image} 
                    className="img-fluid rounded mb-2" 
                    alt={`${product.title} ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="col-md-6">
            <h1>{product.title}</h1>
            <div className="d-flex align-items-center mb-3">
              <span className="text-warning me-2">⭐ {product.rating}</span>
              <span className="text-muted">({product.reviews?.length || 0} reviews)</span>
            </div>
            <p className="lead">{product.description}</p>
            
            <div className="mb-4">
              <h2 className="text-primary">${product.price}</h2>
              <p className="text-success">In Stock: {product.stock} units</p>
              <p><strong>Brand:</strong> {product.brand}</p>
              <p><strong>Category:</strong> {product.category}</p>
            </div>
            
            {/* Quantity Selector */}
            <div className="mb-4">
              <label className="form-label"><strong>Quantity:</strong></label>
              <div className="input-group" style={{ width: '150px' }}>
                <button 
                  className="btn btn-outline-secondary" 
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <input 
                  type="number" 
                  className="form-control text-center" 
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                  max={product.stock}
                />
                <button 
                  className="btn btn-outline-secondary" 
                  type="button"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                >
                  +
                </button>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="d-flex gap-2 mb-4">
              <button className="btn btn-primary btn-lg flex-fill" onClick={handleAddToCart}>
                <i className="fa fa-shopping-cart me-2"></i>
                Add to Cart
              </button>
              <button 
                className="btn btn-outline-danger btn-lg" 
                onClick={handleToggleWishlist}
              >
                <i className={`fa fa-heart ${isInWishlist() ? '' : '-o'}`}></i>
              </button>
              <button className="btn btn-outline-secondary btn-lg flex-fill">
                <i className="fa fa-bolt me-2"></i>
                Buy Now
              </button>
            </div>
            
            <div className="card">
              <div className="card-body">
                <h5>Product Details</h5>
                <ul className="list-unstyled">
                  <li><strong>SKU:</strong> {product.sku}</li>
                  <li><strong>Weight:</strong> {product.weight}g</li>
                  <li><strong>Dimensions:</strong> {product.width} x {product.height} x {product.depth} cm</li>
                  <li><strong>Warranty:</strong> {product.warrantyInformation}</li>
                  <li><strong>Shipping:</strong> {product.shippingInformation}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
