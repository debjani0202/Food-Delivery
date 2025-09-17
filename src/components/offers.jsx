import React from "react";

function Offers() {
  const deals = [
    {
      id: 1,
      title: "50% Off Pizza",
      description: "Get half price on all medium & large pizzas today!",
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGl6emF8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 2,
      title: "Buy 1 Get 1 Free",
      description: "Order one burger and get another free!",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 3,
      title: "Free Delivery",
      description: "Enjoy free delivery on all orders above ₹299.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-pink-600 mb-6">🔥 Special Offers</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {deals.map((deal) => (
          <div key={deal.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <img
              src={deal.image}
              alt={deal.title}
              className="h-48 w-full object-cover"
              onError={(e) => e.target.src = "https://via.placeholder.com/500x300?text=Food+Offer"}
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-gray-800">{deal.title}</h3>
              <p className="text-gray-600 mb-3">{deal.description}</p>
              <button className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition">
                Grab Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Offers;
