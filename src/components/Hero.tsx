import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-[85vh] overflow-hidden bg-pink-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-10 z-10"
          >
            {/* Badge */}
            <div className="inline-block px-6 py-2 bg-white rounded-full border border-pink-primary/20">
              <span className="text-pink-primary font-bold text-sm tracking-widest">
                Summer Collection 2026
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-6xl sm:text-8xl lg:text-8xl xl:text-8xl font-serif font-extrabold leading-[1.05] tracking-tight text-gray-900">
              Elegance in <br />
              <span className="text-gold-primary block mt-3">
                Every Stitch
              </span>
            </h1>

            {/* Paragraph */}
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-500 max-w-xl leading-relaxed">
              Discover the perfect blend of tradition and modern fashion. Flat{" "}
              <span className="text-pink-primary font-bold text-2xl">
                40% OFF
              </span>{" "}
              on all new arrivals.
            </p>

            {/* Buttons */}
            <div className="flex items-center space-x-6">
              <Link
                to="/shop"
                className="px-10 py-5 bg-pink-primary text-white rounded-2xl text-lg font-bold flex items-center space-x-2 hover:scale-105 transition-all shadow-xl"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/about"
                className="text-lg font-bold border-b-2 border-gold-primary pb-1 hover:text-gold-primary transition-colors"
              >
                Our Story
              </Link>
            </div>
          </motion.div>

          {/* RIGHT SIDE IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img
              src="/images/shop.jpg"
              alt="Shop"
              className="w-full max-w-lg h-[520px] object-cover rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}