require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();

// Middleware
app.use(cors()); // keep it simple, allow all origins
app.use(express.json());

// Routes
const routes = require('./routes');
app.use('/api', routes);

// Root check
app.get('/', (req, res) => {
  res.json({ message: 'Store Ratings API running' });
});

// Start server
const PORT = process.env.PORT || 5000;
sequelize.authenticate()
  .then(() => {
    console.log('✅ Database connected (store_rating_new)');
    return sequelize.sync();
  })
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('❌ Database connection error:', err);
  });
