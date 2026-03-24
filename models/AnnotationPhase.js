'use strict';

module.exports = (sequelize, DataTypes) => {
  const AnnotationPhase = sequelize.define('AnnotationPhase', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },

    annotation_id: DataTypes.UUID,

    phase_name: DataTypes.STRING,
    start_time: DataTypes.INTEGER,
    end_time: DataTypes.INTEGER,
    duration: DataTypes.INTEGER,

    start_x: DataTypes.FLOAT,
    start_y: DataTypes.FLOAT,
    end_x: DataTypes.FLOAT,
    end_y: DataTypes.FLOAT,
  }, {
    tableName: 'annotation_phases',
    underscored: true,
  });

  AnnotationPhase.associate = (models) => {
    AnnotationPhase.belongsTo(models.Annotation, {
      foreignKey: 'annotation_id',
    });
  };

  return AnnotationPhase;
};