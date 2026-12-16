const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Hello! My Express Server is Running.");
});

// Users API
app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Abebe" },
    { id: 2, name: "Kebede" },
  ]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
