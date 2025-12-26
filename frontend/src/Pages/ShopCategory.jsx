import React, { useContext } from "react";
import "./CSS/ShopCategory.css";
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from "../Components/Assets/dropdown_icon.png";
import Item from "../Components/Items/Item";

const ShopCategory = ({ category, banner }) => {
  const { all_product } = useContext(ShopContext);

  // ✅ filter safely
  const filteredProducts = all_product.filter(
    (item) => item.category === category
  );

  return (
    <div className="shop-category">
      {/* Banner */}
      <img
        className="shopcategory-banner"
        src={banner}
        alt="category banner"
      />

      {/* Top bar */}
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-{filteredProducts.length}</span> out of{" "}
          {filteredProducts.length} products
        </p>

        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt="sort" />
        </div>
      </div>

      {/* Products */}
      <div className="shopcategory-products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <Item
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        ) : (
          <p className="no-products">No products found</p>
        )}
      </div>

      {/* Load more */}
      <div className="shopcategory-loadmore">
        Explore More
      </div>
    </div>
  );
};

export default ShopCategory;