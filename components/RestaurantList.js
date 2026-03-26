import React, { useState } from "react";
import RestaurantCard from "./RestaurantCard";
import restaurants from "../utils/data";

function RestaurantList() {

  const [search, setSearch] = useState("");

  const filtered = restaurants.filter((res) =>
    res.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <div className="search">
        <input
          placeholder="Search restaurant..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="restaurant-container">

        {filtered.map((res) => (
          <RestaurantCard key={res.id} data={res} />
        ))}

      </div>

    </div>
  );
}

export default RestaurantList;