import React, { useState } from 'react'
import { database, ref, push } from '../firebase'
import toast from 'react-hot-toast'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields')
      return
    }

    if (!formData.email.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }

    setLoading(true)
    
    try {
      // Add contact form data to Firebase
      const contactRef = ref(database, 'contacts')
      await push(contactRef, {
        ...formData,
        timestamp: new Date().toISOString()
      })
      
      toast.success('Message sent successfully! We will get back to you soon.')
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      })
      
    } catch (error) {
      console.error('Error sending message:', error)
      toast.error('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="contact py-5">
      <div className="container">
        <h1 className="mb-4">Contact Us</h1>
        <div className="row">
          <div className="col-md-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name *</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email *</label>
                <input 
                  type="email" 
                  className="form-control" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message *</label>
                <textarea 
                  className="form-control" 
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={loading}
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
          <div className="col-md-6">
            <h3>Get in Touch</h3>
            <p><i className="fa fa-map-marker me-2"></i> 123 Street, City, Country</p>
            <p><i className="fa fa-phone me-2"></i> +1 234 567 8900</p>
            <p><i className="fa fa-envelope me-2"></i> info@ecommerce.com</p>
            <p><i className="fa fa-clock me-2"></i> Mon-Fri: 9AM-6PM</p>
            
            <div className="mt-4">
              <h5>Follow Us</h5>
              <div className="d-flex gap-3">
                <a href="#" className="text-dark fs-4"><i className="fa fa-facebook"></i></a>
                <a href="#" className="text-dark fs-4"><i className="fa fa-twitter"></i></a>
                <a href="#" className="text-dark fs-4"><i className="fa fa-instagram"></i></a>
                <a href="#" className="text-dark fs-4"><i className="fa fa-linkedin"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
