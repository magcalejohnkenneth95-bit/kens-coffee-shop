// src/pages/Menu.js
import React from "react";
import "./Menu.css";

const menuItems = [
  { name: "Espresso", price: "$3", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
  { name: "Cappuccino", price: "$4", image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9" },
  { name: "Latte", price: "$4.5", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348" },
  { name: "Mocha", price: "$5", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd" },
];

const Menu = () => {
  return (
    <div className="menu-container">
      <h2>Our Menu</h2>
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div className="menu-card" key={index}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
