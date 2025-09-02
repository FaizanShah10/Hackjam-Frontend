import React from 'react'
import { Link } from 'react-router-dom'

const Unauthorized = () => {
  return (
    <div>
        <h2>You Are Unauthorized to visit this page</h2>
        <p>Return 
            <Link to="/home">
            Home
            </Link>
        </p>
    </div>
  )
}

export default Unauthorized