import React from 'react';
import { IoChevronBack } from 'react-icons/io5';
import { IoStarOutline } from 'react-icons/io5';
import { RiCoupon3Fill } from 'react-icons/ri';

export default function RestaurantDetail({ restaurant, onBack }) {
  return (
    <div className="max-w-[390px] mx-auto bg-white min-h-screen">
      <div className="relative">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-64 object-cover"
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
            <p className="text-sm text-gray-500">{restaurant.location}</p>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <IoStarOutline size={16} />
            <span>{restaurant.rating}</span>
          </div>
        </div>

                <div className="flex items-center gap-1">
          <RiCoupon3Fill size={16} color="#FF6D6A" />
          <p className="text-xs text-[#FF6D6A] font-medium">
            {restaurant.trending} Offers Trending
          </p>
        </div>

        <hr className="border-gray-100" />
        <p className="text-sm text-gray-600 leading-relaxed">
          {restaurant.description}
        </p>

      </div>
    </div>
  );
}