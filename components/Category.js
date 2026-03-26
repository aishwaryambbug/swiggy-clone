import React from "react";

const categories = [
  {
    name: "Chinese",
    image: "https://source.unsplash.com/400x300/?chinese-food"
  },
  {
    name: "Biryani",
    image: "https://source.unsplash.com/400x300/?biryani"
  },
  {
    name: "Pizza",
    image: "https://source.unsplash.com/400x300/?pizza"
  },
  {
    name: "Burger",
    image: "https://source.unsplash.com/400x300/?burger"
  },
  {
    name: "Desserts",
    image: "https://source.unsplash.com/400x300/?dessert"
  }
];

function Category() {
  return (
    <div className="category-container">
      {categories.map((cat, index) => (
        <div key={index} className="category-card">
          <img src={cat.image} />
          <span>{cat.name}</span>
        </div>
      ))}
    </div>
  );
}

export default Category;