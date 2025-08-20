
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/productModel.js";

dotenv.config();

async function insertData() {
  await mongoose.connect(process.env.MONGO_URI);

  const sampleProducts = [
   { id: 1, name: "Red Saree", price: "₹999", image: "/pic 7.jpg", rating: 4.5, category: "traditional" },
  { id: 2, name: "Kurta Set", price: "₹799", image: "/pic 8.jpg", rating: 4, category: "traditional" },
  { id: 3, name: "Dhoti Panjabi", price: "₹899", image: "/pic 9.jpg", rating: 3.5, category: "traditional" },
  { id: 4, name: "Lehenga Choli", price: "₹2499", image: "/pic 12.jpg", rating: 5, category: "traditional" },
  { id: 5, name: "Casual T-Shirt", price: "₹499", image: "/pic 13.jpg", rating: 4, category: "casual" },
  { id: 6, name: "Formal Shirt", price: "₹699", image: "/pic 14.jpg", rating: 4.5, category: "formal" },
  { id: 7, name: "Saree", price: "₹399", image: "/pic 15.jpg", rating: 4, category: "traditional" },
  { id: 8, name: "Long Gown", price: "₹399", image: "/pic 16.jpg", rating: 4.5, category: "western" },
  { id: 9, name: "Evening Dress", price: "₹1299", image: "/pic 17.jpg", rating: 4.5, category: "western" },
  { id: 10, name: "Western Dress", price: "₹359", image: "/pic 18.jpg", rating: 4.5, category: "western" },
  { id: 11, name: "Formal Blue Shirt", price: "₹400", image: "/pic 19.jpg", rating: 4, category: "formal" },
  { id: 12, name: "Casual T-Shirt", price: "₹699", image: "/pic 20.jpg", rating: 4.5, category: "casual" },
  { id: 13, name: "Casual T-Shirt ", price: "₹300", image: "/pic 21.jpg", rating: 4.5, category: "casual" },
  { id: 14, name: "Formal Shirt", price: "₹899", image: "/pic 22.jpg", rating: 4.5, category: "formal" },
  { id: 15, name: "Evening Dress", price: "₹700", image: "/pic 23.jpg", rating: 4, category: "western" },
  ];

  await Product.insertMany(sampleProducts);
  console.log("✅ Sample products inserted");
  process.exit();
}

insertData();
