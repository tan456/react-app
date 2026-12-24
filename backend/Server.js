
const express = require("express");

const cors = require("cors");

const app = express();

app.use(cors());

// Middleware to read JSON request body
app.use(express.json());

// Temporary users array
let users = [];

// Temporary cart array
let cart = [];

// GET: Check server
app.get("/", (req, res) => {
  res.send("My API server is running!");
});

// GET: Fetch all users
app.get("/api/users", (req, res) => {
  res.json(users);
});



app.post("/api/users", (req, res) => {
  
  const newUser = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email
  };
  
  users.push(newUser);
  
  res.status(201).json({
    message: "User created successfully!",
    user: newUser
  });
  
});


// PUT: Update an existing user
app.put("/api/users/:id", (req, res) => {
  
  const userId = Number(req.params.id);
  
  const user = users.find((user) => user.id === userId);
  
  if (!user) {
    return res.status(404).json({
      message: "User not found!"
    });
  }
  
  user.name = req.body.name;
  user.email = req.body.email;
  
  res.json({
    message: "User updated successfully!",
    user: user
  });
  
});


// DELETE: Remove an existing user
app.delete("/api/users/:id", (req, res) => {
  
  const userId = Number(req.params.id);
  
  const userExists = users.find(
    (user) => user.id === userId
  );
  
  if (!userExists) {
    return res.status(404).json({
      message: "User not found!"
    });
  }
  
  users = users.filter(
    (user) => user.id !== userId
  );
  
  res.json({
    message: "User deleted successfully!"
  });
  
});


// GET: Fetch all cart products
app.get("/api/cart", (req, res) => {
  res.json(cart);
});


// POST: Add product to cart
app.post("/api/cart", (req, res) => {

console.log("Existing cart:", cart);
console.log("Incoming product ID:", req.body.id, typeof req.body.id);

  const existingProduct = cart.find(
    (item) => item.id === req.body.id
  );

  if (existingProduct) {

    existingProduct.quantity++;

    return res.json({
      message: "Product quantity updated!",
      product: existingProduct
    });

  }

  const newProduct = {
    id: req.body.id,
    title: req.body.title,
    price: req.body.price,
    image: req.body.image,
    quantity: 1
  };

  cart.push(newProduct);

  res.status(201).json({
    message: "Product added to cart successfully!",
    product: newProduct
  });

});


// PUT: Update cart product quantity
app.put("/api/cart/:id", (req, res) => {

  const productId = Number(req.params.id);

  const product = cart.find(
    (item) => item.id === productId
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found in cart!"
    });
  }

  product.quantity = req.body.quantity;

  res.json({
    message: "Product quantity updated successfully!",
    product: product
  });

});


// DELETE: Remove product from cart
app.delete("/api/cart/:id", (req, res) => {

  const productId = Number(req.params.id);

  const productExists = cart.find(
    (item) => item.id === productId
  );

  if (!productExists) {
    return res.status(404).json({
      message: "Product not found in cart!"
    });
  }

  cart = cart.filter(
    (item) => item.id !== productId
  );

  res.json({
    message: "Product removed from cart successfully!"
  });

});


app.listen(5000, () => {
  console.log("Server is running on port 5000");
});