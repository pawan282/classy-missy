"use client";
import React from "react";

const categories = [
  {
    title: "Western Wear",
    items: [
      {
        name: "Floral Dress",
        price: 799,
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2",
      },
      {
        name: "Denim Dress",
        price: 999,
        image: "https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f",
      },
      {
        name: "Crop Top",
        price: 499,
        image: "https://images.unsplash.com/photo-1520975922324-5f5c89f9d7f5",
      },
      {
        name: "Jeans",
        price: 1199,
        image: "https://images.unsplash.com/photo-1583006078640-3c7c49c43d34",
      },
    ],
  },
  {
    title: "Indian Wear",
    items: [
      {
        name: "Kurti",
        price: 1299,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
      },
      {
        name: "Saree",
        price: 2499,
        image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6",
      },
      {
        name: "Suit Set",
        price: 1999,
        image: "https://images.unsplash.com/photo-1593032465171-8c0c3a7d3f39",
      },
    ],
  },
  {
    title: "Footwear",
    items: [
      {
        name: "Heels",
        price: 899,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      },
      {
        name: "Flats",
        price: 699,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
      },
      {
        name: "Sandals",
        price: 799,
        image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de",
      },
    ],
  },
  {
    title: "Bags",
    items: [
      {
        name: "Handbag",
        price: 1199,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
      },
      {
        name: "Sling Bag",
        price: 799,
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e",
      },
      {
        name: "Clutch",
        price: 599,
        image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6",
      },
    ],
  },
  {
    title: "Jewelry",
    items: [
      {
        name: "Necklace",
        price: 499,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
      },
      {
        name: "Earrings",
        price: 299,
        image: "https://images.unsplash.com/photo-1585128792020-803d29415281",
      },
    ],
  },
  {
    title: "Sneakers",
    items: [
      {
        name: "White Sneakers",
        price: 1299,
        image: "https://images.unsplash.com/photo-1528701800489-20be3c1c8f3e",
      },
      {
        name: "Sport Shoes",
        price: 1499,
        image: "https://images.unsplash.com/photo-1519741497674-611481863552",
      },
    ],
  },
  {
    title: "Watches",
    items: [
      {
        name: "Analog Watch",
        price: 999,
        image: "https://images.unsplash.com/photo-1519741497674-611481863552",
      },
      {
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
      },
    ],
  },
  {
    title: "Sunglasses",
    items: [
      {
        name: "Round Glasses",
        price: 499,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
      },
      {
        name: "Cat Eye",
        price: 699,
        image: "https://images.unsplash.com/photo-1508296695146-257a814070b4",
      },
    ],
  },
];

export default function WomenPage() {
  return (
    <div className="bg-white px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-10">
        Women Collection
      </h1>

      {categories.map((category, index) => (
        <div key={index} className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">
            {category.title}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {category.items.map((item, i) => (
              <div
                key={i}
                className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition duration-300"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-60 w-full object-cover"
                />

                <div className="p-4">
                  <h3 className="text-lg font-medium">{item.name}</h3>

                  <p className="text-pink-600 font-bold mt-1">
                    ₹{item.price}
                  </p>

                  <button className="mt-3 w-full bg-black text-white py-2 rounded hover:bg-pink-600 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}