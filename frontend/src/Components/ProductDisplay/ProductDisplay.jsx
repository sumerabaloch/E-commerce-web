import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from '../Assets/star_icon.png'
import star_dull_icon from '../Assets/star_dull_icon.png'
import { ShopContext } from '../../Context/ShopContext'



const ProductDisplay = (props) => {
    const {product}=props;

const {addtoCart}= useContext(ShopContext);









  return (
    <div className='productdisplay'>
      <div className="productdisplay-left">
<div className="productdisplay-img-list">
<img src={product.image}/>
<img src={product.image}/>
<img src={product.image}/>
<img src={product.image}/>
</div>
<div className="productdisplay-img">
    <img  className ='productdisplay-main-img'src={product.image}/>
</div>
      </div>
      <div className="productdisplay-right">
<h1>{product.name}</h1>
<div className="productdisplay-right-stars">
  <img src={star_icon} alt="" />
   <img src={star_icon}alt="" />
    <img src={star_icon} alt="" />
     <img src= {star_icon}alt="" />
      <img src={star_dull_icon} alt="" />
      <p>(127)</p>
</div>
<div className="productdisplay-right-prices">

</div>
<div className="productdisplay-right-price-old">
    ${product.old_price}
</div>
<div className="productdisplay-right-price-new">
    ${product.new_price}
</div>
<div className="productdisplay-right-discription">
    High-quality product made with care. Stylish, durable, and perfect for everyday use.

</div>
<div className="productdisplay-right-size">
    <h1>Select Size</h1>
    <div className="productdisplay-right-size">
        <div>S</div>
         <div>M</div>
          <div>L</div>
           <div>XXL</div>
            <div>XXS</div>
    </div>
    <button onClick={()=>{addtoCart(product.id)}}>ADD TO CART</button>
    <p className='productdisplay-right-category'><span> Category :</span>Women , T-shirt ,Tops </p>
     <p className='productdisplay-right-category'><span> Tags:</span>Modern, Latest  </p>
</div>
      </div>
    </div>
  )
}

export default ProductDisplay
