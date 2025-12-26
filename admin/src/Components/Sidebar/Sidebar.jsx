import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";
import add_product_icon from "../../assets/Product_Cart.svg";
import list_product_icon from "../../assets/Product_list_icon.svg"; // add this icon

const Sidebar = () => {
  return (
    <div className="sidebar">
      
      {/* Add Product */}
      <Link to="/addproduct" style={{ textDecoration: "none" }}>
        <div className="sidebar-item">
          <img src={add_product_icon} alt="Add Product" />
          <p>Add Product</p>
        </div>
      </Link>

      {/* List Product */}
      <Link to="/listproduct" style={{ textDecoration: "none" }}>
        <div className="sidebar-item">
          <img src={list_product_icon} alt="List Product" />
          <p>List Product</p>
        </div>
      </Link>

    </div>
  );
};

export default Sidebar;