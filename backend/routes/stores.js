// backend/routes/stores.js
const express = require('express');
const router = express.Router();
const storeCtrl = require('../controllers/storeController');
const { auth, permit } = require('../middleware/auth');

// Admin: create a store
router.post('/', auth, permit('admin'), storeCtrl.createStore);

// Get all stores (any authenticated user)
router.get('/', auth, storeCtrl.listStores);

// Submit or update rating (normal user only)
router.post('/rate', auth, permit('user'), storeCtrl.submitRating);

module.exports = router;
