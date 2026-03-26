import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingBag, Heart, Star, Truck, ShieldCheck, RotateCcw, ChevronRight, ChevronLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    // Mock data for now
    const mockProduct = {
      _id: id,
      name: "Floral Summer Silk Dress",
      price: 2499,
      category: "Western Wear",
      description: "Experience the ultimate comfort and style with our Floral Summer Silk Dress. Crafted from premium silk blend fabric, this dress features a vibrant floral print, elegant V-neckline, and a flattering A-line silhouette. Perfect for brunch dates, summer parties, or casual outings.",
      images: [
        "https://images.unsplash.com/photo-1572804013307-f9a8a97ee13b?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=800",
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      stock: 15,
    };
    setProduct(mockProduct);
  }, [id]);

  if (!product) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-6">
            <div className="relative rounded-[40px] overflow-hidden aspect-[3/4] bg-gray-50 border border-gray-100">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-y-0 left-4 flex items-center">
                <button 
                  onClick={() => setActiveImage(prev => (prev > 0 ? prev - 1 : product.images.length - 1))}
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              </div>
              <div className="absolute inset-y-0 right-4 flex items-center">
                <button 
                  onClick={() => setActiveImage(prev => (prev < product.images.length - 1 ? prev + 1 : 0))}
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {product.images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? "border-pink-primary shadow-lg" : "border-transparent opacity-60"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-pink-light text-pink-primary text-[10px] font-bold uppercase tracking-widest rounded-full">
                  {product.category}
                </span>
                <div className="flex items-center space-x-1 bg-gold-light px-2 py-1 rounded-lg">
                  <Star className="w-3 h-3 text-gold-primary fill-gold-primary" />
                  <span className="text-xs font-bold text-gold-primary">4.8 (120 Reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 leading-tight">{product.name}</h1>
              <p className="text-3xl font-serif font-bold text-pink-primary">₹{product.price}</p>
            </div>

            <p className="text-gray-500 leading-relaxed text-lg">{product.description}</p>

            {/* Size Selection */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Select Size</h4>
                <button className="text-xs text-pink-primary font-bold underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-sm font-bold transition-all ${
                      selectedSize === size
                        ? "bg-pink-primary text-white shadow-xl shadow-pink-primary/20 scale-110"
                        : "bg-gray-50 text-gray-500 hover:bg-pink-light"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-6">
              <div className="flex items-center space-x-6">
                <div className="flex items-center bg-gray-50 rounded-2xl p-1 border border-gray-100">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-xl flex items-center justify-center hover:bg-white transition-colors text-xl"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-xl flex items-center justify-center hover:bg-white transition-colors text-xl"
                  >
                    +
                  </button>
                </div>
                <button className="p-4 bg-white border border-gray-100 rounded-2xl hover:bg-pink-light transition-colors shadow-sm">
                  <Heart className="w-6 h-6 text-gray-400 hover:text-pink-primary transition-colors" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => addToCart({ id: product._id, name: product.name, price: product.price, quantity, size: selectedSize, image: product.images[0] })}
                  className="flex-grow bg-pink-primary text-white py-5 rounded-[24px] font-bold flex items-center justify-center space-x-3 hover:bg-pink-primary/90 transition-all shadow-xl shadow-pink-primary/20"
                >
                  <ShoppingBag className="w-6 h-6" />
                  <span>Add to Cart</span>
                </button>
                <button className="flex-grow bg-gold-primary text-white py-5 rounded-[24px] font-bold hover:bg-gold-primary/90 transition-all shadow-xl shadow-gold-primary/20">
                  Buy Now
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-pink-light rounded-xl flex items-center justify-center">
                  <Truck className="w-5 h-5 text-pink-primary" />
                </div>
                <div className="text-xs">
                  <p className="font-bold">Free Shipping</p>
                  <p className="text-gray-400">On orders over ₹999</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gold-light rounded-xl flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-gold-primary" />
                </div>
                <div className="text-xs">
                  <p className="font-bold">Secure Payment</p>
                  <p className="text-gray-400">100% Secure checkout</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <RotateCcw className="w-5 h-5 text-gray-500" />
                </div>
                <div className="text-xs">
                  <p className="font-bold">Easy Returns</p>
                  <p className="text-gray-400">7-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
