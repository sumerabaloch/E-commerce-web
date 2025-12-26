import React, { useState } from 'react'
import './AddProduct.css'
import upload_area from '../../Assets/upload_area.svg'

const AddProduct = () => {

  const [image, setImage] = useState(null)

  const [productDetails, setProductDetails] = useState({
    name: "",
    image: "",
    category: "women",
    new_price: "",
    old_price: ""
  })

  const imageHandler = (e) => {
    setImage(e.target.files[0])
  }

  const changeHandler = (e) => {
    setProductDetails({
      ...productDetails,
      [e.target.name]: e.target.value
    })
  }

  const Add_product = async () => {

    if (!image) {
      alert("Please select an image")
      return
    }

    try {
      // IMAGE UPLOAD
      let formData = new FormData()
      formData.append('product', image)

      const uploadResponse = await fetch('http://localhost:4008/upload', {
        method: 'POST',
        body: formData,
      })

      const responseData = await uploadResponse.json()

      if (!responseData.success) {
        alert("Image upload failed")
        return
      }

      // ✅ FIXED HERE (image_url)
      const product = {
        ...productDetails,
        image: responseData.image_url,
        new_price: Number(productDetails.new_price),
        old_price: Number(productDetails.old_price),
      }

      await fetch('http://localhost:4008/addproduct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      })

      alert("Product Added Successfully")

      setProductDetails({
        name: "",
        image: "",
        category: "women",
        new_price: "",
        old_price: ""
      })
      setImage(null)

    } catch (error) {
      console.error(error)
      alert("Something went wrong")
    }
  }

  return (
    <div className='add-product'>

      <div className="addproduct-itemfield">
        <p>Product title</p>
        <input
          value={productDetails.name}
          onChange={changeHandler}
          type="text"
          name='name'
          placeholder='Type here'
        />
      </div>

      <div className="addproduct-price">
        <div className="addproduct-itemfield">
          <p>Price</p>
          <input
            value={productDetails.old_price}
            onChange={changeHandler}
            type='number'
            name="old_price"
            placeholder='Type here'
          />
        </div>

        <div className="addproduct-itemfield">
          <p>Offer price</p>
          <input
            value={productDetails.new_price}
            onChange={changeHandler}
            type='number'
            name="new_price"
            placeholder='Type here'
          />
        </div>
      </div>

      <div className="addproduct-itemfield">
        <p>Product category</p>
        <select
          value={productDetails.category}
          onChange={changeHandler}
          name='category'
          className='add-product-selector'
        >
          <option value="women">Women</option>
          <option value="men">Men</option>
          <option value="kid">Kid</option>
        </select>
      </div>

      <div className="addproduct-itemfield">
        <label htmlFor='file-input'>
          <img
            src={image ? URL.createObjectURL(image) : upload_area}
            alt=""
            className='addproduct-thumnail-img'
          />
        </label>
        <input
          onChange={imageHandler}
          type='file'
          id='file-input'
          hidden
        />
      </div>

      <button onClick={Add_product} className='addproduct-btn'>
        ADD
      </button>

    </div>
  )
}

export default AddProduct