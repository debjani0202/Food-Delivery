import React from "react";
import { useParams } from "react-router-dom";
import { useCart } from "./CartContext";


const restaurantMenus = {
  1: [
    { id: "m1", name: "Chicken Biryani", price: 199 },
    { id: "m2", name: "Paneer Butter Masala", price: 150 },
    { id: "m3", name: "Tandoori Roti", price: 25 },
  ],
  2: [
    { id: "m4", name: "Margherita Pizza", price: 299 },
    { id: "m5", name: "Pepperoni Pizza", price: 399 },
    { id: "m6", name: "Garlic Bread", price: 120 },
  ],
  3: [
    { id: "m7", name: "Veg Burger", price: 99 },
    { id: "m8", name: "Cheese Burger", price: 149 },
    { id: "m9", name: "French Fries", price: 80 },
  ],
  4: [
    { id: "m10", name: "Tandoori Chicken", price: 249 },
    { id: "m11", name: "Butter Naan", price: 40 },
    { id: "m12", name: "Dal Tadka", price: 130 },
  ],
};

function RestaurantDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const menu = restaurantMenus[id] || [];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-pink-600 mb-6">
        🍽️ Menu for Restaurant {id}
      </h2>

      {menu.length === 0 ? (
        <p>No menu available for this restaurant.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menu.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 shadow rounded-lg flex justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-gray-600">₹{item.price}</p>
              </div>
              <button
                onClick={() => addToCart(item)}
                className="px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RestaurantDetail;
