import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  User,
  Heart,
  Search,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cart } = useCart();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* LOGO */}
          <Link to="/" className="flex items-center space-x-2">
            <ShoppingBag className="w-8 h-8 text-pink-600" />
            <span className="text-xl font-bold">
              <span className="text-pink-600">Classy</span>{" "}
              <span className="text-yellow-500">Missy</span>
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-pink-600">Home</Link>

            {/* ✅ UPDATED CATEGORY LINKS */}
            <Link to="/shop/Women" className="hover:text-pink-600">
              Women
            </Link>

            <Link to="/shop/Men" className="hover:text-pink-600">
              Men
            </Link>

            <Link to="/shop/Kids" className="hover:text-pink-600">
              Kids
            </Link>

            {/* MORE */}
            <div className="relative group">
              <button className="flex items-center space-x-1 hover:text-pink-600">
                <span>More</span>
                <ChevronDown size={16} />
              </button>

              <div className="absolute top-full left-0 w-40 bg-white shadow-md rounded hidden group-hover:block">
                <Link to="/about" className="block px-4 py-2 hover:bg-gray-100">
                  About
                </Link>
                <Link to="/contact" className="block px-4 py-2 hover:bg-gray-100">
                  Contact
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
         <div className="hidden md:flex items-center space-x-4">

  {/* CALL */}
  <a href="tel:8709342835">
    <img
      src="/images/call.jpg"
      alt="Call"
      className="w-6 h-6 object-contain hover:scale-110 transition"
    />
  </a>
  {/* INSTAGRAM */}
  <a
    href="https://www.instagram.com/classymissy952?igsh=MWllNzRvYm1rd2l2cg=="
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="/images/Instagram.png"
      alt="Instagram"
      className="w-6 h-6 object-contain hover:scale-110 transition"
    />
  </a>

  {/* WHATSAPP */}
  <a
    href="https://wa.me/9801646192"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="/images/whatsapp.png"
      alt="WhatsApp"
      className="w-6 h-6 object-contain hover:scale-110 transition"
    />
  </a>

  {/* SEARCH */}
  <div className="relative">
    <input
      type="text"
      placeholder="Search..."
      className="pl-8 pr-3 py-1 border rounded-full text-sm"
    />
    <Search className="absolute left-2 top-2 w-4 h-4 text-gray-400" />
  </div> 
            

  {/* USER */}
  <div className="relative group">
    <User className="cursor-pointer" />

    <div className="absolute right-0 top-full mt-2 w-40 bg-white shadow-md rounded hidden group-hover:block">
      {user ? (
        <>
          <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-100">
            Profile
          </Link>

          {user.role === "admin" && (
            <Link to="/admin" className="block px-4 py-2 hover:bg-gray-100">
              Admin
            </Link>
          )}

          <button
            onClick={logout}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" className="block px-4 py-2 hover:bg-gray-100">
            Login
          </Link>
          <Link to="/register" className="block px-4 py-2 hover:bg-gray-100">
            Register
          </Link>
        </>
      )}
    </div>
  </div>

  {/* WISHLIST */}
  <Link to="/wishlist">
    <Heart />
  </Link>

  {/* CART */}
  <Link to="/cart" className="relative">
    <ShoppingBag />
    {cartCount > 0 && (
      <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
        {cartCount}
      </span>
    )}
  </Link>

</div>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 py-4 space-y-3">
          <Link to="/" className="block">Home</Link>

          {/* ✅ UPDATED MOBILE LINKS */}
          <Link to="/shop/Women" className="block">Women</Link>
          <Link to="/shop/Men" className="block">Men</Link>
          <Link to="/shop/Kids" className="block">Kids</Link>

          <Link to="/about" className="block">About</Link>
          <Link to="/contact" className="block">Contact</Link>

          {user ? (
            <button onClick={logout} className="text-red-500">
              Logout
            </button>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
}
