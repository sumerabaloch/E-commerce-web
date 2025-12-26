import React from 'react'
import './DescriptionBox.css'
const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div className="desciptionbox-nav-box">
          Description  
        </div>
         <div className="desciptionbox-nav-box fade">
          Reviews (122)
        </div>
        <div className="descriptionbox-description">
            <p>
              "Amazing product! Exactly as described and arrived quickly. Will definitely buy again."

            </p>
            <p>
             
             Product is good and works perfectly. Delivery was a bit slow but worth it."
             
            </p>
        </div>
      </div>
    </div>
  )
}

export default DescriptionBox
