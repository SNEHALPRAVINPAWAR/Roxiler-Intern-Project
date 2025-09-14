const express = require('express');
const router = express.Router();
const ownerCtrl = require('../controllers/ownerController');
const { auth, permit } = require('../middleware/auth');

// Owner dashboard
router.get('/dashboard', auth, permit('owner'), ownerCtrl.dashboard);

module.exports = router;
