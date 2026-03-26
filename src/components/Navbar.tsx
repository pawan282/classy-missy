import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, User, Heart, Search, Menu, X, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="relative">
              <ShoppingBag className="w-8 h-8 text-gold-primary" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-pink-primary rounded-full border-2 border-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif font-bold tracking-tight">
                <span className="text-pink-primary">Classy</span>{" "}
                <span className="text-gold-primary">Missy</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 -mt-1"></span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium hover:text-pink-primary transition-colors">Home</Link>
            <Link to="/shop?category=Women" className="text-sm font-medium hover:text-pink-primary transition-colors">Women</Link>
            <Link to="/shop?category=Men" className="text-sm font-medium hover:text-pink-primary transition-colors">Men</Link>
            <Link to="/shop?category=Kids" className="text-sm font-medium hover:text-pink-primary transition-colors">Kids</Link>
            
            <div className="relative group">
              <button className="flex items-center space-x-1 text-sm font-medium hover:text-pink-primary transition-colors">
                <span>More</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 w-48 bg-white shadow-xl border border-gray-100 rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link to="/about" className="block px-4 py-2 text-sm hover:bg-pink-light">About Us</Link>
                <Link to="/contact" className="block px-4 py-2 text-sm hover:bg-pink-light">Contact</Link>
              </div>
            </div>
          </div>

          {/* Search & Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 bg-gray-50 border-none rounded-full text-sm focus:ring-2 focus:ring-pink-primary/20 w-48 lg:w-64 transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <button className="p-2 hover:bg-pink-light rounded-full transition-colors">
                  <User className="w-5 h-5 text-gray-700" />
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-white shadow-xl border border-gray-100 rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  {user ? (
                    <>
                      <div className="px-4 py-2 border-b border-gray-50">
                        <p className="text-xs text-gray-400">Signed in as</p>
                        <p className="text-sm font-medium truncate">{user.name}</p>
                      </div>
                      <Link to="/dashboard" className="block px-4 py-2 text-sm hover:bg-pink-light">My Profile</Link>
                      {user.role === "admin" && (
                        <Link to="/admin" className="block px-4 py-2 text-sm hover:bg-pink-light text-gold-primary font-medium">Admin Panel</Link>
                      )}
                      <button onClick={logout} className="w-full text-left px-4 py-2 text-sm hover:bg-pink-light text-red-500">Logout</button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="block px-4 py-2 text-sm hover:bg-pink-light">Login</Link>
                      <Link to="/register" className="block px-4 py-2 text-sm hover:bg-pink-light">Register</Link>
                    </>
                  )}
                </div>
              </div>

              <Link to="/wishlist" className="p-2 hover:bg-pink-light rounded-full transition-colors relative">
                <Heart className="w-5 h-5 text-gray-700" />
              </Link>

              <Link to="/cart" className="p-2 hover:bg-pink-light rounded-full transition-colors relative">
                <ShoppingBag className="w-5 h-5 text-gray-700" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-pink-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-6 space-y-4">
          <Link to="/shop?category=Women" className="block text-lg font-medium">Women</Link>
          <Link to="/shop?category=Men" className="block text-lg font-medium">Men</Link>
          <Link to="/shop?category=Kids" className="block text-lg font-medium">Kids</Link>
          <Link to="/about" className="block text-lg font-medium">About Us</Link>
          <Link to="/contact" className="block text-lg font-medium">Contact</Link>
          <div className="pt-4 border-t border-gray-100 flex items-center space-x-4">
            {user ? (
              <button onClick={logout} className="text-red-500 font-medium">Logout</button>
            ) : (
              <Link to="/login" className="text-pink-primary font-medium">Login / Register</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
