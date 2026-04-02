import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductCard, Product } from "../components/ProductCard";
import { api } from "../lib/api";
import { Filter, ChevronDown, Search } from "lucide-react";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState(categoryParam || "All");
  const [priceRange, setPriceRange] = useState(5000);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Mock data for now
    const mockProducts = [
      { _id: "1", name: "Oversized Cotton T-Shirt", price: 1299, category: "Western Wear", images: ["https://www.thelabelbar.com/_next/image?url=https%3A%2F%2Fthelabelbar.s3.ap-south-1.amazonaws.com%2Fupload-dir%2FTLBTLB0991.jpg&w=1080&q=100"] },
      { _id: "2", name: "Floral Summer Dress", price: 2499, category: "Western Wear", images: ["https://www.vastranand.in/cdn/shop/files/2_b46fa9ab-1f2b-4128-b8b0-afb513d90588.jpg?v=1743075009&width=1080"] },
      { _id: "3", name: "Handcrafted Jhumkas", price: 899, category: "Jewelry", images: ["https://shop.southindiajewels.com/wp-content/uploads/2023/12/Traditional-Handmade-Beaded-Mix-Jhumkas.jpg"] },
      { _id: "4", name: "Baggy High-Waist Jeans", price: 1899, category: "Western Wear", images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=400"] },
      { _id: "5", name: "Cotton Chikankari Kurta", price: 3299, category: "Indian Wear", images: ["https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=400"] },
      { _id: "6", name: "Block Heel Sandals", price: 1599, category: "Footwear", images: ["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=400"] },
     
      { _id: "7", name: "Leather Shoulder Bag", price: 2999, category: "Bags", images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=400"] },
      { _id: "8", name: "Retro Sunglasses", price: 799, category: "Sunglasses", images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400"] },
    ];
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  useEffect(() => {
    let filtered = products;
    if (category !== "All") {
      filtered = filtered.filter((p: any) => p.category === category);
    }
    filtered = filtered.filter((p: any) => p.price <= priceRange);
    if (search) {
      filtered = filtered.filter((p: any) => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    setFilteredProducts(filtered);
  }, [category, priceRange, search, products]);

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-10">
            <div className="space-y-6">
              <h3 className="text-xl font-serif font-bold flex items-center space-x-2">
                <Filter className="w-5 h-5 text-pink-primary" />
                <span>Filters</span>
              </h3>
              <div className="w-full h-px bg-gray-100" />
            </div>

            {/* Category Filter */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Category</h4>
              <div className="space-y-2">
                {["All", "Western Wear", "Indian Wear", "Footwear", "Kids", "Bags", "Jewelry", "Sneakers", "Watches", "Home", "Sunglasses"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`block w-full text-left px-4 py-2 rounded-xl text-sm transition-all ${
                      category === cat ? "bg-pink-primary text-white font-bold shadow-lg shadow-pink-primary/20" : "text-gray-500 hover:bg-pink-light"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Price Range</h4>
              <div className="space-y-4">
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-2 bg-pink-light rounded-lg appearance-none cursor-pointer accent-pink-primary"
                />
                <div className="flex justify-between text-xs font-bold text-gray-400">
                  <span>₹0</span>
                  <span>₹{priceRange}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="relative w-full sm:w-96">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>Sort by:</span>
                <button className="font-bold text-gray-900 flex items-center space-x-1">
                  <span>Newest First</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product: any) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20 space-y-4">
                <div className="w-20 h-20 bg-pink-light rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-10 h-10 text-pink-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold">No products found</h3>
                <p className="text-gray-500">Try adjusting your filters or search terms.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

