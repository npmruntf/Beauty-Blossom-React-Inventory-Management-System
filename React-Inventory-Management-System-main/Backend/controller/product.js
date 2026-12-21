const Product = require("../models/product");
const Purchase = require("../models/purchase");
const Sales = require("../models/sales");

const validateProduct = (body, requireStock = false) => {
  const sellingPrice = Number(body.sellingPrice ?? body.price);
  const stock = Number(body.stock ?? body.quantity);

  if (!body.brand?.trim() || !body.name?.trim() || !body.category?.trim()) {
    return "Brand, product name, and category are required.";
  }
  if (!Number.isFinite(sellingPrice) || sellingPrice < 0) {
    return "Selling price must be a positive number.";
  }
  if (requireStock && (!Number.isInteger(stock) || stock < 0)) {
    return "Stock quantity must be a positive whole number.";
  }
  return null;
};

// Add Post
const addProduct = async (req, res) => {
  try {
    const validationError = validateProduct(req.body, true);
    if (validationError) return res.status(400).json({ message: validationError });

    const product = await Product.create({
      userID: req.body.userId,
      brand: req.body.brand.trim(),
      name: req.body.name.trim(),
      sku: req.body.sku?.trim() || "",
      category: req.body.category.trim(),
      sellingPrice: Number(req.body.sellingPrice ?? req.body.price),
      stock: Number(req.body.stock ?? req.body.quantity ?? 0),
      imageUrl: req.body.imageUrl?.trim() || "",
      description: req.body.description?.trim() || "",
      manufacturer: req.body.manufacturer?.trim() || req.body.brand.trim(),
    });

    return res.status(201).json(product);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "A product with this SKU already exists." });
    }
    return res.status(400).json({ message: error.message });
  }
};

// Get All Products
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ userID: req.params.userId }).sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Delete Selected Product
const deleteSelectedProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.deleteOne({ _id: req.params.id });
    await Purchase.deleteMany({ ProductID: req.params.id });
    await Sales.deleteMany({ ProductID: req.params.id });
    return res.json({ deletedProduct });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Update Selected Product
const updateSelectedProduct = async (req, res) => {
  try {
    const validationError = validateProduct(req.body, false);
    if (validationError) return res.status(400).json({ message: validationError });

    const updatedProduct = await Product.findByIdAndUpdate(
      req.body.productID,
      {
        brand: req.body.brand.trim(),
        name: req.body.name.trim(),
        sku: req.body.sku?.trim() || "",
        category: req.body.category.trim(),
        sellingPrice: Number(req.body.sellingPrice ?? req.body.price),
        stock: req.body.stock !== undefined ? Number(req.body.stock) : undefined,
        imageUrl: req.body.imageUrl?.trim() || "",
        description: req.body.description?.trim() || "",
        manufacturer: req.body.manufacturer?.trim() || req.body.brand.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) return res.status(404).json({ message: "Product not found." });
    return res.json(updatedProduct);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "A product with this SKU already exists." });
    }
    return res.status(400).json({ message: error.message });
  }
};

// Search Products
const searchProduct = async (req, res) => {
  try {
    const searchTerm = (req.query.searchTerm || "").trim();
    const userId = req.query.userId;
    const query = {
      $or: [
        { name: { $regex: searchTerm, $options: "i" } },
        { brand: { $regex: searchTerm, $options: "i" } },
        { sku: { $regex: searchTerm, $options: "i" } },
        { category: { $regex: searchTerm, $options: "i" } },
      ],
    };
    if (userId) query.userID = userId;

    const products = await Product.find(query).sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  deleteSelectedProduct,
  updateSelectedProduct,
  searchProduct,
};
