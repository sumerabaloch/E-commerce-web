// server.js
const port = 4008;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

// ================= MIDDLEWARE =================
app.use(express.json());
app.use(cors());

// ================= DATABASE =================
mongoose
  .connect(
    "mongodb+srv://balochsumera28_db_user:moazzam123@cluster0.gholag9.mongodb.net/ecommerce"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// ================= TEST =================
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// ================= IMAGE UPLOAD =================
const storage = multer.diskStorage({
  destination: "upload/images",
  filename: (req, file, cb) => {
    cb(null, `product_${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });
app.use("/images", express.static("upload/images"));

app.post("/upload", upload.single("product"), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false });

  res.json({
    success: true,
    image_url: `http://localhost:${port}/images/${req.file.filename}`,
  });
});

// ================= PRODUCT MODEL =================
const Product = mongoose.model("Product", {
  id: Number,
  name: String,
  image: String,
  category: String,
  new_price: Number,
  old_price: Number,
  isNew: { type: Boolean, default: false },
  isPopular: { type: Boolean, default: false },
  date: { type: Date, default: Date.now },
});

// ================= ADD PRODUCT =================
app.post("/addproduct", async (req, res) => {
  try {
    const products = await Product.find({});
    const id = products.length ? products[products.length - 1].id + 1 : 1;

    const product = new Product({
      id,
      name: req.body.name,
      image: req.body.image,
      category: req.body.category.toLowerCase(),
      new_price: req.body.new_price,
      old_price: req.body.old_price,
      isNew: req.body.isNew || false,
      isPopular: req.body.isPopular || false,
    });

    await product.save();
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ================= GET PRODUCTS =================
app.get("/allproducts", async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

app.get("/newcollection", async (req, res) => {
  const products = await Product.find({ isNew: true });
  res.json(products);
});

app.get("/popular", async (req, res) => {
  const products = await Product.find({ isPopular: true });
  res.json(products);
});

// ================= REMOVE PRODUCT (ADMIN) =================
app.post("/removeproduct", async (req, res) => {
  try {
    const { id } = req.body;
    await Product.deleteOne({ id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ================= USER MODEL =================
const Users = mongoose.model("Users", {
  name: String,
  email: { type: String, unique: true },
  password: String,
  date: { type: Date, default: Date.now },
});

// ================= SIGNUP =================
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await Users.findOne({ email });
  if (exists) return res.status(400).json({ success: false, error: "User exists" });

  const user = new Users({ name, email, password });
  await user.save();
  res.json({ success: true });
});

// ================= LOGIN =================
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await Users.findOne({ email });
  if (!user || user.password !== password)
    return res.status(400).json({ success: false, error: "Invalid email or password" });

  res.json({
    success: true,
    user: { name: user.name, email: user.email },
  });
});

// ================= ORDER MODEL =================
const Order = mongoose.model("Order", {
  userEmail: String,
  items: [
    {
      id: Number,
      name: String,
      price: Number,
      quantity: Number,
      image: String,
    },
  ],
  totalAmount: Number,
  status: { type: String, default: "Placed" },
  date: { type: Date, default: Date.now },
});

// ================= PLACE ORDER =================
app.post("/placeorder", async (req, res) => {
  try {
    const { userEmail, items, totalAmount } = req.body;
    if (!items || items.length === 0) return res.json({ success: false, error: "Cart empty" });

    const order = new Order({ userEmail, items, totalAmount });
    await order.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ================= GET ALL ORDERS (ADMIN) =================
app.get("/orders", async (req, res) => {
  const orders = await Order.find({});
  res.json(orders);
});

// ================= SERVER =================
app.listen(port, () => {
  console.log("Server running on port " + port);
});