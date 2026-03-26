import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { ShoppingBag, Users, DollarSign, Package, Plus, Edit2, Trash2, CheckCircle, Clock, Truck } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, orders: 0, revenue: 0 });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, ordersData] = await Promise.all([
          api.products.getAll(),
          api.orders.getAll(),
        ]);
        setProducts(productsData);
        setOrders(ordersData);
        
        const totalRevenue = ordersData.reduce((sum: number, order: any) => sum + order.totalAmount, 0);
        setStats({
          users: 120, // Mock user count
          orders: ordersData.length,
          revenue: totalRevenue,
        });
      } catch (err) {
        console.error("Failed to fetch admin data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const updateOrderStatus = async (id: string, status: string) => {
    try {
      await api.orders.updateStatus(id, status);
      setOrders(orders.map((o: any) => o._id === id ? { ...o, status } : o));
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Admin Panel...</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Admin Sidebar */}
          <aside className="lg:w-64 space-y-8">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 space-y-6">
              <h2 className="text-2xl font-serif font-bold text-gray-900">Admin Panel</h2>
              <nav className="space-y-2">
                {[
                  { id: "overview", label: "Overview", icon: DollarSign },
                  { id: "products", label: "Products", icon: Package },
                  { id: "orders", label: "Orders", icon: ShoppingBag },
                  { id: "users", label: "Users", icon: Users },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                      activeTab === tab.id ? "bg-pink-primary text-white shadow-lg shadow-pink-primary/20" : "text-gray-500 hover:bg-pink-light"
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Admin Main Content */}
          <div className="flex-grow space-y-12">
            {activeTab === "overview" && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-4">
                    <div className="w-12 h-12 bg-pink-light rounded-2xl flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-pink-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Total Revenue</p>
                      <p className="text-3xl font-serif font-bold text-gray-900">₹{stats.revenue}</p>
                    </div>
                  </div>
                  <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-4">
                    <div className="w-12 h-12 bg-gold-light rounded-2xl flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-gold-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Total Orders</p>
                      <p className="text-3xl font-serif font-bold text-gray-900">{stats.orders}</p>
                    </div>
                  </div>
                  <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-gray-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Total Users</p>
                      <p className="text-3xl font-serif font-bold text-gray-900">{stats.users}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-8">
                  <h3 className="text-2xl font-serif font-bold">Recent Orders</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-gray-50">
                          <th className="pb-6 text-xs font-bold uppercase tracking-widest text-gray-400">Order ID</th>
                          <th className="pb-6 text-xs font-bold uppercase tracking-widest text-gray-400">Customer</th>
                          <th className="pb-6 text-xs font-bold uppercase tracking-widest text-gray-400">Amount</th>
                          <th className="pb-6 text-xs font-bold uppercase tracking-widest text-gray-400">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {orders.slice(0, 5).map((order: any) => (
                          <tr key={order._id}>
                            <td className="py-6 font-bold text-sm">#{order._id.slice(-8)}</td>
                            <td className="py-6 text-sm">{order.user?.name}</td>
                            <td className="py-6 font-bold text-sm">₹{order.totalAmount}</td>
                            <td className="py-6">
                              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                                order.status === "Delivered" ? "bg-green-50 text-green-500" : "bg-gold-light text-gold-primary"
                              }`}>
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "products" && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-serif font-bold">Product Management</h3>
                  <button className="px-6 py-3 bg-pink-primary text-white rounded-2xl font-bold flex items-center space-x-2 hover:bg-pink-primary/90 transition-all shadow-lg shadow-pink-primary/20">
                    <Plus className="w-5 h-5" />
                    <span>Add Product</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {products.map((product: any) => (
                    <div key={product._id} className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex items-center space-x-6">
                      <div className="w-24 h-32 rounded-2xl overflow-hidden bg-gray-50 shrink-0">
                        <img src={product.images[0] || "https://picsum.photos/seed/fashion/200/300"} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow space-y-2">
                        <h4 className="font-bold text-gray-900">{product.name}</h4>
                        <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">{product.category}</p>
                        <p className="text-lg font-serif font-bold text-pink-primary">₹{product.price}</p>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <button className="p-3 bg-gray-50 text-gray-400 hover:text-gold-primary hover:bg-gold-light rounded-xl transition-all">
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button className="p-3 bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="space-y-8">
                <h3 className="text-2xl font-serif font-bold">Order Management</h3>
                <div className="space-y-6">
                  {orders.map((order: any) => (
                    <div key={order._id} className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 space-y-6">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Order ID: #{order._id.slice(-8)}</p>
                          <p className="text-lg font-bold text-gray-900">Customer: {order.user?.name}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                            className="bg-gray-50 border-none rounded-xl px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-pink-primary/20 outline-none"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                          <div className="text-right">
                            <p className="text-xl font-serif font-bold text-pink-primary">₹{order.totalAmount}</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-50">
                        <div className="space-y-4">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">Items</h4>
                          <div className="space-y-2">
                            {order.items.map((item: any, i: number) => (
                              <div key={i} className="flex justify-between text-sm">
                                <span>{item.product?.name} ({item.size}) x {item.quantity}</span>
                                <span className="font-bold">₹{item.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-4">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">Shipping To</h4>
                          <div className="text-sm space-y-1">
                            <p className="font-bold">{order.shippingAddress.street}</p>
                            <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}</p>
                            <p className="text-pink-primary font-bold">{order.shippingAddress.phone}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
