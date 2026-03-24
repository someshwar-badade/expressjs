'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('videos', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },

      procedure_id: {
        type: Sequelize.BIGINT,
        references: {
          model: 'procedures',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },

      title: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      total_video_time: Sequelize.INTEGER,
      first_camera_entry_time: Sequelize.INTEGER,
      final_camera_exit_time: Sequelize.INTEGER,

      camera_enter_body_timestamp: Sequelize.DATE,
      camera_exit_body_timestamp: Sequelize.DATE,

      osat_score: Sequelize.INTEGER,

      created_by: {
        type: Sequelize.UUID,
        allowNull: true,
      },

      updated_by: {
        type: Sequelize.UUID,
        allowNull: true,
      },

      video_url: Sequelize.STRING,

      created_at: Sequelize.DATE,
      updated_at: Sequelize.DATE,
    });

    // Index
    await queryInterface.addIndex('videos', ['procedure_id', 'created_at']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('videos');
  },
};