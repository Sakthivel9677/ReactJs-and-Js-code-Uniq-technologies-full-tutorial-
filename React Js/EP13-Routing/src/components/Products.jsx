import React from 'react'
import { Link, Outlet } from 'react-router-dom'

//The Products component contains links to its nested routes: List and Details
//outlet is used to render the matched nested route component

const Products = () => {

  return (
    <div>
      Products
      <Link to="list"> List </Link>
      <Link to="details"> Details </Link>
      <Outlet/>
    </div>
  )
}

export default Products