import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Trash2, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-8 bg-white">
        <div className="w-32 h-32 bg-pink-light rounded-full flex items-center justify-center">
          <ShoppingBag className="w-16 h-16 text-pink-primary" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-serif font-bold">Your cart is empty</h2>
          <p className="text-gray-500">Looks like you haven't added anything to your cart yet.</p>
        </div>
        <Link
          to="/shop"
          className="px-8 py-4 bg-pink-primary text-white rounded-2xl font-bold hover:bg-pink-primary/90 transition-all shadow-lg shadow-pink-primary/20"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-12">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={`${item.id}-${item.size}`} className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex items-center space-x-6">
                <div className="w-32 h-40 rounded-2xl overflow-hidden bg-gray-50 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-grow space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-400">Size: <span className="text-pink-primary font-bold">{item.size}</span></p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, Math.max(1, item.quantity - 1))}
                        className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white transition-colors"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-xl font-serif font-bold text-gray-900">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="space-y-6">
            <div className="bg-white p-10 rounded-[40px] shadow-xl shadow-pink-primary/5 border border-gray-100 space-y-8">
              <h3 className="text-2xl font-serif font-bold">Order Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className="text-green-500 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Tax (GST 12%)</span>
                  <span>₹{Math.round(total * 0.12)}</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-3xl font-serif font-bold text-pink-primary">₹{Math.round(total * 1.12)}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate("/checkout")}
                className="w-full bg-pink-primary text-white py-5 rounded-[24px] font-bold flex items-center justify-center space-x-3 hover:bg-pink-primary/90 transition-all shadow-xl shadow-pink-primary/20"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="space-y-4 pt-4">
                <p className="text-xs text-center text-gray-400">We accept</p>
                <div className="flex justify-center space-x-4 opacity-50 grayscale">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-6" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-6" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" alt="UPI" className="h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
