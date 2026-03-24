'use strict';

module.exports = (sequelize, DataTypes) => {
  const Role = sequelize.define('Role', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: DataTypes.STRING,
  }, {
    tableName: 'roles',
    underscored: true,
  });

  Role.associate = (models) => {
    Role.belongsToMany(models.User, {
      through: 'user_roles',
      foreignKey: 'role_id',
        timestamps: false,
    });

    // 🔥 Permission relation
  Role.belongsToMany(models.Permission, {
    through: {
      model: 'role_permissions',
      timestamps: false
    },
    foreignKey: 'role_id',
  });
  };

   

  return Role;
};