import React, { createContext, useEffect, useState } from "react";

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {
  const [all_product, setAll_product] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [userEmail, setUserEmail] = useState(null);

  // ================= FETCH PRODUCTS =================
  useEffect(() => {
    fetch("http://localhost:4008/allproducts")
      .then((res) => res.json())
      .then((data) => {
        setAll_product(data);

        // initialize cart
        let cart = {};
        data.forEach((product) => {
          cart[product.id] = 0;
        });
        setCartItems(cart);
      })
      .catch((err) => console.log("Product fetch error:", err));
  }, []);

  // ================= LOAD USER =================
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.email) {
      setUserEmail(user.email);
    }
  }, []);

  // ================= ADD TO CART =================
  const addtoCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] + 1,
    }));
  };

  // ================= REMOVE FROM CART =================
  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] - 1,
    }));
  };

  // ================= CLEAR CART =================
  const clearCart = () => {
    let emptyCart = {};
    all_product.forEach((product) => {
      emptyCart[product.id] = 0;
    });
    setCartItems(emptyCart);
  };

  // ================= TOTAL AMOUNT =================
  const getTotalCartAmount = () => {
    let total = 0;
    for (const id in cartItems) {
      if (cartItems[id] > 0) {
        const product = all_product.find(
          (p) => p.id === Number(id)
        );
        if (product) {
          total += product.new_price * cartItems[id];
        }
      }
    }
    return total;
  };

  // ================= TOTAL ITEMS =================
  const getTotalCartItems = () => {
    let count = 0;
    for (const id in cartItems) {
      count += cartItems[id];
    }
    return count;
  };

  const contextValue = {
    all_product,
    cartItems,
    addtoCart,
    removeFromCart,
    clearCart,
    getTotalCartAmount,
    getTotalCartItems,
    userEmail,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;