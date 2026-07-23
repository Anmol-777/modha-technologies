import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

import Contact from "./models/Contact.js";
import Innovation from "./models/Innovation.js";
import Product from "./models/Product.js";
import Review from "./models/Review.js";
import adminRoutes from "./routes/admin.js";
import contentRoutes from "./routes/content.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "modha-jwt-secret-change-this-in-production";

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

function isDBReady() {
  return mongoose.connection.readyState === 1;
}

// Seed fallback data
const seedProducts = [
  {
    _id: "seed-product-1",
    slug: "modha-pedal-operating-machine",
    name: "Modha Pedal Operating Machine",
    shortDescription:
      "Modha Pedal Operation Machine is designed to improve the comfort and efficiency of traditional handloom weaving.",
    description:
      "Modha Pedal Operation Machine is designed to improve the comfort and efficiency of traditional handloom weaving. It upgrades the existing pedal system with a smoother and more responsive mechanism, reducing the physical effort required by the weaver. This makes the weaving process easier, less tiring, and more productive while still maintaining the traditional setup.",
    features: [
      "Comfortable pedal design that reduces strain",
      "Smooth and effortless operation",
      "Improves weaving speed and efficiency",
      "Reduces fatigue for longer working hours",
      "Easy to install on existing handlooms",
      "Strong and durable for daily use",
    ],
    dimensions: "Customizable to loom size",
    rating: 4.8,
    image: "/images/product-hero.jpg",
  },
];

const seedInnovations = [
  {
    _id: "seed-innovation-1",
    title: "Modha Jacquard Machine",
    description:
      "Modha Jacquard Machine is designed to improve the efficiency and precision of traditional handloom weaving. It upgrades the existing jacquard system with a digital mechanism, replacing manual punch cards with an easy-to-use USB-based design process.",
    status: "pending",
    image: "/images/innovation-jacquard.jpg",
  },
  {
    _id: "seed-innovation-2",
    title: "Modha Pedal Operation Machine",
    description:
      "Modha Pedal Operation Machine is designed to improve the comfort and efficiency of traditional handloom weaving. It upgrades the existing pedal system with a smoother and more responsive mechanism, reducing the physical effort required by the weaver.",
    status: "pending",
    image: "/images/innovation-pedal.jpg",
  },
];

const seedReviews = [
  {
    _id: "seed-review-1",
    quote:
      "It has been really good. I've been using it for 6 months, and it was easy to set up without any tutorial. It fits well into my workflow and has made the process simpler and more comfortable.",
    author: "Weaver",
    product: "Modha Pedal Operating Machine",
  },
  {
    _id: "seed-review-2",
    quote:
      "I've been using this for 3 years and it's been very effective. We installed it ourselves using the YouTube video. Only a minor repair was needed once, which we fixed easily with guidance. My leg pain is gone, and work feels much more comfortable.",
    author: "Weaver",
    product: "Modha Pedal Operating Machine",
  },
  {
    _id: "seed-review-3",
    quote:
      "It has been really good. After I became disabled, Sivakumar Modha personally helped by making a machine for me. It's been 3 years with no repairs, and it has given me a way to live independently again. He has also supported around 150 members in Jangam Jilla.",
    author: "Artisan, Jangam Jilla",
    product: "Modha Pedal Operating Machine",
  },
];



app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", db: isDBReady() ? "connected" : "unavailable" });
});

app.get("/api/products", async (_req, res) => {
  if (!isDBReady()) return res.json(seedProducts);
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products.length ? products : seedProducts);
  } catch {
    res.json(seedProducts);
  }
});

app.get("/api/products/:slug", async (req, res) => {
  if (!isDBReady()) {
    const p = seedProducts.find((p) => p.slug === req.params.slug);
    return p ? res.json(p) : res.status(404).json({ message: "Product not found" });
  }
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch {
    const p = seedProducts.find((p) => p.slug === req.params.slug);
    return p ? res.json(p) : res.status(404).json({ message: "Product not found" });
  }
});

app.get("/api/innovations", async (req, res) => {
  if (!isDBReady()) {
    const filter = req.query.status ? seedInnovations.filter((i) => i.status === req.query.status) : seedInnovations;
    return res.json(filter);
  }
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const innovations = await Innovation.find(filter).sort({ createdAt: -1 });
    res.json(innovations.length ? innovations : seedInnovations);
  } catch {
    const filter = req.query.status ? seedInnovations.filter((i) => i.status === req.query.status) : seedInnovations;
    res.json(filter);
  }
});

app.get("/api/reviews", async (_req, res) => {
  if (!isDBReady()) return res.json(seedReviews);
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews.length ? reviews : seedReviews);
  } catch {
    res.json(seedReviews);
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: "Name, email, and message are required" });
  }
  if (!isDBReady()) {
    return res.status(201).json({ _id: "seed-contact", name, email, phone, message });
  }
  try {
    const contact = await Contact.create({ name, email, phone, message });
    res.status(201).json(contact);
  } catch (error) {
    res.status(201).json({ _id: "seed-contact", name, email, phone, message });
  }
});

app.use("/api/content", contentRoutes);

// Admin routes with DB fallback (defined BEFORE adminRoutes router to take priority)
app.post("/api/admin/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const adminEmail = process.env.ADMIN_EMAIL || "modhatechnologies@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "modhatech@12345678";

  if (email === adminEmail && password === adminPassword) {
    const token = jwt.sign({ id: "dev-admin", email }, JWT_SECRET, { expiresIn: "7d" });
    return res.json({ token, admin: { id: "dev-admin", name: "Admin", email } });
  }

  if (!isDBReady()) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  try {
    const Admin = (await import("./models/Admin.js")).default;
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ message: "Invalid credentials" });
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });
    const token = jwt.sign({ id: admin._id, email: admin.email }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, admin: { id: admin._id, name: admin.name, email: admin.email } });
  } catch {
    return res.status(401).json({ message: "Invalid credentials" });
  }
});

app.get("/api/admin/me", (req, res) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const decoded = jwt.verify(header.split(" ")[1], JWT_SECRET);
    res.json({ id: decoded.id, name: "Admin", email: decoded.email });
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
});

app.post("/api/admin/seed-admin", async (_req, res) => {
  res.json({ message: "No DB — using env admin credentials", email: process.env.ADMIN_EMAIL || "admin@modha.com" });
});

app.use("/api/admin", adminRoutes);

async function start() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/modha-technologies";
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log("Connected to MongoDB");
  } catch (error) {
    console.warn("MongoDB unavailable — using in-memory fallback data:", error.message);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://10.70.50.163:${PORT}`);
  });
}

start();
