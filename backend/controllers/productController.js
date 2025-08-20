import Product from "../models/productModel.js";

export const getProducts = async (_req, res) => {
  try {
    const items = await Product.find().sort("-createdAt");
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price, description, image, category } = req.body;
    const p = await Product.create({ name, price, description, image, category });
    res.status(201).json(p);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
