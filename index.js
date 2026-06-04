const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan"); // Logger middleware
const taskRoutes = require("./routes/taskRoutes"); // Import our route file

const app = express();

// Middlewares
app.use(express.json()); // Allows parsing JSON bodies in requests
app.use(morgan("dev")); // Logs clean request details directly to the terminal

// Connect to your local MongoDB database
mongoose.connect("mongodb://127.0.0.1:27017/task_database")
  .then(() => console.log("MongoDB Connected Successfully! 🎉"))
  .catch((err) => console.error("MongoDB Connection Error ❌:", err));

// Mount your task routes (All task endpoints will start with /api/tasks)
app.use("/api/tasks", taskRoutes);

// Base route fallback
app.get("/", (req, res) => {
  res.send("Task API Running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});