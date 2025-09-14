module.exports = (sequelize, DataTypes) => {
  const Rating = sequelize.define('Rating', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    storeId: { type: DataTypes.INTEGER, allowNull: false },
    rating: { type: DataTypes.TINYINT, allowNull: false, validate: { min: 1, max: 5 } },
    comment: { type: DataTypes.STRING(1000), allowNull: true }
  }, {
    tableName: 'ratings'
  });

  Rating.associate = (models) => {
    Rating.belongsTo(models.User, { foreignKey: 'userId' });
    Rating.belongsTo(models.Store, { foreignKey: 'storeId' });
  };

  return Rating;
};
