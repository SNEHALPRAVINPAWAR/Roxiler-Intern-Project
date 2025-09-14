// backend/controllers/storeController.js
const { Store, Rating, User } = require('../models');

/**
 * Admin: create a new store
 */
exports.createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    if (!name || !address) {
      return res.status(400).json({ message: 'Name and Address are required' });
    }

    const newStore = await Store.create({ name, email: email || null, address, ownerId: ownerId || null });
    return res.status(201).json({ message: 'Store created', store: newStore });
  } catch (err) {
    console.error('Error creating store:', err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

/**
 * List stores (with optional filters name/address) and include avgRating
 */
exports.listStores = async (req, res) => {
  try {
    const { name, address } = req.query;
    const where = {};
    if (name) where.name = name;
    if (address) where.address = address;

    const stores = await Store.findAll({
      where,
      include: [{ model: Rating, attributes: ['rating'] }, { model: User, as: 'owner', attributes: ['id','name','email'] }]
    });

    const data = stores.map(s => {
      const ratings = (s.Ratings || []).map(r => r.rating);
      const avg = ratings.length ? (ratings.reduce((a,b) => a + b, 0) / ratings.length).toFixed(2) : null;
      return {
        id: s.id,
        name: s.name,
        email: s.email,
        address: s.address,
        owner: s.owner ? { id: s.owner.id, name: s.owner.name, email: s.owner.email } : null,
        avgRating: avg
      };
    });

    return res.json(data);
  } catch (err) {
    console.error('Error listing stores:', err);
    return res.status(500).json({ message: 'Error listing stores', error: err.message });
  }
};

/**
 * User: submit or update rating for a store
 * body: { storeId, rating, comment }
 */
exports.submitRating = async (req, res) => {
  try {
    const { storeId, rating, comment } = req.body;
    if (!storeId || !rating) return res.status(400).json({ message: 'storeId and rating are required' });

    // Ensure rating between 1 and 5
    const rVal = Number(rating);
    if (!(rVal >= 1 && rVal <= 5)) return res.status(400).json({ message: 'Rating must be 1 to 5' });

    // check existing
    let r = await Rating.findOne({ where: { userId: req.user.id, storeId } });
    if (r) {
      r.rating = rVal;
      r.comment = comment || r.comment;
      await r.save();
      return res.json({ message: 'Rating updated', rating: r });
    } else {
      r = await Rating.create({ userId: req.user.id, storeId, rating: rVal, comment: comment || null });
      return res.status(201).json({ message: 'Rating submitted', rating: r });
    }
  } catch (err) {
    console.error('Error submitting rating:', err);
    return res.status(500).json({ message: 'Error submitting rating', error: err.message });
  }
};
