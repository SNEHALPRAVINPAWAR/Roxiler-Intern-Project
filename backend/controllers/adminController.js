const bcrypt = require("bcryptjs");
const { User, Store, Rating } = require("../models");

// ✅ Dashboard stats
exports.dashboard = async (req, res) => {
  try {
    const userCount = await User.count();
    const storeCount = await Store.count();
    const ratingCount = await Rating.count();
    res.json({ users: userCount, stores: storeCount, ratings: ratingCount });
  } catch (err) {
    console.error("Error fetching dashboard:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Add user
exports.addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      address,
      role,
    });
    res.status(201).json(user);
  } catch (err) {
    console.error("Error adding user:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Add store and its owner (with logging)
exports.addStore = async (req, res) => {
  try {
    console.log("📥 Incoming store data:", req.body);

    const { name, email, address, password } = req.body;

    if (!name || !email || !address || !password) {
      console.warn("⚠️ Missing required fields");
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if owner already exists
    let owner = await User.findOne({ where: { email } });
    if (owner) {
      console.warn("⚠️ Owner already exists with email:", email);
      return res
        .status(400)
        .json({ message: "Owner already exists with this email" });
    }

    // Create new owner (role: store-owner)
    const hashedPassword = await bcrypt.hash(password, 10);
    owner = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "store-owner",
    });
    console.log("✅ Owner created:", owner.id);

    // Create the store
    const store = await Store.create({
      name,
      email,
      address,
      ownerId: owner.id,
    });
    console.log("✅ Store created:", store.id);

    res.status(201).json({ message: "Store and owner created", store });
  } catch (err) {
    console.error("❌ Error adding store:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ List users
exports.listUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    console.error("Error listing users:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ List stores
exports.listStores = async (req, res) => {
  try {
    const stores = await Store.findAll();
    res.json(stores);
  } catch (err) {
    console.error("Error listing stores:", err);
    res.status(500).json({ message: "Server error" });
  }
};
