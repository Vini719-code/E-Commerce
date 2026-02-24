import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>E-Commerce Store</h5>
            <p>Your one-stop shop for amazing products</p>
            <div className="social-links">
              <a href="#" className="text-light me-3"><i className="fa fa-facebook"></i></a>
              <a href="#" className="text-light me-3"><i className="fa fa-twitter"></i></a>
              <a href="#" className="text-light me-3"><i className="fa fa-instagram"></i></a>
              <a href="#" className="text-light"><i className="fa fa-linkedin"></i></a>
            </div>
          </div>
          
          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/about" className="text-light">About Us</Link></li>
              <li><Link to="/contact" className="text-light">Contact</Link></li>
              <li><Link to="/products" className="text-light">Products</Link></li>
              <li><Link to="/cart" className="text-light">Cart</Link></li>
            </ul>
          </div>
          
          <div className="col-md-4">
            <h5>Contact Info</h5>
            <p><i className="fa fa-map-marker me-2"></i> 123 Street, City, Country</p>
            <p><i className="fa fa-phone me-2"></i> +1 234 567 8900</p>
            <p><i className="fa fa-envelope me-2"></i> info@ecommerce.com</p>
          </div>
        </div>
        
        <hr className="my-4" />
        
        <div className="text-center">
          <p>&copy; 2024 E-Commerce Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
