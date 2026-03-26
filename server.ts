import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./server/routes/auth.ts";
import productRoutes from "./server/routes/products.ts";
import orderRoutes from "./server/routes/orders.ts";

import { Product } from "./server/models/Product.ts";

dotenv.config();

async function seedProducts() {
  const count = await Product.countDocuments();
  if (count === 0) {
    const mockProducts = [
      { name: "Oversized Cotton T-Shirt", price: 1299, category: "Western Wear", description: "Premium cotton oversized tee for ultimate comfort.", images: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=400"], sizes: ["S", "M", "L", "XL"], stock: 50, isTrending: true },
      { name: "Floral Summer Dress", price: 2499, category: "Western Wear", description: "Elegant floral print dress for summer outings.", images: ["https://images.unsplash.com/photo-1572804013307-f9a8a97ee13b?auto=format&fit=crop&q=80&w=400"], sizes: ["XS", "S", "M", "L"], stock: 30, isNewArrival: true },
      { name: "Handcrafted Jhumkas", price: 899, category: "Jewelry", description: "Traditional handcrafted silver-plated jhumkas.", images: ["https://images.unsplash.com/photo-1535633302704-b029239597dd?auto=format&fit=crop&q=80&w=400"], sizes: ["One Size"], stock: 100, isTrending: true },
      { name: "Baggy High-Waist Jeans", price: 1899, category: "Western Wear", description: "Trendy baggy jeans with a high-waist fit.", images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=400"], sizes: ["28", "30", "32", "34"], stock: 40 },
      { name: "Cotton Chikankari Kurta", price: 3299, category: "Indian Wear", description: "Beautiful hand-embroidered Lucknowi Chikankari kurta.", images: ["https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=400"], sizes: ["S", "M", "L", "XL", "XXL"], stock: 25, isTrending: true },
      { name: "Block Heel Sandals", price: 1599, category: "Footwear", description: "Comfortable block heels for all-day wear.", images: ["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=400"], sizes: ["36", "37", "38", "39", "40"], stock: 35 },
      { name: "Leather Shoulder Bag", price: 2999, category: "Bags", description: "Genuine leather shoulder bag with gold-tone hardware.", images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=400"], sizes: ["One Size"], stock: 20 },
      { name: "Retro Sunglasses", price: 799, category: "Sunglasses", description: "Vintage-inspired cat-eye sunglasses.", images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400"], sizes: ["One Size"], stock: 60 },
    ];
    await Product.insertMany(mockProducts);
    console.log("Database seeded with initial products");
  }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // MongoDB Connection
  const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/classy-missy";
  mongoose.connect(MONGODB_URI)
    .then(async () => {
      console.log("Connected to MongoDB");
      await seedProducts();
    })
    .catch((err) => console.error("MongoDB connection error:", err));

  // API Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/products", productRoutes);
  app.use("/api/orders", orderRoutes);

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
