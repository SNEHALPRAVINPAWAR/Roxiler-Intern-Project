const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { auth, permit } = require("../middleware/auth");

// Dashboard stats
router.get("/dashboard", auth, permit("admin"), adminController.dashboard);

// Add new user
router.post("/users", auth, permit("admin"), adminController.addUser);

// List all users
router.get("/users", auth, permit("admin"), adminController.listUsers);

// Add new store
router.post("/stores", auth, permit("admin"), adminController.addStore);

// List all stores
router.get("/stores", auth, permit("admin"), adminController.listStores);

module.exports = router;
