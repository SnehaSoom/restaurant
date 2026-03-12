import React, { useRef, useState } from "react";
import { LiaUserShieldSolid } from "react-icons/lia";
import { RiCoupon3Fill } from "react-icons/ri";
import { IoWallet, IoChevronBack, IoChevronForward, IoStar, IoLogOutOutline } from "react-icons/io5";
import dashboardContent from "../constants/dashboardContent";
import RestaurantDetail from './RestaurantDetail';
import { useUser } from "../context/UserContext";
import { clearAuth } from "../utils/auth";

export default function Dashboard() {
  const { header, greeting, taste, banner, popular } = dashboardContent;
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const { user, setUser } = useUser();

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    window.location.href = '/';
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const itemWidth = 156;
      const index = Math.round(scrollLeft / itemWidth);
      setActiveIndex(index);
    }
  };

  if (selectedRestaurant) {
    return (
      <RestaurantDetail
        restaurant={selectedRestaurant}
        onBack={() => setSelectedRestaurant(null)}
      />
    );
  }

  return (
    <div className="bg-white max-w-[390px] mx-auto">
      <header className="flex justify-between items-center px-4 py-3 bg-white shadow-md sticky top-0 z-10">
        <div>
          <p className="text-xs font-semibold text-gray-500 flex items-center gap-1">
            {header.preOrder}
            <LiaUserShieldSolid />
          </p>
          <p className="text-sm font-semibold">{header.location}</p>
        </div>
        <div className="flex items-center gap-3">
          {user?.user_mobile && (
            <div className="text-xs font-semibold text-gray-500">
              +91 {user.user_mobile}
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors"
          >
            <IoLogOutOutline size={18} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="p-4 space-y-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="bg-gray-100 rounded-xl px-6 py-5 w-[160px]">
              <p className="text-lg text-gray-400 font-bold">
                {user?.user_name || greeting.name}
              </p>
              <p className="text-sm font-semibold">{greeting.subtitle}</p>
              {user?.user_mobile && (
                <p className="text-xs text-gray-400 mt-1">📱 {user.user_mobile}</p>
              )}
            </div>
          </div>
          <div className="px-2 py-2 flex items-center gap-3">
            <div className="flex flex-col items-center">
              <RiCoupon3Fill size={32} color="#FF6D6A" />
              <p className="text-xs text-gray-500 mt-1">{greeting.offerText}</p>
            </div>
            <div className="flex flex-col items-center">
              <IoWallet size={32} color="#60a5fa" />
              <p className="text-xs text-gray-500 mt-1">{greeting.walletText}</p>
            </div>
          </div>
        </div>

        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-semibold">{taste.title}</h2>
            <div className="flex gap-2">
              <button
                onClick={() => scrollRef.current.scrollBy({ left: -156, behavior: "smooth" })}
                className="bg-white shadow-md rounded-full p-1 border"
              >
                <IoChevronBack size={18} />
              </button>
              <button
                onClick={() => scrollRef.current.scrollBy({ left: 156, behavior: "smooth" })}
                className="bg-white shadow-md rounded-full p-1 border"
              >
                <IoChevronForward size={18} />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex flex-row space-x-2 overflow-x-auto scroll-smooth scrollbar-hide"
          >
            {taste.items.map((item) => (
              <div
                key={item.id}
                className="min-w-[calc(50%-4px)] flex-shrink-0 flex flex-col border rounded-xl shadow-sm overflow-hidden"
              >
                <img src={item.image} alt={item.name} className="w-full h-24 object-cover" />
                <div className="px-2 py-1 bg-[rgba(255,109,106,0.1)]">
                  <h3 className="font-medium text-xs">{item.name}</h3>
                  <p className="text-xs text-gray-500">{item.location}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-1 mt-3">
            {taste.items.slice(0, 3).map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === activeIndex ? "w-4 bg-[#FF6D6A]" : "w-1.5 bg-gray-300"
                }`}
              />
            ))}
          </div>
        </section>

        <div className="relative">
          <img src={banner.image} alt={banner.alt} className="w-full rounded-lg h-40 object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-black/20">
            <p className="text-white font-bold text-xl mb-4 text-center px-4">{banner.text}</p>
            <button className="bg-white text-green-600 px-5 py-2 rounded-full text-sm font-semibold hover:bg-green-600 hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300">
              {banner.buttonText}
            </button>
          </div>
        </div>

        <section>
          <h2 className="text-base font-semibold mb-2">{popular.title}</h2>
          <div className="space-y-3">
            {popular.items.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedRestaurant(p)}
                className="flex items-center space-x-3 border rounded-lg p-2 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              >
                <img src={p.image} alt={p.name} className="w-14 h-14 object-cover rounded flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm truncate">{p.name}</h3>
                  <p className="text-xs text-gray-500 truncate">{p.type}</p>
                  <p className="text-xs text-gray-500 truncate">{p.location}</p>
                </div>
                <div className="text-right text-xs flex-shrink-0">
                  <div className="flex items-center justify-end space-x-1">
                    <IoStar size={12} color="#FBBF24" />
                    <span>{p.rating}</span>
                  </div>
                  <p className="text-green-600">{p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}