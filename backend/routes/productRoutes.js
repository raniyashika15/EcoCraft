import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { category, minPrice, maxPrice, page, search } = req.query;

  const filter = {};

  if (category) filter.category = category;
  if (minPrice && maxPrice) filter.price = { $gte: minPrice, $lte: maxPrice };
  if (search) filter.name = { $regex: search, $options: "i" };

  const limit = 20;
  const skip = (page - 1) * limit;

  const products = await Product.find(filter).skip(skip).limit(limit);
  const total = await Product.countDocuments(filter);

  res.json({ products, total });
});

export default router;
