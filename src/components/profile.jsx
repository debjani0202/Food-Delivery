import React from "react";
import { FaWallet, FaStar, FaGift, FaInfoCircle, FaSignOutAlt } from "react-icons/fa";

function Profile() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col items-center">
      
      <h2 className="text-3xl font-bold text-pink-600 mb-8">👤 My Profile</h2>

      
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg flex flex-col justify-between min-h-[400px]">
        <div className="p-6 space-y-4">
          
          <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-pink-50 transition">
            <div className="flex items-center space-x-3">
              <FaWallet className="text-pink-500 text-xl" />
              <span className="text-gray-800 font-medium">Wallet</span>
            </div>
          </button>

          
          <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-pink-50 transition">
            <div className="flex items-center space-x-3">
              <FaStar className="text-pink-500 text-xl" />
              <span className="text-gray-800 font-medium">Your Ratings</span>
            </div>
          </button>

          
          <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-pink-50 transition">
            <div className="flex items-center space-x-3">
              <FaGift className="text-pink-500 text-xl" />
              <span className="text-gray-800 font-medium">Buy Gift Card</span>
            </div>
          </button>

          
          <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-pink-50 transition">
            <div className="flex items-center space-x-3">
              <FaInfoCircle className="text-pink-500 text-xl" />
              <span className="text-gray-800 font-medium">About</span>
            </div>
          </button>
          <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-pink-50 transition">
            <div className="flex items-center space-x-3">
              <FaInfoCircle className="text-pink-500 text-xl" />
              <span className="text-gray-800 font-medium">location setting</span>
            </div>
          </button>
        </div>

        
        <div className="p-6 border-t">
          <button className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition">
            <FaSignOutAlt className="text-lg" />
            <span className="font-semibold">Log Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
