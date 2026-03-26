import React, { useEffect, useState } from "react";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import { ProductCard, Product } from "../components/ProductCard";
import { api } from "../lib/api";
import { Star, Quote, ArrowRight, Instagram, Facebook, Twitter } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [trending, setTrending] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);

  useEffect(() => {
    // In a real app, we'd fetch these from the API
    // For now, let's use some mock data if API fails
    const mockProducts = [
      { _id: "1", name: "Oversized Cotton T-Shirt", price: 1299, category: "Western Wear", images: ["https://assets.ajio.com/medias/sys_master/root/20250428/NOaZ/680f7a3d55340d4b4f00dfdc/-473Wx593H-700323756-black-MODEL.jpg"] },
      { _id: "2", name: "Floral Summer Dress", price: 2499, category: "Western Wear", images: ["https://www.vastranand.in/cdn/shop/files/2_b46fa9ab-1f2b-4128-b8b0-afb513d90588.jpg?v=1743075009&width=1080"] },
      { _id: "3", name: "Handcrafted Jhumkas", price: 899, category: "Jewelry", images: ["https://krishaz.com/cdn/shop/files/2M4A9990_1_1_ef7491ac-5f96-4eaf-aad5-374aaa5c8430.jpg?v=1768052722"] },
      { _id: "4", name: "Baggy High-Waist Jeans", price: 1899, category: "Western Wear", images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=400"] },
      { _id: "5", name: "Cotton Chikankari Kurta", price: 3299, category: "Indian Wear", images: ["https://assets0.mirraw.com/images/11196322/A196337_(1)_zoom.jpg?1738059310"] },
      { _id: "6", name: "Block Heel Sandals", price: 1599, category: "Footwear", images: ["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=400"] },
      { _id: "7", name: "Leather Shoulder Bag", price: 2999, category: "Bags", images: ["https://www.thegusto.in/cdn/shop/products/Screenshot_1037.png?v=1751045411&width=1445"] },
      { _id: "8", name: "Retro Sunglasses", price: 799, category: "Sunglasses", images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400"] },
    ];
    setTrending(mockProducts);
    setNewArrivals(mockProducts.slice(0, 4));
  }, []);

  return (
    <div className="space-y-0">
      <Hero />
      <CategorySection />

      {/* Trending Picks */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif font-bold text-gray-900">Trending Summer Picks</h2>
              <div className="w-24 h-1 bg-gold-primary rounded-full" />
            </div>
            <button className="text-pink-primary font-bold flex items-center space-x-2 hover:translate-x-2 transition-transform">
              <span>View All</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trending.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-pink-light rounded-[60px] p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
                alt="Premium Collection"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-pink-light via-transparent to-transparent" />
            </div>
            <div className="max-w-md space-y-8 relative z-10">
              <h2 className="text-5xl font-serif font-bold leading-tight">Premium <br />Silk Collection</h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Experience the luxury of pure silk with our handcrafted collection. Perfect for weddings and special occasions.
              </p>
              <button className="px-8 py-4 bg-gold-primary text-white rounded-2xl font-bold hover:bg-gold-primary/90 transition-all shadow-lg shadow-gold-primary/20">
                Explore Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Style Guide / Lookbook */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-serif font-bold text-gray-900">Style Guide</h2>
            <div className="w-24 h-1 bg-gold-primary mx-auto rounded-full" />
            <p className="text-gray-500">Get inspired by our curated lookbook for every occasion.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Boho Chic", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=600" },
              { title: "Office Elegance", image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=600" },
              { title: "Royal Ethnic", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600" },
            ].map((look, i) => (
              <div key={i} className="group relative rounded-[40px] overflow-hidden aspect-[3/4] cursor-pointer">
                <img src={look.image} alt={look.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <div className="absolute bottom-10 left-10 right-10">
                  <h3 className="text-white text-2xl font-serif font-bold mb-2">{look.title}</h3>
                  <p className="text-white/80 text-sm">Shop the Look</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-pink-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-serif font-bold text-gray-900">What Our Customers Say</h2>
            <div className="w-24 h-1 bg-gold-primary mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Priya Singh", review: "Absolutely loved the quality of the Chikankari Kurta. The fit is perfect and the fabric is so breathable!", rating: 5 },
              { name: "Anjali Verma", review: "Classy Missy has become my go-to store in Patna. Their western collection is so trendy and affordable.", rating: 5 },
              { name: "Neha Gupta", review: "Excellent customer service and fast delivery. The jewelry collection is stunning!", rating: 4 },
            ].map((review, i) => (
              <div key={i} className="bg-white p-10 rounded-[40px] shadow-xl shadow-pink-primary/5 space-y-6 relative">
                <Quote className="w-10 h-10 text-pink-primary/20 absolute top-8 right-8" />
                <div className="flex space-x-1">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-gold-primary fill-gold-primary" />
                  ))}
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{review.review}"</p>
                <div>
                  <p className="font-bold text-gray-900">{review.name}</p>
                  <p className="text-xs text-gray-400">Verified Customer</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
