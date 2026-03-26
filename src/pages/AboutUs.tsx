import React from "react";
import { ShoppingBag, Heart, Star, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden bg-pink-light">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920"
            alt="Store Interior"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col items-center justify-center text-center space-y-6">
          <h1 className="text-6xl lg:text-8xl font-serif font-bold text-gray-900">Our Story</h1>
          <div className="w-32 h-1.5 bg-gold-primary rounded-full" />
          <p className="text-gray-500 text-xl max-w-2xl leading-relaxed">
            Discover the passion and elegance behind Classy Missy, Patna's premier fashion destination.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 bg-pink-light rounded-full border border-pink-primary/20">
                <span className="text-pink-primary font-bold text-xs uppercase tracking-widest">Since 2020</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 leading-tight">
                Crafting Elegance for the <br />
                <span className="text-gold-primary">Modern Woman</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Founded by Shweta Bharti, Classy Missy began with a simple vision: to bring high-quality, elegant, and modern fashion to the vibrant city of Patna. What started as a small boutique in Kesari Nagar has now grown into a beloved destination for women who value style and sophistication.
              </p>
              <p className="text-gray-500 text-lg leading-relaxed">
                Our collection is a curated blend of timeless Indian heritage and contemporary western trends. Every piece in our store is handpicked to ensure it meets our high standards of quality, comfort, and elegance.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div className="space-y-2">
                  <p className="text-4xl font-serif font-bold text-pink-primary">5000+</p>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Happy Customers</p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-serif font-bold text-gold-primary">1000+</p>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Unique Designs</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-gold-light rounded-full blur-3xl opacity-50" />
              <div className="relative z-10 rounded-[60px] overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
                  alt="Shweta Bharti"
                  className="w-full h-[600px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[40px] shadow-xl z-20 border border-gray-100">
                <p className="text-xl font-serif font-bold text-gray-900">Shweta Bharti</p>
                <p className="text-xs text-pink-primary font-bold uppercase tracking-widest">Founder & Owner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-serif font-bold text-gray-900">Our Core Values</h2>
            <div className="w-24 h-1 bg-gold-primary mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Quality First", desc: "We never compromise on fabric and craftsmanship. Every stitch matters.", icon: Star },
              { title: "Customer Obsession", desc: "Your satisfaction is our top priority. We're here to make you look and feel beautiful.", icon: Heart },
              { title: "Modern Tradition", desc: "We celebrate our roots while embracing the future of global fashion.", icon: ShoppingBag },
            ].map((value, i) => (
              <div key={i} className="bg-white p-12 rounded-[50px] shadow-xl shadow-pink-primary/5 text-center space-y-6 hover:-translate-y-2 transition-transform">
                <div className="w-16 h-16 bg-pink-light rounded-2xl flex items-center justify-center mx-auto">
                  <value.icon className="w-8 h-8 text-pink-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
