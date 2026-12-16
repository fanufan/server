const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Express app is running.");
});

// Users API
app.get("/users", (req, res) => {
  res.json([
    { id: 100, name: "Almaz" },
    { id: 200, name: "John" },
  ]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
