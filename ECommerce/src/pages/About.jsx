import React from 'react'

const About = () => {
  return (
    <div className="about py-5">
      <div className="container">
        <h1 className="mb-4">About Us</h1>
        <div className="row">
          <div className="col-md-8">
            <p className="lead">Welcome to our E-Commerce Store!</p>
            <p>We are dedicated to providing the best shopping experience for our customers. Our mission is to offer high-quality products at competitive prices with excellent customer service.</p>
            <p>Founded in 2024, we have quickly grown to become a trusted name in online retail. We carefully curate our product selection to ensure we only offer the best items to our customers.</p>
          </div>
          <div className="col-md-4">
            <img src="https://via.placeholder.com/300x300" className="img-fluid" alt="About Us" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
