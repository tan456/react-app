
const express = require("express");

const app = express();

// Middleware to read JSON request body
app.use(express.json());

// Temporary users array
let users = [];

// GET: Check server
app.get("/", (req, res) => {
  res.send("My API server is running!");
});

// GET: Fetch all users
app.get("/api/users", (req, res) => {
  res.json(users);
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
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
