import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import RestaurantList from "./components/RestaurantList";
import Cart from "./components/Cart";

import { CartProvider } from "./utils/CartContext";
import Menu from "./components/Menu";
<Route path="/restaurant/:id" element={<Menu />} />

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<RestaurantList />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>

      </BrowserRouter>
    </CartProvider>
  );
}

export default App;