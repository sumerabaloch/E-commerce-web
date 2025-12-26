import React, { useContext } from "react";
import "./CartItems.css";
import { ShopContext } from "../../Context/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";

const CartItems = () => {
  const {
    all_product,
    cartItems,
    removeFromCart,
    getTotalCartAmount,
    clearCart,
    userEmail,
  } = useContext(ShopContext);

  // ================= PLACE ORDER =================
  const placeOrder = async () => {
    const orderedItems = all_product.filter(
      (p) => cartItems[p.id] > 0
    );

    if (orderedItems.length === 0) {
      alert("Your cart is empty");
      return;
    }

    const orderData = {
      userEmail: userEmail || "guest@user.com",
      items: orderedItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.new_price,
        quantity: cartItems[item.id],
        image: item.image,
      })),
      totalAmount: getTotalCartAmount(),
    };

    try {
      const res = await fetch("http://localhost:4008/placeorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Order placed successfully ✅");
        clearCart(); // 🔥 empty cart
      } else {
        alert(data.error || "Order failed");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="cartitems">

      {/* HEADER */}
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      <hr />

      {/* CART PRODUCTS */}
      {all_product.map((item) => {
        if (cartItems[item.id] > 0) {
          return (
            <div key={item.id}>
              <div className="cartitems-format cartitems-format-main">
                <img
                  src={item.image}
                  alt={item.name}
                  className="carticon-product-icon"
                />
                <p>{item.name}</p>
                <p>${item.new_price}</p>
                <button className="cartitems-quantity">
                  {cartItems[item.id]}
                </button>
                <p>${item.new_price * cartItems[item.id]}</p>
                <img
                  src={remove_icon}
                  alt="remove"
                  onClick={() => removeFromCart(item.id)}
                  className="cartitems-remove-icon"
                />
              </div>
              <hr />
            </div>
          );
        }
        return null;
      })}

      {/* TOTAL SECTION */}
      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>

          <div className="cartitems-total-item">
            <p>Subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>

          <hr />

          <div className="cartitems-total-item">
            <h3>Total</h3>
            <h3>${getTotalCartAmount()}</h3>
          </div>

          <button onClick={placeOrder}>
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItems;