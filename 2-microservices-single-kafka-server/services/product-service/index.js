import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// Mock Product Data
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

app.get("/products", (req, res) => {
    console.log("Fetching products...");
    return res.json(PRODUCTS);
});

app.post("/recommend", (req, res) => {
    const { cart } = req.body;
    console.log("Generating recommendations for cart:", cart.length, "items");

    const recommendations = PRODUCTS.filter(product => {
        const inCart = cart.some(item => item.id === product.id);
        return !inCart;
    }).slice(0, 3);

    return res.json({
        recommendations,
        reasoning: "AI Analysis: Cross-category suggestions to enhance your lifestyle."
    });
});

app.listen(8004, () => {
    console.log("Product Service running on port 8004");
});
