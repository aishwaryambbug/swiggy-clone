import React from "react";
import { useParams } from "react-router-dom";

function Menu(){

  const { id } = useParams();

  return (
    <div style={{ padding: "30px" }}>
      <h2>Restaurant Menu - ID: {id}</h2>

      <p>Menu items will come from API (next step)</p>
    </div>
  );
}

export default Menu;