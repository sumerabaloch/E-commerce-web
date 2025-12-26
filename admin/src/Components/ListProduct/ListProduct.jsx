import React, { useEffect, useState } from 'react'
import './ListProduct.css'
import cross_icon from '../../Assets/cross_icon.png'

const ListProduct = () => {

  const [allproducts, setAllproducts] = useState([])

  const fetchInfo = async () => {
    const res = await fetch('http://localhost:4008/allproducts')
    const data = await res.json()
    setAllproducts(data)
  }

  useEffect(() => {
    fetchInfo()
  }, [])

  // DELETE PRODUCT
  const removeProduct = async (id) => {
    await fetch('http://localhost:4008/removeproduct', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    })

    setAllproducts(allproducts.filter(product => product.id !== id))
  }

  return (
    <div className='list-product'>
      <h1>All products list</h1>

      <div className="listproduct-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Old price</p>
        <p>New price</p>
        <p>Category</p>
        <p>Remove</p>
      </div>

      <div className="listproduct-allproducts">
        <hr />

        {allproducts.map((product) => (
          <div className="listproduct-format-main" key={product.id}>

            <img
              className="listproduct-product-image"
              src={product.image}
              alt={product.name}
            />

            <p>{product.name}</p>
            <p>${product.old_price}</p>
            <p>${product.new_price}</p>
            <p>{product.category}</p>

            <img
              className="listproduct-remove-icon"
              src={cross_icon}
              alt="remove"
              onClick={() => removeProduct(product.id)}
            />

          </div>
        ))}

      </div>
    </div>
  )
}

export default ListProduct