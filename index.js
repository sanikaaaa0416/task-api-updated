require("dotenv").config(); // 👈 ADD THIS AT THE VERY TOP!
const express = require("express");
const cors = require('cors');
const mongoose = require("mongoose");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

// ... (rest of your code stays exactly the same)

// 1. Import your Route files
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes"); 

const app = express();

// Middlewares
app.use(express.json()); 
app.use(morgan("dev"));  
app.use(cookieParser()); // 👈 2. Use cookie-parser BEFORE your API routes!

// 🔒 3. Update CORS configuration to allow cookie sharing
app.use(cors({
  origin: "http://localhost:5173", // 🛸 Put your exact frontend URL here (usually 5173 for Vite)
  credentials: true // 👈 Allows the browser to pass the secure cookie badge back and forth!
}));

// 2. Setup your API Routes
app.use("/api/auth", authRoutes); 
app.use("/api/tasks", taskRoutes); 

// Connect to your local MongoDB database
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Locally"))
  .catch((err) => console.error("❌ DB Connection Error:", err));

app.get("/", (req, res) => {
  res.send("Task API Running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});