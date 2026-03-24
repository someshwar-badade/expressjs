'use strict';

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
  }, {
    tableName: 'users',
    underscored: true,
  });

  User.associate = (models) => {
  User.belongsToMany(models.Role, {
    through: {
      model: 'user_roles',
      timestamps: false
    },
    foreignKey: 'user_id',
  });
};

  

  return User;
};