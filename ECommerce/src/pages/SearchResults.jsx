import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'

const SearchResults = () => {
  const { filteredProducts, loading, error, searchQuery } = useSelector(state => state.products)

  if (loading) {
    return (
      <div className="search-results py-5">
        <div className="container text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Searching products...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="search-results py-5">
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
    <div className="search-results py-5">
      <div className="container">
        <h1 className="mb-4">
          Search Results
          {searchQuery && <span className="text-muted"> for "{searchQuery}"</span>}
        </h1>
        
        {filteredProducts.length === 0 ? (
          <div className="text-center py-5">
            <i className="fa fa-search fa-3x text-muted mb-3"></i>
            <h3>No products found</h3>
            <p>Try searching with different keywords</p>
          </div>
        ) : (
          <>
            <p className="text-muted mb-4">Found {filteredProducts.length} products</p>
            
            <div className="row">
              {filteredProducts.map(product => (
                <div className="col-md-4 mb-4" key={product.id}>
                  <div className="card h-100">
                    <img 
                      src={product.thumbnail} 
                      className="card-img-top" 
                      alt={product.title}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{product.title}</h5>
                      <p className="card-text">{product.description.substring(0, 100)}...</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fw-bold text-primary">${product.price}</span>
                        <span className="badge bg-secondary">{product.category}</span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <span className="text-muted">⭐ {product.rating}</span>
                        <span className="text-muted">📦 {product.stock} in stock</span>
                      </div>
                      <button className="btn btn-primary w-100 mt-3">Add to Cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default SearchResults
