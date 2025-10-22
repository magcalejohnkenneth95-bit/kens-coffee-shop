import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <nav style={{ padding: "10px", background: "#f5f5f5" }}>
      <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
      <Link to="/about" style={{ marginRight: "15px" }}>About</Link>
      <Link to="/menu" style={{ marginRight: "15px" }}>Menu</Link>
      <Link to="/order" style={{ marginRight: "15px" }}>Order</Link>
      <Link to="/contact" style={{ marginRight: "15px" }}>Contact</Link>
      <Link to="/cart">Cart</Link>
    </nav>
  );
}

export default Header;
