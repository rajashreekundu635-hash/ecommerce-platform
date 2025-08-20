
import dotenv from 'dotenv';
dotenv.config();                         

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import productRoutes from './routes/productRoutes.js';
const app = express();


app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);

console.log('MONGO_URI loaded?', !!process.env.MONGO_URI);

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
     console.log(`Server running at http://localhost:${PORT}`);

    });
  } catch (err) {
    console.error(' MongoDB Connection Failed:', err.message);
    process.exit(1);
  }
}

app.get('/', (_req, res) => res.send('API is running...'));

start();
