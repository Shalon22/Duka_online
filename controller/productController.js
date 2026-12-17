import database from "../Db/db.js";

const products = database.products;

// Get all products
export const getAllProducts = (req, res) => {
  return res.json(products);
};

// Get one product by ID
export const getOneProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  return res.json(product);
};

// Filter products by category
export const filterProductsByCategory = (req, res) => {
  const { category } = req.query;
  const filteredProducts = products.filter((p) => p.category === category);

  if (filteredProducts.length === 0) {
    return res.status(404).json({ error: "No products in this category" });
  }

  return res.json(filteredProducts);
};

// Add a product
export const addProduct = (req, res) => {
  const { product_name, price, category } = req.body;

  if (!product_name || price == null || !category) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const nextId =
    products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;

  const newProduct = {
    id: nextId,
    product_name,
    price,
    category,
  };

  products.push(newProduct);
  return res.status(201).json(products);
};

// Update a product
export const updateProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { product_name, price, category } = req.body;
  if (product_name !== undefined) product.product_name = product_name;
  if (price !== undefined) product.price = price;
  if (category !== undefined) product.category = category;

  return res.json(products);
};

// Delete a product
export const deleteProduct = (req, res) => {
  const id = Number(req.params.id);
  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const [deleted] = products.splice(productIndex, 1);

  return res.json({
    message: "Product deleted successfully",
    product: deleted,
  });
};