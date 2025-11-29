require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRouter = require("./routes/auth");
const itemsRouter = require("./routes/items");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", authRouter);
app.use("/api", itemsRouter);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "COMP229 Assignment 4 JWT Demo API",
    routes: {
      login: "POST /api/login",
      protectedGet: "GET /api/items",
      protectedDelete: "DELETE /api/items/:id"
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
