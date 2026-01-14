const express = require("express");
const connectDB = require("./config/mongodb");
const todoRouter = require("./routes/todoRoute");
const authRouter = require("./routes/authRoute");
require("dotenv").config();

const app = express();

// Body parsing
app.use(express.json());

// Connect database
connectDB();

// Test route
app.get("/", (req, res) => {
  res.json("Hello from pooja");
});

// Route
app.use("/api/todo", todoRouter);
app.use("/api/auth", authRouter);

// Server
app.listen(3000, () => {
  console.log(`Server is running at Port :3000 `);
});
