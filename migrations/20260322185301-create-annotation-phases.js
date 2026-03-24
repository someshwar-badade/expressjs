'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('annotation_phases', {
      id: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      annotation_id: {
        type: Sequelize.UUID,
        references: {
          model: 'annotations',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },

      phase_name: {
        type: Sequelize.STRING,
      },

      start_time: Sequelize.INTEGER,
      end_time: Sequelize.INTEGER,
      duration: Sequelize.INTEGER,

      start_x: Sequelize.FLOAT,
      start_y: Sequelize.FLOAT,
      end_x: Sequelize.FLOAT,
      end_y: Sequelize.FLOAT,

      created_at: Sequelize.DATE,
      updated_at: Sequelize.DATE,
    });

    // Indexes
    await queryInterface.addIndex('annotation_phases', ['phase_name']);
    await queryInterface.addIndex('annotation_phases', ['start_time']);
    await queryInterface.addIndex('annotation_phases', ['annotation_id', 'start_time']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('annotation_phases');
  },
};