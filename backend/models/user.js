module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(60), allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING(400), allowNull: true },
    role: { type: DataTypes.ENUM('admin', 'user', 'owner'), allowNull: false, defaultValue: 'user' }
  }, {
    tableName: 'users'
  });

  User.associate = (models) => {
    User.hasMany(models.Store, { foreignKey: 'ownerId' });
    User.hasMany(models.Rating, { foreignKey: 'userId' });
  };

  return User;
};
