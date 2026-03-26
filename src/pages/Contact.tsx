import React from "react";
import { MapPin, Phone, Mail, Instagram, Facebook, Send, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-pink-light py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-gray-900">Get in Touch</h1>
          <div className="w-24 h-1.5 bg-gold-primary mx-auto rounded-full" />
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Have a question or want to visit our store? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div className="space-y-12">
              <div className="space-y-8">
                <h2 className="text-4xl font-serif font-bold text-gray-900">Contact Information</h2>
                <p className="text-gray-500 text-lg">Visit us at our boutique in Patna or reach out through any of these channels.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-[40px] space-y-4 border border-gray-100">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <MapPin className="w-6 h-6 text-pink-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Store Address</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">Kesari Nagar, Mahesh Nagar Road No. 4, Patna, Bihar 800024</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-[40px] space-y-4 border border-gray-100">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <Phone className="w-6 h-6 text-gold-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Phone Number</h4>
                    <p className="text-sm text-gray-500">+91 98765 43210</p>
                    <p className="text-sm text-gray-500">+91 91234 56789</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-[40px] space-y-4 border border-gray-100">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <Mail className="w-6 h-6 text-pink-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Email Address</h4>
                    <p className="text-sm text-gray-500">contact@classymissy.com</p>
                    <p className="text-sm text-gray-500">support@classymissy.com</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-[40px] space-y-4 border border-gray-100">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <Clock className="w-6 h-6 text-gold-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Working Hours</h4>
                    <p className="text-sm text-gray-500">Mon - Sat: 10:00 AM - 9:00 PM</p>
                    <p className="text-sm text-gray-500">Sunday: 11:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 space-y-6">
                <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="#" className="w-14 h-14 bg-pink-light rounded-2xl flex items-center justify-center text-pink-primary hover:bg-pink-primary hover:text-white transition-all shadow-lg shadow-pink-primary/5">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-14 h-14 bg-gold-light rounded-2xl flex items-center justify-center text-gold-primary hover:bg-gold-primary hover:text-white transition-all shadow-lg shadow-gold-primary/5">
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-12 lg:p-16 rounded-[60px] shadow-2xl shadow-pink-primary/5 border border-gray-100 space-y-10">
              <div className="space-y-4">
                <h3 className="text-3xl font-serif font-bold text-gray-900">Send a Message</h3>
                <p className="text-gray-500">We'll get back to you within 24 hours.</p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">First Name</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none"
                    placeholder="name@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-pink-primary/20 outline-none resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-pink-primary text-white py-5 rounded-[24px] font-bold flex items-center justify-center space-x-3 hover:bg-pink-primary/90 transition-all shadow-xl shadow-pink-primary/20"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-gray-100 grayscale hover:grayscale-0 transition-all duration-1000">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.568463428514!2d85.1014163150189!3d25.61917698370124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed583610d77497%3A0x2170ad9148d5397!2sMahesh%20Nagar%20Rd%20No%204%2C%20Patna%2C%20Bihar%20800024!5e0!3m2!1sen!2sin!4v1647500000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
}
