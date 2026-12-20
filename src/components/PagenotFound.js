import React from 'react'
import { Link } from 'react-router-dom'

const PagenotFound = () => {
  return (
    <main className='container py-5 text-center'>
      <span className="display-1 fw-bold text-success">404</span>
      <h1>Page not found</h1>
      <p className="text-secondary">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn btn-success mt-3">Back to homepage</Link>
    </main>
  )
}

export default PagenotFound
