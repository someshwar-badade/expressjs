'use strict';

module.exports = (sequelize, DataTypes) => {
  const Video = sequelize.define('Video', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    procedure_id: DataTypes.BIGINT,
    title: DataTypes.STRING,

    total_video_time: DataTypes.INTEGER,
    first_camera_entry_time: DataTypes.INTEGER,
    final_camera_exit_time: DataTypes.INTEGER,

    camera_enter_body_timestamp: DataTypes.DATE,
    camera_exit_body_timestamp: DataTypes.DATE,

    osat_score: DataTypes.INTEGER,

    created_by: DataTypes.UUID,
    updated_by: DataTypes.UUID,

    video_url: DataTypes.STRING,
  }, {
    tableName: 'videos',
    underscored: true,
  });

  Video.associate = (models) => {
    Video.belongsTo(models.Procedure, {
      foreignKey: 'procedure_id',
    });

    Video.hasOne(models.Annotation, {
      foreignKey: 'video_id',
    });
  };

  return Video;
};