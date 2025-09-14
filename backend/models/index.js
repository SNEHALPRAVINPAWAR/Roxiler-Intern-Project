const sequelize = require('../config/db');
const { DataTypes } = require('sequelize');

const User = require('./user')(sequelize, DataTypes);
const Store = require('./store')(sequelize, DataTypes);
const Rating = require('./rating')(sequelize, DataTypes);

// Setup associations
User.associate({ Store, Rating });
Store.associate({ User, Rating });
Rating.associate({ User, Store });

module.exports = { sequelize, User, Store, Rating };
