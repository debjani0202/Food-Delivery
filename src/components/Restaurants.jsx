import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Restaurants() {
  const navigate = useNavigate();

  // ✅ Dummy data instead of API
  const [restaurants] = useState([
    {
      id: 1,
      name: "Aahar Biryani House",
      image_url:
        "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
      location: { address1: "teghoria,sonarpur station Rd" },
      rating: 4.5,
      price: "100-200",
    },
    {
      id: 2,
      name: "Dominos",
      image_url:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGl6emF8ZW58MHx8MHx8fDA%3D",
      location: { address1: "subhas ChandraBose Rd,Narendrapur" },
      rating: 4.6,
      price: "200-400",
    },
    {
      id: 3,
      name: "the flavours Hub",
      image_url:
        "https://plus.unsplash.com/premium_photo-1736438101395-0d3087e5cdda?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      location: { address1: "Garia Main Rd" },
      rating: 4.8,
      price: "400-700",
    },
    {
      id: 4,
      name: "Oporanhey",
      image_url:
        "https://images.unsplash.com/photo-1743674453123-93356ade2891?q=80&w=734&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      location: { address1: " Near Sonarpur Station " },
      rating: 4.2,
      price: "200-400",
    },
  ]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-4 text-pink-600">
        Restaurants Near You
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map((res) => (
          <div
            key={res.id}
            onClick={() => navigate(`/restaurants/${res.id}`)} 
            className="cursor-pointer border rounded-lg shadow-lg p-4 bg-white hover:scale-105 hover:shadow-xl transition transform"
          >
            <img
              src={res.image_url}
              alt={res.name}
              className="h-40 w-full object-cover rounded"
              onError={(e) =>
                (e.target.src =
                  "https://via.placeholder.com/400x250?text=No+Image")
              }
            />
            <h3 className="text-lg font-semibold mt-2">{res.name}</h3>
            <p className="text-gray-600">{res.location.address1}</p>
            <p className="text-yellow-500">⭐ {res.rating}</p>
            <p className="text-sm text-gray-500">{res.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Restaurants;
