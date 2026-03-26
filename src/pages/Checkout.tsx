import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, MapPin, Phone, CreditCard, ArrowRight, CheckCircle } from "lucide-react";
import { useCart } from "../context/CartContext";
import { api } from "../lib/api";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: cart.map(item => ({
          product: item.id,
          quantity: item.quantity,
          size: item.size,
          price: item.price,
        })),
        totalAmount: Math.round(total * 1.12),
        shippingAddress: address,
      };

      await api.orders.create(orderData);
      setCompleted(true);
      clearCart();
    } catch (err) {
      console.error("Order creation failed", err);
    } finally {
      setLoading(false);
    }
  };

  if (completed) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-8 bg-white px-4">
        <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center">
          <CheckCircle className="w-16 h-16 text-green-500" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-serif font-bold">Order Placed Successfully!</h2>
          <p className="text-gray-500">Thank you for shopping with Classy Missy. Your order is being processed.</p>
        </div>
        <button
          onClick={() => navigate("/dashboard")}
          className="px-8 py-4 bg-pink-primary text-white rounded-2xl font-bold hover:bg-pink-primary/90 transition-all shadow-lg shadow-pink-primary/20"
        >
          View My Orders
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-12">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Shipping Address */}
              <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-8">
                <h3 className="text-2xl font-serif font-bold flex items-center space-x-3">
                  <MapPin className="w-6 h-6 text-pink-primary" />
                  <span>Shipping Address</span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">Street Address</label>
                    <input
                      required
                      type="text"
                      value={address.street}
                      onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
                      placeholder="House No, Street, Area"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">City</label>
                    <input
                      required
                      type="text"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
                      placeholder="Patna"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">State</label>
                    <input
                      required
                      type="text"
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
                      placeholder="Bihar"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">Zip Code</label>
                    <input
                      required
                      type="text"
                      value={address.zipCode}
                      onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
                      placeholder="800001"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">Phone Number</label>
                    <input
                      required
                      type="tel"
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-8">
                <h3 className="text-2xl font-serif font-bold flex items-center space-x-3">
                  <CreditCard className="w-6 h-6 text-gold-primary" />
                  <span>Payment Method</span>
                </h3>
                
                <div className="space-y-4">
                  <div className="p-6 border-2 border-pink-primary bg-pink-light/20 rounded-3xl flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-6 h-6 rounded-full border-4 border-pink-primary bg-white" />
                      <div>
                        <p className="font-bold">Cash on Delivery</p>
                        <p className="text-xs text-gray-400">Pay when you receive your order</p>
                      </div>
                    </div>
                    <ShoppingBag className="w-6 h-6 text-pink-primary" />
                  </div>
                  <p className="text-xs text-gray-400 text-center italic">Online payment options coming soon!</p>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-pink-primary text-white py-6 rounded-[32px] font-bold flex items-center justify-center space-x-3 hover:bg-pink-primary/90 transition-all shadow-xl shadow-pink-primary/20 disabled:opacity-50"
              >
                <span>{loading ? "Processing..." : "Place Order Now"}</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <div className="bg-white p-10 rounded-[40px] shadow-xl shadow-pink-primary/5 border border-gray-100 space-y-8 sticky top-24">
              <h3 className="text-2xl font-serif font-bold">Your Order</h3>
              
              <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-16 rounded-lg overflow-hidden bg-gray-50">
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold line-clamp-1">{item.name}</p>
                        <p className="text-xs text-gray-400">Qty: {item.quantity} | Size: {item.size}</p>
                      </div>
                    </div>
                    <p className="font-bold">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-gray-100">
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Shipping</span>
                  <span className="text-green-500 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Tax (GST 12%)</span>
                  <span>₹{Math.round(total * 0.12)}</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-3xl font-serif font-bold text-pink-primary">₹{Math.round(total * 1.12)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
