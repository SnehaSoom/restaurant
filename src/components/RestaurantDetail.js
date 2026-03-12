import React from 'react';
import { IoChevronBack } from 'react-icons/io5';
import { IoStarOutline } from 'react-icons/io5';
import { RiCoupon3Fill } from 'react-icons/ri';

export default function RestaurantDetail({ restaurant, onBack }) {
   return (
    <div className="max-w-[390px] mx-auto bg-white min-h-screen">
      <div className="relative">
        <img
          src={restaurant.logo}
          alt={restaurant.name}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/400x256?text=Image+Not+Available";
          }}
        />
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-white rounded-full p-2 shadow-md"
        >
          <IoChevronBack size={20} />
        </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
          <div className="w-4 h-1.5 rounded-full bg-[#FF6D6A]" />
          <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
          <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
        </div>
      </div>

           <div className="p-4 space-y-3 bg-white rounded-t-3xl -mt-6 relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-lg font-bold">{restaurant.name}</h1>
            <p className="text-sm text-gray-500">{restaurant.address_complete !== "null" ? restaurant.address_complete : 'Address not available'}</p>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <IoStarOutline size={16} />
            <span>{restaurant.rating || 'N/A'}</span>
          </div>
        </div>

                <div className="flex items-center gap-1">
          <RiCoupon3Fill size={16} color="#FF6D6A" />
          <p className="text-xs text-[#FF6D6A] font-medium">
            {restaurant.trending || 'N/A'} Offers Trending
          </p>
        </div>

        <hr className="border-gray-100" />
        <p className="text-sm text-gray-600 leading-relaxed">
          {restaurant.description || "No description available for this restaurant."}
        </p>

      </div>
    </div>
  );
}