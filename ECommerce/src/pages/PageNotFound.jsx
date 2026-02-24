import React from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  return (
    <div className="page-not-found py-5">
      <div className="container text-center">
        <div className="py-5">
          <h1 className="display-1 fw-bold text-muted">404</h1>
          <h2 className="mb-4">Page Not Found</h2>
          <p className="lead mb-4">The page you're looking for doesn't exist.</p>
          <Link to="/" className="btn btn-primary btn-lg">Go Home</Link>
        </div>
      </div>
    </div>
  )
}

export default PageNotFound
