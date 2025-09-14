const { Store, Rating, User } = require('../models');

exports.dashboard = async (req, res) => {
  try {
    const store = await Store.findOne({ where: { ownerId: req.user.id }, include: [{ model: Rating, include: [User] }] });
    if (!store) return res.status(404).json({ message: 'No store found for this owner' });

    const avg = store.Ratings.length ? (store.Ratings.reduce((a, b) => a + b.rating, 0) / store.Ratings.length).toFixed(2) : null;

    const data = {
      store: store.name,
      avgRating: avg,
      raters: store.Ratings.map(r => ({
        id: r.User.id,
        name: r.User.name,
        email: r.User.email,
        rating: r.rating,
        comment: r.comment
      }))
    };

    return res.json(data);
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching owner dashboard', error: err.message });
  }
};
