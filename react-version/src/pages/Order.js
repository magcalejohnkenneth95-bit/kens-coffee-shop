// src/pages/Order.js
import React from "react";
import "./Order.css";

const Order = () => {
  return (
    <div className="order-container">
      <h2>Place Your Order</h2>
      <p>Select your favorite coffee from our menu to get started.</p>
      <button className="order-btn">Start Ordering</button>
    </div>
  );
};

export default Order;
