'use strict';

module.exports = (sequelize, DataTypes) => {
  const Annotation = sequelize.define('Annotation', {
    id: {
      type: DataTypes.UUID,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: DataTypes.UUID,
    video_id: {
      type: DataTypes.UUID,
      unique: true,
    },
  }, {
    tableName: 'annotations',
    underscored: true,
  });

  Annotation.associate = (models) => {
    Annotation.belongsTo(models.Video, {
      foreignKey: 'video_id',
    });

    Annotation.hasMany(models.AnnotationPhase, {
      foreignKey: 'annotation_id',
    });
  };

  return Annotation;
};