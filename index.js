import express from 'express';
import chalk from 'chalk';
import database from './Db/db.js';
import pool from './Db/db.js';
import dotenv from 'dotenv'
dotenv.config()

import userRoutes from './Routes/user.routes.js';

/*import productRoutes from './Routes/product.routes.js';

import categoryRoutes from './Routes/category.routes.js';
import orderRoutes from './Routes/orders.routes.js'*/
const PORT = process.env.PORT
const app = express();
const products = database.products;

// Middleware
app.use(express.json());

app.use('/users', userRoutes);

// Optional modular routers (uncomment if active)
/*app.use('/products', productRoutes);

// app.use('/categories', categoryRoutes);
//app.use('/orders', orderRoutes)*/

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const startServer = async () => {

  try {
    
    await pool.query("SELECT NOW()");
    console.log(chalk.green("Postgres connected successfully!"))
    app.listen(3001, () => {
      
      console.log(chalk.green('server is running on http://localhost:3001'));
    });
    
 } catch (error) {
    console.log(chalk.red(`database connection failed with error: ${error.message}`))
   process.exit(1)

  }

}
startServer() 

// Ensure JSON body parsing is enabled so req.body is defined
app.use(express.json());

// Get all products
app.get('/all', (req, res) => {
  res.json(products);
});

// Filter products by category query (?category=...)
app.get('/products', (req, res) => {
  const { category } = req.query;
  if (!category) {
    return res.json(products);
  }
  const filteredProducts = products.filter((p) => p.category === category);

  if (filteredProducts.length === 0) {
    return res.status(404).json({ error: 'No products in this category' });
  }
  res.json(filteredProducts);
});

// Get single product by ID
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// Add a product (POST /products/add)
app.post('/products/add', (req, res) => {
  const { product_name, price, category } = req.body;

  if (!product_name || price == null || !category) {
    return res.status(400).json({ error: 'All fields are required' });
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
  res.status(201).json(newProduct);
});

// Update product by ID
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const { product_name, price, category } = req.body;
  if (product_name !== undefined) product.product_name = product_name;
  if (price !== undefined) product.price = price;
  if (category !== undefined) product.category = category;

  res.json(product);
});

// Delete product by ID
app.delete('/delete/:id', (req, res) => {
  const id = Number(req.params.id);
  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const [deletedProduct] = products.splice(productIndex, 1);
  res.json({
    message: 'Product deleted successfully',
    product: deletedProduct,
  });
});