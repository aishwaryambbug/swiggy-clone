import React, { useContext } from "react";
import { CartContext } from "../utils/CartContext";

function RestaurantCard({ data }) {

  const { addToCart } = useContext(CartContext);

  return (
    <div className="card">

      <img src={data.image} />

      <div className="card-body">

        <h3>{data.name}</h3>

        <span className="rating">⭐ {data.rating}</span>

        <p>₹ {data.price}</p>

        <button onClick={() => addToCart(data)}>
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default RestaurantCard;