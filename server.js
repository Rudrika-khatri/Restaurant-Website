const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// File to store orders
const ORDER_FILE = "orders.json";

// Create file if not exists
if (!fs.existsSync(ORDER_FILE)) {
  fs.writeFileSync(ORDER_FILE, JSON.stringify([]));
}

// Helper function (safe read)
function readOrders() {
  try {
    const data = fs.readFileSync(ORDER_FILE, "utf-8");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    return [];
  }
}

// Helper function (write)
function saveOrders(data) {
  fs.writeFileSync(ORDER_FILE, JSON.stringify(data, null, 2));
}

// =============================
// 📌 API 1: Place Order (CART)
// =============================
app.post("/order", (req, res) => {
  const { name, items } = req.body;

  if (!name || !items || items.length === 0) {
    return res.status(400).json({ message: "Missing order data" });
  }

  const orders = readOrders();

  // calculate total
  let total = 0;
  items.forEach(i => {
    total += i.price * i.quantity;
  });

  const newOrder = {
    name,
    items,
    total,
    date: new Date()
  };

  orders.push(newOrder);
  saveOrders(orders);

  res.json({ message: "Order placed successfully!" });
});

// =============================
// 📌 API 2: Contact Form
// =============================
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log("📩 New Message:");
  console.log(name, email, message);

  res.json({ message: "Message received successfully!" });
});

// =============================
// 📌 API 3: Get All Orders
// =============================
app.get("/orders", (req, res) => {
  const orders = readOrders();
  res.json(orders);
});

// =============================
// 📌 API 4: Home Route (Fix Cannot GET /)
// =============================
app.get("/", (req, res) => {
  res.send("🚀 Kiri Da Dhaba Backend Running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});