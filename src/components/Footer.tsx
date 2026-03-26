import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-serif font-bold">
                <span className="text-pink-primary">Classy</span>{" "}
                <span className="text-gold-primary">Missy</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Elegant, modern, and fashion-focused clothing for the modern woman. Located in the heart of Patna, we bring you the latest trends with a touch of luxury.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white shadow-sm rounded-full flex items-center justify-center text-gray-400 hover:text-pink-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white shadow-sm rounded-full flex items-center justify-center text-gray-400 hover:text-pink-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-500 hover:text-pink-primary text-sm transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-500 hover:text-pink-primary text-sm transition-colors">Contact Us</Link></li>
              <li><Link to="/shop" className="text-gray-500 hover:text-pink-primary text-sm transition-colors">Shop All</Link></li>
              <li><Link to="/policy/return" className="text-gray-500 hover:text-pink-primary text-sm transition-colors">Return Policy</Link></li>
              <li><Link to="/policy/shipping" className="text-gray-500 hover:text-pink-primary text-sm transition-colors">Shipping Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Store Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-primary shrink-0" />
                <span className="text-gray-500 text-sm">Kesari Nagar, Mahesh Nagar Road No. 4, Patna, Bihar</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold-primary shrink-0" />
                <span className="text-gray-500 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold-primary shrink-0" />
                <span className="text-gray-500 text-sm">contact@classymissy.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Subscribe to get special offers and once-in-a-lifetime deals.</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
              />
              <button className="w-full bg-pink-primary text-white py-3 rounded-xl text-sm font-bold hover:bg-pink-primary/90 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Classy Missy. All rights reserved. Owned by Shweta Bharti.
          </p>
          <div className="flex space-x-6">
            <span className="text-gray-400 text-xs hover:text-gray-600 cursor-pointer">Privacy Policy</span>
            <span className="text-gray-400 text-xs hover:text-gray-600 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
