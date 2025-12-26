import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import React, { useContext, useEffect, useState } from "react";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import nav_dropdown from "../Assets/nav_dropdown.png";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();
  const { getTotalCartItems } = useContext(ShopContext);

  // 🔄 check login on refresh
  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }, []);

  // 🚪 logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <img src={logo} alt="logo" />
        <p>Moazera</p>
      </div>

      {/* Hamburger */}
      <img
        className="nav-dropdown"
        src={nav_dropdown}
        alt="menu"
        onClick={() => setMenuOpen(!menuOpen)}
      />

      {/* Menu */}
      <ul className={`nav-menu ${menuOpen ? "nav-menu-visible" : ""}`}>
        <li><Link to="/">Shop</Link></li>
        <li><Link to="/mens">Men</Link></li>
        <li><Link to="/womens">Women</Link></li>
        <li><Link to="/kids">Kids</Link></li>
      </ul>

      {/* Cart & Login / Logout */}
      <div className="nav-login-cart">
        {!isLoggedIn ? (
          <Link to="/login">
            <button className="nav-login-btn">Login</button>
          </Link>
        ) : (
          <button className="nav-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}

        <Link to="/cart">
          <img src={cart_icon} alt="cart" />
        </Link>

        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;