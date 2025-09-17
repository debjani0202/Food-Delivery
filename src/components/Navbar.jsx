import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import { FaUserCircle, FaShoppingCart } from "react-icons/fa";
import { useCart } from "./CartContext";

function Navbar() {
  const { cart } = useCart();

  return (
    <div className="px-6 py-2 bg-pink-200 flex justify-between items-center relative">
      
      <div className="flex items-center space-x-4">
        <img src={logo} alt="Logo" className="h-10 w-10 object-contain" />
        <input
          type="text"
          placeholder="Search..."
          className="px-2 py-1 rounded"
        />
      </div>

      
      <div className="flex items-center space-x-6">
        <Link to="/" className="hover:text-gray-200">Home</Link>
        <Link to="/offers" className="hover:text-gray-200">Offers</Link>

        
        <Link to="/profile" className="flex items-center cursor-pointer hover:text-gray-200">
          <FaUserCircle className="text-2xl" />
          <span className="ml-1">Profile</span>
        </Link>

        <Link to="/restaurants" className="hover:text-gray-200">Restaurants</Link>

        
        <Link to="/cart" className="flex items-center relative hover:text-gray-200">
          <FaShoppingCart className="text-2xl" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
          <span className="ml-1">Cart</span>
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
