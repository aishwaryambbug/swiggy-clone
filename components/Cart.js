import React, { useContext } from "react";
import { CartContext } from "../utils/CartContext";

function Cart() {

  const { cart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "40px" }}>

      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px",
                borderBottom: "1px solid #ddd"
              }}
            >
              <span>{item.name}</span>
              <span>₹ {item.price}</span>
            </div>
          ))}

          <h2>Total: ₹ {total}</h2>
        </>
      )}

    </div>
  );
}

export default Cart;