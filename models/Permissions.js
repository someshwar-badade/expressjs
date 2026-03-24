'use strict';

module.exports = (sequelize, DataTypes) => {
  const Permission = sequelize.define('Permission', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: DataTypes.STRING,
  }, {
    tableName: 'permissions',
    underscored: true,
  });

  Permission.associate = (models) => {
    Permission.belongsToMany(models.Role, {
      through: {
        model: 'role_permissions',
        timestamps: false
      },
      foreignKey: 'permission_id',
    });
  };

  return Permission;
};