import Product from '../models/Product.js';
import cloudinary from '../config/cloudinary.js';

export const createProduct = async (req, res) => {
  try {
    const { name, price, mrp, savings } = req.body;
    const { path, filename } = req.file;

    const product = new Product({
      name,
      price,
      mrp,
      savings,
      image: {
        url: path,
        public_id: filename,
      },
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { name, price, mrp, savings } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (req.file) {
      const { path, filename } = req.file;
      await cloudinary.uploader.destroy(product.image.public_id);
      product.image = {
        url: path,
        public_id: filename,
      };
    }

    product.name = name || product.name;
    product.price = price || product.price;
    product.mrp = mrp || product.mrp;
    product.savings = savings || product.savings;

    await product.save();
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    await cloudinary.uploader.destroy(product.image.public_id);
    await Product.deleteOne({ _id: req.params.id });
    res.status(200).json({ message: "Product removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};