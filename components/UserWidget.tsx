"use client";
import React, { useContext } from 'react';
import { User, LogOut, Package, ShoppingCart } from 'lucide-react';
import { AppContext } from '@/context/AppContext';
import Link from 'next/link';

export const UserWidget = () => {
  const { token, setShowLogin, setToken, totalCartProducts } = useContext(AppContext)!;
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setDropdownOpen(false);
    window.location.href = "/";
  };

  return (
    <div className="flex items-center gap-4">
      {/* Cart Icon */}
      <Link href="/cart" className="relative p-2 bg-white border-2 border-[#DAADB0] text-[#DAADB0] rounded-full hover:bg-[#F4E9E7] transition-colors shadow-sm">
        <ShoppingCart size={18} />
        {totalCartProducts > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#C0DBB8] text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
            {totalCartProducts}
          </span>
        )}
      </Link>

      {/* User Login/Dropdown */}
      <div className="relative">
        <div 
          onClick={() => {
            if (!token) setShowLogin(true);
            else setDropdownOpen(!dropdownOpen);
          }}
          className="flex items-center gap-2 bg-white/90 backdrop-blur border-2 border-[#DAADB0] px-3 py-1.5 rounded-full shadow-[2px_2px_0px_#DAADB0] cursor-pointer hover:bg-[#F4E9E7] transition-colors"
        >
          <div className="w-6 h-6 bg-[#DAADB0] rounded-full flex items-center justify-center text-white">
            <User size={14} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[9px] text-stone-400 font-bold uppercase">
              {token ? "Logged in" : "Welcome"}
            </span>
            <span className="text-[11px] font-black text-[#DAADB0]">
              {token ? "Shopper" : "Login / Register"}
            </span>
          </div>
        </div>

        {token && dropdownOpen && (
          <div className="absolute top-full right-0 mt-2 z-50 bg-white border-2 border-[#DAADB0] rounded-xl shadow-[4px_4px_0px_#F4E9E7] p-2 w-48 font-bold text-sm">
            <Link href="/my-orders" className="flex items-center gap-2 px-3 py-2 text-[#DAADB0] hover:bg-[#F4E9E7] rounded-md transition-colors" onClick={() => setDropdownOpen(false)}>
              <Package size={16} /> My Orders
            </Link>
            <div className="h-px bg-dashed bg-[#F4E9E7] my-1"></div>
            <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 text-red-400 hover:bg-red-50 rounded-md transition-colors">
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
