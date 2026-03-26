import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../utils/CartContext";

function Navbar() {

  const { cart } = useContext(CartContext);

  return (
    <div className="navbar">

      <div className="logo">Swiggy</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
      </div>

    </div>
  );
}

export default Navbar;