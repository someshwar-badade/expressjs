'use strict';

module.exports = (sequelize, DataTypes) => {
  const Procedure = sequelize.define('Procedure', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      unique: true,
    },
    slug: {
      type: DataTypes.STRING,
      unique: true,
    },
    description: DataTypes.TEXT,
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'procedures',
    underscored: true,
  });

  Procedure.associate = (models) => {
    Procedure.hasMany(models.Video, {
      foreignKey: 'procedure_id',
    });
  };

  return Procedure;
};