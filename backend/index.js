const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const Razorpay = require("razorpay");
const multer = require("multer");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

/* ===== MODELS ===== */
const Product = require("./models/Product");
const User = require("./models/User");
const Order = require("./models/Order");

/* ===== DB ===== */
mongoose.connect("mongodb://127.0.0.1:27017/eco-products")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ===== AUTH ===== */

// Signup
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed });

    await user.save();
    res.json({ message: "Signup successful" });

  } catch {
    res.status(500).json({ message: "Error in signup" });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    res.json({ message: "Login successful", user: user.name });

  } catch {
    res.status(500).json({ message: "Error in login" });
  }
});

/* ===== PRODUCTS ===== */
app.get("/products", async (req, res) => {
  const data = await Product.find();
  res.json(data);
});

/* ===== SAVE ORDER ===== */
app.post("/order", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json({ message: "Order saved successfully" });
  } catch {
    res.status(500).json({ message: "Error saving order" });
  }
});

/* ===== RAZORPAY ===== */
const razorpay = new Razorpay({
  key_id: "YOUR_KEY_ID",
  key_secret: "YOUR_SECRET"
});

app.post("/create-order", async (req, res) => {
  try {
    const options = {
      amount: req.body.amount * 100,
      currency: "INR",
      receipt: "eco_order"
    };

    const order = await razorpay.orders.create(options);
    res.json(order);

  } catch {
    res.status(500).json({ message: "Payment error" });
  }
});

/* ===== IMAGE UPLOAD ===== */

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

// 🔥 FIXED RESPONSE
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({
    image: `uploads/${req.file.filename}`   // ✅ FIX
  });
});

// serve images
app.use("/uploads", express.static("uploads"));

/* ===== START ===== */
// app.listen(5000, () => console.log("Server running on 5000"));
// app.listen(5000, () => {
//   console.log("Server running at 👉 http://localhost:5000");
// });
// const open = require("open");

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
  
});