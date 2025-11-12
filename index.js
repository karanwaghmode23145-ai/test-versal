// index.js
const express = require('express');
const app = express();
const PORT = 4000;

// Middleware to parse JSON body
app.use(express.json());

// Temporary in-memory product store (default data)
let products = [
  {
    id: 1,
    name: "T-shirt",
    price: 499,
    description: "Comfortable cotton T-shirt in black color"
  },
  {
    id: 2,
    name: "Jeans",
    price: 999,
    description: "Slim fit denim jeans"
  },
  {
    id: 3,
    name: "Sneakers",
    price: 1999,
    description: "White unisex sneakers, lightweight and stylish"
  }
];

// Home route
app.get('/home', (req, res) => {
  res.status(200).json('Welcome, your app is working well');
});

// Get all products
app.get('/products', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'All products fetched successfully',
    data: products,
  });
});

// Add a new product
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;

  if (!name || !price) {
    return res.status(400).json({
      success: false,
      message: 'Name and price are required',
    });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    description: description || 'No description provided',
  };

  products.push(newProduct);

  res.status(201).json({
    success: true,
    message: 'Product added successfully',
    data: newProduct,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

// Export the Express API
module.exports = app;
