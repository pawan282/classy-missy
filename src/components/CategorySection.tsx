import React from "react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Western Wear", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400" },
  { name: "Indian Wear", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=400" },
  { name: "Footwear", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=400" },
  { name: "Kids", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQS-MlJ1R8ApcEZLIfLIvAwfBSfmHxRnRc1l38m9BCR0tZ_bWb_Ugn3uF4W6PBwvNMGVPrLPfREh-EMM3WOXqCGt0kEWJW0G2XBK41GGlI" },
  { name: "Bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=400" },
  { name: "Jewelry", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=400" },
  { name: "Sneakers", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=400" },
  { name: "Watches", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=400" },
  { name: "Home", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=400" },
  { name: "Sunglasses", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400" },
];

export default function CategorySection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif font-bold text-gray-900">Shop by Category</h2>
          <div className="w-24 h-1 bg-gold-primary mx-auto rounded-full" />
          <p className="text-gray-500 max-w-2xl mx-auto">Explore our wide range of collections curated just for you.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/shop?category=${category.name}`}
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-gray-100"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-sm py-3 px-4 rounded-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm font-bold text-center text-gray-900">{category.name}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
