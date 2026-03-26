import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight, ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { api } from "../lib/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await api.auth.login({ email, password });
      if (data.token) {
        login(data.token, data.user);
        navigate("/");
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pink-light/30 flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full bg-white rounded-[60px] p-12 lg:p-16 shadow-2xl shadow-pink-primary/5 border border-gray-100 space-y-10">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-pink-light rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-10 h-10 text-pink-primary" />
          </div>
          <h1 className="text-4xl font-serif font-bold text-gray-900">Welcome Back</h1>
          <p className="text-gray-500">Login to your Classy Missy account</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-sm font-medium text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-[24px] text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none transition-all"
                placeholder="name@example.com"
              />
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-4 mr-4">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Password</label>
              <button type="button" className="text-xs text-pink-primary font-bold underline">Forgot?</button>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-[24px] text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none transition-all"
                placeholder="••••••••"
              />
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-primary text-white py-5 rounded-[24px] font-bold flex items-center justify-center space-x-3 hover:bg-pink-primary/90 transition-all shadow-xl shadow-pink-primary/20 disabled:opacity-50"
          >
            <span>{loading ? "Logging in..." : "Login"}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            Don't have an account?{" "}
            <Link to="/register" className="text-pink-primary font-bold hover:underline">Register Now</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
