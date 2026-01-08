import express from "express";
import cors from "cors";
import { createOrder, pay, sendEmail, logAnalytics } from "./db.js";
import { authMiddleware } from "./middleware/auth.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);
app.use(express.json());

// Mock Product Data (Database simulation)
const PRODUCTS = [
  {
    id: 1,
    name: "Nike Air Max",
    price: 129.9,
    image: "/product1.png",
    description: "Premium comfort with Air Max technology. Perfect for daily wear.",
    category: "Footwear"
  },
  {
    id: 2,
    name: "Adidas Superstar Cap",
    price: 29.9,
    image: "/product2.png",
    description: "Classic style for sunny days. Adjustable fit.",
    category: "Accessories"
  },
  {
    id: 3,
    name: "Puma Yellow T-Shirt",
    price: 49.9,
    image: "/product3.png",
    description: "Vibrant and comfortable. 100% cotton.",
    category: "Apparel"
  },
  {
    id: 4,
    name: "Leather Wallet",
    price: 89.9,
    image: "/wallet.png",
    description: "Genuine leather wallet with RFID protection.",
    category: "Accessories"
  },
  {
    id: 5,
    name: "Smart Watch",
    price: 299.9,
    image: "/watch.png",
    description: "Track your fitness and stay connected.",
    category: "Electronics"
  }
];

// GET /products - List all available products
app.get("/products", (req, res) => {
  return res.json(PRODUCTS);
});

// POST /ai/recommend - Get AI recommendations based on cart
app.post("/ai/recommend", (req, res) => {
  const { cart } = req.body;

  // Simple "AI" Logic: 
  // 1. Identify categories in cart
  // 2. Recommend products from DIFFERENT categories (Cross-selling)
  // 3. Improve revenue by suggesting higher margin items etc.

  const cartCategories = new Set(cart.map(item => item.category));

  const recommendations = PRODUCTS.filter(product => {
    // Don't recommend items already in cart
    const inCart = cart.some(item => item.id === product.id);
    // Suggest items from categories NOT in cart (Discovery)
    // or items that are generally popular
    return !inCart;
  }).slice(0, 3); // Return top 3 suggestions

  return res.json({
    recommendations,
    reasoning: "Based on your sophisticated taste, we curated these items to complete your collection."
  });
});

app.post("/order", authMiddleware, async (req, res) => {
  const { cart } = req.body;
  const userId = req.userId;

  const paymentResult = await pay(cart, userId);
  await logAnalytics({ cart, userId }, "Payment successful");
  const orderId = await createOrder(cart, userId);
  await logAnalytics({ orderId, userId }, "Order created");
  const emailResult = await sendEmail(orderId, userId);
  await logAnalytics({ orderId, userId, emailResult }, "Email sent");

  return res.json({ orderId, paymentResult, emailResult });
});

app.use((err, req, res, next) => {
  return res.status(err.status || 500).json(err.message);
});

app.listen(8000, () => {
  console.log(`Server is running on port 8000`);
});
