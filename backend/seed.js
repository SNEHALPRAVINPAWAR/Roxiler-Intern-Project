require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Store, Rating } = require('./models');

const seed = async () => {
  try {
    await sequelize.sync({ force: true });

    const adminPass = await bcrypt.hash('AdminPass123!', 10);
    const ownerPass = await bcrypt.hash('OwnerPass123!', 10);
    const userPass = await bcrypt.hash('UserPass123!', 10);

    const admin = await User.create({ name: 'Admin User Demo Example Long Name', email: 'admin@example.com', password: adminPass, role: 'admin', address: 'Admin Address' });
    const owner = await User.create({ name: 'Store Owner Demo Example Long Name', email: 'owner@example.com', password: ownerPass, role: 'owner', address: 'Owner Address' });
    const user = await User.create({ name: 'Normal User Demo Example Long Name', email: 'user@example.com', password: userPass, role: 'user', address: 'User Address' });

    const store1 = await Store.create({ name: 'Demo Store 1', email: 'store1@example.com', address: '123 Demo Street', ownerId: owner.id });
    const store2 = await Store.create({ name: 'Demo Store 2', email: 'store2@example.com', address: '456 Sample Road', ownerId: owner.id });

    await Rating.create({ userId: user.id, storeId: store1.id, rating: 4, comment: 'Good store!' });
    await Rating.create({ userId: user.id, storeId: store2.id, rating: 5, comment: 'Excellent!' });

    console.log('Seed complete!');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
