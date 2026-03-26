import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../lib/api";
import { ShoppingBag, Package, MapPin, User, ChevronRight, Clock, CheckCircle, Truck } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await api.orders.getMyOrders();
        setOrders(data);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pending": return <Clock className="w-5 h-5 text-gold-primary" />;
      case "Shipped": return <Truck className="w-5 h-5 text-blue-500" />;
      case "Delivered": return <CheckCircle className="w-5 h-5 text-green-500" />;
      default: return <Package className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-8">
            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 text-center space-y-6">
              <div className="w-24 h-24 bg-pink-light rounded-full flex items-center justify-center mx-auto border-4 border-white shadow-lg">
                <User className="w-10 h-10 text-pink-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-serif font-bold text-gray-900">{user?.name}</h2>
                <p className="text-sm text-gray-400">{user?.email}</p>
              </div>
              <div className="pt-6 border-t border-gray-50 flex justify-center space-x-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-pink-primary">{orders.length}</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Orders</p>
                </div>
                <div className="w-px h-10 bg-gray-100" />
                <div className="text-center">
                  <p className="text-xl font-bold text-gold-primary">0</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Wishlist</p>
                </div>
              </div>
            </div>

            <nav className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
              <button className="w-full text-left px-8 py-5 text-sm font-bold bg-pink-primary text-white flex items-center justify-between">
                <span>My Orders</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button className="w-full text-left px-8 py-5 text-sm font-bold text-gray-500 hover:bg-pink-light transition-colors flex items-center justify-between">
                <span>Profile Settings</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button className="w-full text-left px-8 py-5 text-sm font-bold text-gray-500 hover:bg-pink-light transition-colors flex items-center justify-between">
                <span>Address Book</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex justify-between items-center">
              <h1 className="text-4xl font-serif font-bold text-gray-900">Order History</h1>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span>Showing last</span>
                <span className="font-bold text-gray-900">{orders.length} orders</span>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-20">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="bg-white p-20 rounded-[40px] shadow-sm border border-gray-100 text-center space-y-6">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-10 h-10 text-gray-300" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-bold">No orders yet</h3>
                  <p className="text-gray-500">When you place an order, it will appear here.</p>
                </div>
                <button className="px-8 py-4 bg-pink-primary text-white rounded-2xl font-bold hover:bg-pink-primary/90 transition-all shadow-lg shadow-pink-primary/20">
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order: any) => (
                  <div key={order._id} className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Order ID: #{order._id.slice(-8)}</p>
                        <p className="text-sm font-bold text-gray-900">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-2xl">
                        {getStatusIcon(order.status)}
                        <span className="text-sm font-bold">{order.status}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Total Amount</p>
                        <p className="text-xl font-serif font-bold text-pink-primary">₹{order.totalAmount}</p>
                      </div>
                    </div>
                    <div className="p-8 space-y-6">
                      {order.items.map((item: any, i: number) => (
                        <div key={i} className="flex items-center space-x-6">
                          <div className="w-20 h-24 rounded-2xl overflow-hidden bg-gray-50 shrink-0">
                            <img src={item.product?.images[0] || "https://picsum.photos/seed/fashion/200/300"} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-bold text-gray-900">{item.product?.name || "Product Name"}</h4>
                            <p className="text-xs text-gray-400">Size: {item.size} | Qty: {item.quantity}</p>
                          </div>
                          <p className="font-bold">₹{item.price * item.quantity}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gray-50 p-6 px-8 flex justify-between items-center">
                      <div className="flex items-center space-x-2 text-xs text-gray-400">
                        <MapPin className="w-4 h-4" />
                        <span>Delivering to: {order.shippingAddress.city}, {order.shippingAddress.state}</span>
                      </div>
                      <button className="text-sm font-bold text-pink-primary hover:underline">Track Order</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
