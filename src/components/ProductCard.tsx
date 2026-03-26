import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

export interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
}

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-[32px] overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-pink-primary/5 transition-all duration-500">
      {/* Image Container */}
      <Link to={`/product/${product._id}`} className="block relative aspect-[3/4] overflow-hidden">
        <img
          src={product.images[0] || "https://picsum.photos/seed/fashion/400/600"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-pink-primary shadow-lg transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-pink-primary font-bold mb-1">{product.category}</p>
            <Link to={`/product/${product._id}`} className="text-sm font-bold text-gray-900 hover:text-pink-primary transition-colors line-clamp-1">
              {product.name}
            </Link>
          </div>
          <div className="flex items-center space-x-1 bg-gold-light px-2 py-1 rounded-lg">
            <Star className="w-3 h-3 text-gold-primary fill-gold-primary" />
            <span className="text-[10px] font-bold text-gold-primary">4.8</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-lg font-serif font-bold text-gray-900">₹{product.price}</p>
          <button
            onClick={() => addToCart({ id: product._id, name: product.name, price: product.price, quantity: 1, size: "M", image: product.images[0] })}
            className="w-10 h-10 bg-gray-900 text-white rounded-xl flex items-center justify-center hover:bg-pink-primary transition-colors shadow-lg"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
